import { forwardRef, useState, type InputHTMLAttributes } from "react";
import { IconButton } from "../IconButton/IconButton";
import { Input } from "../Input/Input";
import { cx } from "../internal/cx";
import shared from "../internal/shared.module.css";
import styles from "./NumberInput.module.css";

export interface NumberInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "value" | "defaultValue" | "onChange" | "min" | "max" | "step"> {
  /** Controlled number | null. */
  value?: number | null;
  /** Number to begin with. */
  defaultValue?: number;
  /** (value) => void. null when empty. */
  onChange?: (value: number | null) => void;
  /** Lowest number. */
  min?: number;
  /** Highest number. */
  max?: number;
  /** Size of one step. */
  step?: number;
  /** Physical size. */
  size?: "s" | "m" | "l";
  /** Failed validation. FormField sets it with its error. @default false */
  invalid?: boolean;
  /** Accessible name of the minus button. */
  decreaseLabel?: string;
  /** Accessible name of the plus button. */
  increaseLabel?: string;
}

const decimals = (n: number) => String(n).split(".")[1]?.length ?? 0;
const glyph = (d: string) => <svg aria-hidden="true" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d={d} /></svg>;

/** Sets an exact number by typing or in steps. */
export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(function NumberInput(
  { value, defaultValue = null, onChange, min = -Infinity, max = Infinity, step = 1, size = "m", decreaseLabel = "Decrease", increaseLabel = "Increase", disabled, readOnly, onBlur, className, ...rest },
  ref,
) {
  const [internal, setInternal] = useState<number | null>(defaultValue);
  const [said, setSaid] = useState("");
  const current = value !== undefined ? value : internal;
  const commit = (next: number | null) => {
    if (value === undefined) setInternal(next);
    if (next !== current) onChange?.(next);
  };
  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  const press = (dir: 1 | -1) => {
    const from = current ?? (Number.isFinite(min) ? min - dir * step : 0);
    const next = clamp(Number((from + dir * step).toFixed(Math.max(decimals(step), decimals(from)))));
    commit(next);
    setSaid(String(next)); // focus is on the button, so the field would stay silent
  };
  const button = (dir: 1 | -1) => (
    <IconButton size={size === "l" ? "l" : "m"} tabIndex={-1} aria-label={dir < 0 ? decreaseLabel : increaseLabel} disabled={disabled || readOnly || (current !== null && (dir < 0 ? current <= min : current >= max))} onPress={() => press(dir)} icon={glyph(dir < 0 ? "M3.5 8h9" : "M3.5 8h9M8 3.5v9")} />
  );
  return (
    <div data-part="root" className={cx(styles.root, className)}>
      {button(-1)}
      <Input
        {...rest}
        ref={ref}
        className={styles.input}
        type="number"
        size={size}
        disabled={disabled}
        readOnly={readOnly}
        min={Number.isFinite(min) ? min : undefined}
        max={Number.isFinite(max) ? max : undefined}
        step={step}
        value={current ?? ""}
        onChange={(e) => commit(e.target.value === "" ? null : e.target.valueAsNumber)}
        onBlur={(e) => {
          if (current !== null) commit(clamp(current));
          onBlur?.(e);
        }}
      />
      {button(1)}
      <span role="status" className={shared.hidden}>{said}</span>
    </div>
  );
});
