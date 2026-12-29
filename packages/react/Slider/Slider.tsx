import { forwardRef, useState, type CSSProperties, type InputHTMLAttributes } from "react";
import { cx } from "../internal/cx";
import styles from "./Slider.module.css";

export interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "defaultValue" | "size" | "type"> {
  /** Controlled number. */
  value?: number;
  /** min when left out. */
  defaultValue?: number;
  /** (value) => void */
  onChange?: (value: number) => void;
  /** Lowest value. */
  min?: number;
  /** Highest value. */
  max?: number;
  /** Size of one step. */
  step?: number;
  /** (value) => string. Also sets aria-valuetext. */
  formatValue?: (value: number) => string;
  /** Cannot be used, and looks it. */
  disabled?: boolean;
  /** Failed validation. FormField sets it with its error. */
  invalid?: boolean;
}

/** Sets a number where the rough position matters more than the exact value. */
export const Slider = forwardRef<HTMLInputElement, SliderProps>(function Slider(
  { value, defaultValue, onChange, min = 0, max = 100, step = 1, formatValue, disabled = false, invalid = false, className, ...rest },
  ref,
) {
  const [internal, setInternal] = useState(defaultValue ?? min);
  const current = Math.min(max, Math.max(min, value ?? internal));
  const share = max > min ? (current - min) / (max - min) : 0;
  return (
    <div data-part="root" data-disabled={disabled || undefined} className={cx(styles.root, className)} style={{ "--_share": share } as CSSProperties}>
      <input
        ref={ref}
        {...rest}
        type="range"
        min={min}
        max={max}
        step={step}
        value={current}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        aria-valuetext={formatValue?.(current)}
        data-part="field"
        className={styles.field}
        onChange={(e) => {
          const next = e.target.valueAsNumber;
          if (value === undefined) setInternal(next);
          onChange?.(next);
        }}
      />
      {/* Already announced by the control itself. */}
      <output data-part="value" className={styles.value} aria-hidden="true">{formatValue?.(current) ?? current}</output>
    </div>
  );
});
