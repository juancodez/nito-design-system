import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx";
import styles from "./Heading.module.css";

type Level = 1 | 2 | 3 | 4 | 5 | 6;
export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** 1 to 6. */
  level?: Level;
  /** Follows the level when left out. */
  size?: "s" | "m" | "l" | "xl";
  /** The title. */
  children: ReactNode;
}
const SIZE = { 1: "xl", 2: "l", 3: "m", 4: "s", 5: "s", 6: "s" } as const;

/** A title, with its level and its size chosen separately. */
export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(function Heading({ level = 2, size = SIZE[level], className, ...rest }, ref) {
  const Element = `h${level}` as "h2";
  return <Element ref={ref} {...rest} data-part="root" data-size={size} className={cx(styles.root, className)} />;
});
