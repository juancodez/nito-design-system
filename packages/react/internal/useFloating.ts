import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";

export type Side = "top" | "bottom" | "left" | "right";
export type Placement = Side | `${"top" | "bottom"}-${"start" | "end"}`;

/** Never closer to the screen's edge than this (space.4), and this far from the trigger (space.1). */
const GUTTER = 16;
const GAP = 4;
const OPPOSITE = { top: "bottom", bottom: "top", left: "right", right: "left" } as const;

/**
 * Implements contracts/conformance/overlay-positioning.json for Tooltip, Popover, Menu and Combobox.
 * The panel must have popover="manual": the browser then lifts it above everything (dialogs, clipped
 * containers) without moving it in the document, so Tab order and focus traps stay right.
 */
export function useFloating(anchorRef: RefObject<HTMLElement | null>, panelRef: RefObject<HTMLElement | null>, open: boolean, placement: Placement, matchWidth = false) {
  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    const panel = panelRef.current;
    if (!open || !anchor || !panel) return;
    if (!panel.matches(":popover-open")) panel.showPopover();

    const place = () => {
      const a = anchor.getBoundingClientRect();
      if (matchWidth) panel.style.inlineSize = `${a.width}px`;
      // Layout size, not the bounding box: the entrance animation may be scaling the panel.
      const w = panel.offsetWidth;
      let h = panel.offsetHeight;
      const [screenW, screenH] = [document.documentElement.clientWidth, window.innerHeight];
      const room = { top: a.top, bottom: screenH - a.bottom, left: a.left, right: screenW - a.right };
      let [side, align] = placement.split("-") as [Side, string | undefined];
      const vertical = side === "top" || side === "bottom";
      // Already cut to the room it had: it wants more, so it does not fit.
      const cut = vertical && h >= parseFloat(panel.style.getPropertyValue("--_room") || "Infinity") - 1;
      if ((cut || room[side] < (vertical ? h : w) + GAP + GUTTER) && room[OPPOSITE[side]] > room[side]) side = OPPOSITE[side];
      if (vertical) {
        panel.style.setProperty("--_room", `${Math.max(room[side] - GAP - GUTTER, 0)}px`);
        h = panel.offsetHeight;
      }

      const rtl = getComputedStyle(anchor).direction === "rtl";
      const atLeft = (align === "start") !== rtl;
      let x = !vertical ? (side === "left" ? a.left - w - GAP : a.right + GAP) : !align ? a.left + (a.width - w) / 2 : atLeft ? a.left : a.right - w;
      let y = vertical ? (side === "top" ? a.top - h - GAP : a.bottom + GAP) : a.top + (a.height - h) / 2;
      x = Math.max(GUTTER, Math.min(x, screenW - w - GUTTER));
      if (!vertical) y = Math.max(GUTTER, Math.min(y, screenH - h - GUTTER));
      panel.style.left = `${x}px`;
      panel.style.top = `${y}px`;
      panel.dataset.placement = side;
    };
    place();
    const resized = new ResizeObserver(place);
    resized.observe(panel);
    resized.observe(anchor);
    // Capture: scrolling inside any container moves the trigger too.
    window.addEventListener("scroll", place, { capture: true, passive: true });
    window.addEventListener("resize", place);
    return () => {
      resized.disconnect();
      window.removeEventListener("scroll", place, { capture: true });
      window.removeEventListener("resize", place);
    };
  }, [open, placement, matchWidth, anchorRef, panelRef]);
}

/** contracts/conformance/dismissal.json: a press outside, or focus that leaves. Escape belongs to the
 *  component, which stops the event so a surrounding dialog stays open. */
export function useDismiss(refs: RefObject<HTMLElement | null>[], open: boolean, close: () => void) {
  const latest = useRef(close);
  useEffect(() => {
    latest.current = close;
  });
  useEffect(() => {
    if (!open) return;
    const onLeave = (e: Event) => {
      if (!refs.some((r) => r.current?.contains(e.target as Node))) latest.current();
    };
    document.addEventListener("pointerdown", onLeave);
    document.addEventListener("focusin", onLeave);
    return () => {
      document.removeEventListener("pointerdown", onLeave);
      document.removeEventListener("focusin", onLeave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- refs are stable
  }, [open]);
}
