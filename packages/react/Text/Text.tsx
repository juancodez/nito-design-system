import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx";
import styles from "./Text.module.css";

export interface TextProps extends HTMLAttributes<HTMLElement> {
  as?: "p" | "span" | "div" | "strong" | "em" | "small" | "time" | "address";
  size?: "xs" | "s" | "m" | "l";
  dim?: boolean;
  strong?: boolean;
  truncate?: boolean;
  children: ReactNode;
}

export const Text = forwardRef<HTMLElement, TextProps>(function Text(
  { as = "p", size = "m", dim = false, strong = false, truncate = false, className, ...rest },
  ref,
) {
  const Element = as as "p";
  return <Element ref={ref as never} {...rest} data-part="root" data-size={size} data-dim={dim || undefined} data-strong={strong || undefined} data-truncate={truncate || undefined} className={cx(styles.root, className)} />;
});
