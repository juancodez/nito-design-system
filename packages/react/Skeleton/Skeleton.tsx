import { forwardRef, type HTMLAttributes } from "react";
import { cx } from "../internal/cx";
import styles from "./Skeleton.module.css";

export interface SkeletonProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** What it stands in for. */
  shape?: "text" | "box" | "circle";
  /** For text. The last line is shorter. */
  lines?: number;
}

/** Set the size of a box or circle with style or className, to match what is loading. */
export const Skeleton = forwardRef<HTMLSpanElement, SkeletonProps>(function Skeleton({ shape = "text", lines = 1, className, ...rest }, ref) {
  return (
    <span ref={ref} {...rest} aria-hidden="true" data-part="root" data-shape={shape} className={cx(styles.root, className)}>
      {shape === "text" && Array.from({ length: lines }, (_, i) => <span key={i} data-part="line" className={styles.line} />)}
    </span>
  );
});
