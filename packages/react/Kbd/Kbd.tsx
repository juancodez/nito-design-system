import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx";
import styles from "./Kbd.module.css";

export interface KbdProps extends HTMLAttributes<HTMLElement> {
  /** One key: "Ctrl". */
  children: ReactNode;
}

/** Shows a key to press. */
export const Kbd = forwardRef<HTMLElement, KbdProps>(function Kbd({ className, ...rest }, ref) {
  return <kbd ref={ref} {...rest} data-part="root" className={cx(styles.root, className)} />;
});
