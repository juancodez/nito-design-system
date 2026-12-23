import { forwardRef, type HTMLAttributes } from "react";
import { cx } from "../internal/cx";
import styles from "./Divider.module.css";

export interface DividerProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Direction the parts flow in. */
  orientation?: "horizontal" | "vertical";
  /** Words in the line. Horizontal only. */
  label?: string;
}

/** Marks a change of subject where space alone is not enough. */
export const Divider = forwardRef<HTMLDivElement, DividerProps>(function Divider(
  { orientation = "horizontal", label, className, ...rest },
  ref,
) {
  const vertical = orientation === "vertical";
  return (
    // A separator's children are not exposed to assistive tech, so the label is also its name.
    <div ref={ref} role="separator" aria-orientation={vertical ? "vertical" : undefined} aria-label={vertical ? undefined : label} {...rest} data-part="root" data-orientation={orientation} className={cx(styles.root, className)}>
      {label && !vertical && <span data-part="label" className={styles.label}>{label}</span>}
    </div>
  );
});
