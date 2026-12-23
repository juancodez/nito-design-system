import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx";
import styles from "./Badge.module.css";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "neutral" | "success" | "warning" | "danger";
  size?: "s" | "m";
  icon?: ReactNode;
  children: ReactNode;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { variant = "neutral", size = "m", icon, children, className, ...rest },
  ref,
) {
  return (
    <span ref={ref} {...rest} data-part="root" data-variant={variant} data-size={size} className={cx(styles.root, className)}>
      {icon && <span data-part="icon" className={styles.icon} aria-hidden="true">{icon}</span>}
      <span data-part="label">{children}</span>
    </span>
  );
});
