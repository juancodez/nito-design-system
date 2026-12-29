import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx";
import styles from "./Tag.module.css";

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  /** Physical size. */
  size?: "s" | "m";
  /** Decorative. */
  icon?: ReactNode;
  /** Shows the remove button. */
  onRemove?: () => void;
  /** Accessible name of the remove button. Needed when the label is not plain text. */
  removeLabel?: string;
  /** The category. */
  children: ReactNode;
}

/** Labels something with a category the person chose, and lets them take it off again. */
export const Tag = forwardRef<HTMLSpanElement, TagProps>(function Tag(
  { size = "m", icon, onRemove, removeLabel, children, className, ...rest },
  ref,
) {
  return (
    <span ref={ref} {...rest} data-part="root" data-size={size} data-removable={onRemove ? "" : undefined} className={cx(styles.root, className)}>
      {icon && <span data-part="icon" className={styles.icon} aria-hidden="true">{icon}</span>}
      <span data-part="label" className={styles.label}>{children}</span>
      {onRemove && (
        <button
          type="button"
          data-part="remove"
          className={styles.remove}
          aria-label={removeLabel ?? (typeof children === "string" ? `Remove ${children}` : "Remove")}
          onClick={onRemove}
        >
          <svg viewBox="0 0 12 12" width="1em" height="1em" aria-hidden="true"><path d="m3 3 6 6m0-6-6 6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></svg>
        </button>
      )}
    </span>
  );
});
