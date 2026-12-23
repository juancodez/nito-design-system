import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx";
import styles from "./StatusDot.module.css";

export interface StatusDotProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "neutral" | "success" | "warning" | "danger";
  /** Required: a dot alone is only a color. */
  children: ReactNode;
}

export const StatusDot = forwardRef<HTMLSpanElement, StatusDotProps>(function StatusDot({ variant = "neutral", children, className, ...rest }, ref) {
  return (
    <span ref={ref} {...rest} data-part="root" data-variant={variant} className={cx(styles.root, className)}>
      <span data-part="dot" className={styles.dot} aria-hidden="true" />
      <span data-part="label">{children}</span>
    </span>
  );
});
