import { forwardRef, useId, type CSSProperties, type HTMLAttributes } from "react";
import { cx } from "../internal/cx";
import styles from "./Progress.module.css";

export interface ProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Required. */
  label: string;
  /** 0 to max. Leave out while the share done is unknown. */
  value?: number;
  /** The value that means done. */
  max?: number;
  /** Replaces the percentage, on screen and spoken: "2 of 5 files". */
  valueText?: string;
  /** What it means, which sets the color. Separate from hierarchy. */
  variant?: "neutral" | "success" | "warning" | "danger";
  /** The name other libraries use.
   *  @deprecated Use `variant`. `npm run codemod` renames it. */
  color?: "neutral" | "success" | "warning" | "danger";
}

/** Shows how much of a known piece of work is done. */
export const Progress = forwardRef<HTMLDivElement, ProgressProps>(function Progress(
  { label, value, max = 100, valueText, color, variant = color ?? "neutral", className, ...rest },
  ref,
) {
  const labelId = useId();
  const now = value === undefined ? undefined : Math.min(Math.max(value, 0), max);
  const share = now === undefined || max <= 0 ? 0 : now / max;
  const shown = valueText ?? (now === undefined ? undefined : `${Math.round(share * 100)}%`);
  return (
    <div ref={ref} {...rest} data-part="root" data-variant={variant} data-indeterminate={now === undefined ? "" : undefined} className={cx(styles.root, className)}>
      <div className={styles.header}>
        <span id={labelId} data-part="label">{label}</span>
        {shown && <span data-part="value" className={styles.value} aria-hidden="true">{shown}</span>}
      </div>
      <div
        role="progressbar"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={now}
        aria-valuetext={shown}
        data-part="track"
        className={styles.track}
      >
        <div data-part="fill" className={styles.fill} style={{ "--_share": share } as CSSProperties} />
      </div>
    </div>
  );
});
