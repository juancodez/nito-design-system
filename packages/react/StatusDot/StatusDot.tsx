import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx";
import styles from "./StatusDot.module.css";

export interface StatusDotProps extends HTMLAttributes<HTMLSpanElement> {
  /** What it means, which sets the color. Separate from hierarchy. */
  variant?: "neutral" | "success" | "warning" | "danger";
  /** The name other libraries use.
   *  @deprecated Use `variant`. `npm run codemod` renames it. */
  color?: "neutral" | "success" | "warning" | "danger";
  /** Required: a dot alone is only a color. */
  children: ReactNode;
}

/** The state of something in a dense list: a dot and a word. */
export const StatusDot = forwardRef<HTMLSpanElement, StatusDotProps>(function StatusDot({ color, variant = color ?? "neutral", children, className, ...rest }, ref) {
  return (
    <span ref={ref} {...rest} data-part="root" data-variant={variant} className={cx(styles.root, className)}>
      <span data-part="dot" className={styles.dot} aria-hidden="true" />
      <span data-part="label">{children}</span>
    </span>
  );
});
