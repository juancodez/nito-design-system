import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx";
import styles from "./Text.module.css";

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** The element. */
  as?: "p" | "span" | "div" | "strong" | "em" | "small" | "time" | "address";
  /** Physical size. */
  size?: "xs" | "s" | "m" | "l";
  /** Supporting text. */
  dim?: boolean;
  /** Weight 600. */
  strong?: boolean;
  /** One line, cut with an ellipsis. */
  truncate?: boolean;
  /** The text. */
  children: ReactNode;
}

/** Running text in Nito's type scale. */
export const Text = forwardRef<HTMLElement, TextProps>(function Text(
  { as = "p", size = "m", dim = false, strong = false, truncate = false, className, ...rest },
  ref,
) {
  const Element = as as "p";
  return <Element ref={ref as never} {...rest} data-part="root" data-size={size} data-dim={dim || undefined} data-strong={strong || undefined} data-truncate={truncate || undefined} className={cx(styles.root, className)} />;
});
