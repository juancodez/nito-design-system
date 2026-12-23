import { useEffect, useRef } from "react";

/** The Nito wordmark as liquid metal, painted from the locked metal tokens.
 *  Letters become a rounded height field; a small WebGL shader reflects the chrome and gold gradients in it.
 *  Without WebGL the CSS text underneath stays visible. */
export function LiquidMark() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    let stop = () => {};
    let cancelled = false;
    document.fonts.load('600 400px "Outfit"').then(() => {
      if (!cancelled) stop = start(canvas) ?? stop;
    });
    return () => {
      cancelled = true;
      stop();
    };
  }, []);

  return (
    <div className="mark" aria-hidden="true">
      <span className="mark-fallback">Nito</span>
      <canvas ref={canvasRef} className="mark-canvas" />
    </div>
  );
}

const SIZE = 420;
const PAD = 24;

/** The letters plus the i's dot, which is the one gold element. */
function drawShape() {
  const c = document.createElement("canvas");
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  const font = `600 ${SIZE}px "Outfit", system-ui, sans-serif`;
  ctx.font = font;
  const box = ctx.measureText("Nıto");
  const upToI = ctx.measureText("N").width + ctx.measureText("ı").width / 2;
  c.width = Math.ceil(box.width) + PAD * 2;
  c.height = Math.ceil(SIZE * 0.8) + PAD * 2;
  const baseline = c.height - PAD - SIZE * 0.02;
  ctx.font = font;
  ctx.fillText("Nıto", PAD, baseline);
  ctx.beginPath();
  const dot = { x: PAD + upToI, y: baseline - SIZE * 0.66, r: SIZE * 0.082 };
  ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
  ctx.fill();
  const nearDot = (x: number, y: number) => Math.hypot(x - dot.x, y - dot.y) < dot.r * 1.2;
  return { image: ctx.getImageData(0, 0, c.width, c.height), nearDot };
}

/** Two-pass chamfer distance to the shape's edge. */
function distanceInside(inside: Uint8Array, w: number, h: number) {
  const d = new Float32Array(w * h);
  for (let i = 0; i < d.length; i++) d[i] = inside[i] ? 1e4 : 0;
  const relax = (i: number, j: number, cost: number) => {
    if (d[j] + cost < d[i]) d[i] = d[j] + cost;
  };
  for (let y = 1; y < h - 1; y++)
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      relax(i, i - 1, 1); relax(i, i - w, 1); relax(i, i - w - 1, 1.414); relax(i, i - w + 1, 1.414);
    }
  for (let y = h - 2; y > 0; y--)
    for (let x = w - 2; x > 0; x--) {
      const i = y * w + x;
      relax(i, i + 1, 1); relax(i, i + w, 1); relax(i, i + w + 1, 1.414); relax(i, i + w - 1, 1.414);
    }
  return d;
}

function blur(src: Float32Array, w: number, h: number, r: number) {
  let from: Float32Array = src;
  for (const [step, line, n, m] of [[1, w, w, h], [w, 1, h, w]]) {
    const to = new Float32Array(w * h);
    for (let l = 0; l < m; l++) {
      const at = (k: number) => from[l * line + Math.min(n - 1, Math.max(0, k)) * step];
      let sum = 0;
      for (let k = -r; k <= r; k++) sum += at(k);
      for (let k = 0; k < n; k++) {
        to[l * line + k * step] = sum / (2 * r + 1);
        sum += at(k + r + 1) - at(k - r);
      }
    }
    from = to;
  }
  return from;
}

/** Packs surface normal (RG), gold mask (B) and coverage (A). */
function buildSurface() {
  const { image, nearDot } = drawShape();
  const { data, width: w, height: h } = image;
  // Blur then threshold: corners round off the way a liquid's would.
  let soft: Float32Array = new Float32Array(w * h).map((_, i) => data[i * 4 + 3] / 255);
  for (let i = 0; i < 3; i++) soft = blur(soft, w, h, 7);
  const coverage = soft.map((v) => Math.min(1, Math.max(0, (v - 0.5) * 24 + 0.5)));
  const inside = new Uint8Array(w * h);
  for (let i = 0; i < inside.length; i++) inside[i] = coverage[i] > 0.5 ? 1 : 0;
  const radius = SIZE * 0.085;
  let height: Float32Array = distanceInside(inside, w, h).map((d) => {
    const t = 1 - Math.min(d / radius, 1);
    return Math.sqrt(1 - t * t) * radius;
  });
  for (let i = 0; i < 3; i++) height = blur(height, w, h, 4);
  const out = new Uint8Array(w * h * 4);
  for (let y = 1; y < h - 1; y++)
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const nx = (height[i - 1] - height[i + 1]) / 2;
      const ny = (height[i - w] - height[i + w]) / 2;
      const len = Math.hypot(nx, ny, 1);
      out[i * 4] = (nx / len) * 127 + 128;
      out[i * 4 + 1] = (ny / len) * 127 + 128;
      out[i * 4 + 2] = nearDot(x, y) ? 255 : 0;
      out[i * 4 + 3] = coverage[i] * 255;
    }
  return { out, w, h };
}

/** Rasterizes the chrome and gold tokens into a two-row lookup texture. */
function metalRamps() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 2;
  const ctx = c.getContext("2d")!;
  const css = getComputedStyle(document.documentElement);
  ["chrome", "gold"].forEach((metal, row) => {
    const ramp = ctx.createLinearGradient(0, 0, c.width, 0);
    const value = css.getPropertyValue(`--nito-locked-metal-${metal}-gradient`);
    for (const [, color, at] of value.matchAll(/(#[0-9a-f]{3,8})\s+([\d.]+)%/gi)) ramp.addColorStop(Number(at) / 100, color);
    ctx.fillStyle = ramp;
    ctx.fillRect(0, row, c.width, 1);
  });
  return c;
}

const VERTEX = `
attribute vec2 p; varying vec2 uv;
void main() { uv = vec2(p.x, -p.y) * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;

const FRAGMENT = `
precision highp float;
varying vec2 uv;
uniform sampler2D surface, ramps;
uniform float time, aspect;
uniform vec2 light;
void main() {
  vec4 s = texture2D(surface, uv);
  if (s.a < .004) discard;
  vec2 n = (s.rg * 255. - 128.) / 127.;
  vec2 q = vec2(uv.x * aspect, uv.y);
  // Slow swell, so the reflection flows instead of sliding.
  q += .10 * vec2(sin(q.y * 4.1 + time * .50), cos(q.x * 3.3 - time * .42));
  q += .05 * vec2(sin(q.y * 9.0 - time * .33), cos(q.x * 7.1 + time * .27));
  float t = q.x * .30 + q.y * .42 + dot(n, vec2(.34, .62) + light * .3) + time * .025;
  float ramp = abs(fract(t * .5) * 2. - 1.);
  vec3 color = texture2D(ramps, vec2(ramp, s.b > .5 ? .75 : .25)).rgb;
  // Overhead light: tops catch it, undersides fall into shade.
  float z = sqrt(max(0., 1. - dot(n, n)));
  color *= mix(.62, 1.08, z);
  color += pow(max(0., dot(vec3(n, z), normalize(vec3(-.35 + light.x * .4, -.65 + light.y * .3, .7)))), 24.) * .45;
  gl_FragColor = vec4(min(color, 1.) * s.a, s.a);
}`;

function start(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true });
  if (!gl) return;
  const { out, w, h } = buildSurface();
  canvas.width = w;
  canvas.height = h;
  gl.viewport(0, 0, w, h);

  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  const texture = (unit: number, name: string, upload: () => void) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const [key, value] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ]) gl.texParameteri(gl.TEXTURE_2D, key, value);
    upload();
    gl.uniform1i(gl.getUniformLocation(program, name), unit);
  };
  texture(0, "surface", () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, out));
  texture(1, "ramps", () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, metalRamps()));
  gl.uniform1f(gl.getUniformLocation(program, "aspect"), w / h);
  const timeAt = gl.getUniformLocation(program, "time");
  const lightAt = gl.getUniformLocation(program, "light");

  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const target = { x: 0, y: 0 };
  const light = { x: 0, y: 0 };
  let frame = 0;
  let visible = true;

  const draw = (ms: number) => {
    light.x += (target.x - light.x) * 0.05;
    light.y += (target.y - light.y) * 0.05;
    gl.uniform1f(timeAt, calm.matches ? 4 : 4 + ms / 1000);
    gl.uniform2f(lightAt, light.x, light.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.parentElement!.dataset.live = "";
    frame = visible && !calm.matches ? requestAnimationFrame(draw) : 0;
  };
  const wake = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };
  const onPointer = (e: PointerEvent) => {
    target.x = (e.clientX / innerWidth) * 2 - 1;
    target.y = (e.clientY / innerHeight) * 2 - 1;
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });
  observer.observe(canvas);
  addEventListener("pointermove", onPointer, { passive: true });
  calm.addEventListener("change", wake);
  wake();

  return () => {
    cancelAnimationFrame(frame);
    visible = false;
    observer.disconnect();
    removeEventListener("pointermove", onPointer);
    calm.removeEventListener("change", wake);
  };
}
