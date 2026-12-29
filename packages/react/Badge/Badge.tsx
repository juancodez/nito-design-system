import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx";
import styles from "./Badge.module.css";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** What it means, which sets the color. Separate from hierarchy. */
  variant?: "neutral" | "success" | "warning" | "danger";
  /** The name other libraries use.
   *  @deprecated Use `variant`. `npm run codemod` renames it. */
  color?: "neutral" | "success" | "warning" | "danger";
  /** Physical size. */
  size?: "s" | "m";
  /** Decorative. */
  icon?: ReactNode;
  /** The state, in a word or two. */
  children: ReactNode;
}

/** Names the state of the thing next to it: paid, overdue, draft. */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { color, variant = color ?? "neutral", size = "m", icon, children, className, ...rest },
  ref,
) {
  return (
    <span ref={ref} {...rest} data-part="root" data-variant={variant} data-size={size} className={cx(styles.root, className)}>
      {icon && <span data-part="icon" className={styles.icon} aria-hidden="true">{icon}</span>}
      <span data-part="label">{children}</span>
    </span>
  );
});
