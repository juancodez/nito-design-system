import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx";
import shared from "../internal/shared.module.css";

export interface VisuallyHiddenProps extends HTMLAttributes<HTMLSpanElement> {
  /** The words. */
  children: ReactNode;
}

/** Words for screen readers only, where the screen already says it another way. */
export const VisuallyHidden = forwardRef<HTMLSpanElement, VisuallyHiddenProps>(function VisuallyHidden({ className, ...rest }, ref) {
  return <span ref={ref} {...rest} data-part="root" className={cx(shared.hidden, className)} />;
});
