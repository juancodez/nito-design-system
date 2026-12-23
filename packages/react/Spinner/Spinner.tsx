import { forwardRef, type HTMLAttributes } from "react";
import { SpinnerGlyph } from "../internal/SpinnerGlyph";
import { cx } from "../internal/cx";
import shared from "../internal/shared.module.css";
import styles from "./Spinner.module.css";

export interface SpinnerProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Physical size. */
  size?: "s" | "m" | "l";
  /** What is loading. Read by screen readers. */
  label?: string;
}

/** Says that something is on its way when nobody can tell how long it takes. */
export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(function Spinner(
  { size = "m", label = "Loading", className, ...rest },
  ref,
) {
  return (
    <span ref={ref} role="status" {...rest} data-part="root" data-size={size} className={cx(styles.root, className)}>
      <span data-part="glyph" className={styles.glyph}><SpinnerGlyph /></span>
      <span data-part="label" className={shared.hidden}>{label}</span>
    </span>
  );
});
