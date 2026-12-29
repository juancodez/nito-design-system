import { forwardRef, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx";
import styles from "./Grid.module.css";

export interface GridProps extends HTMLAttributes<HTMLElement> {
  /** The element. */
  as?: "div" | "section" | "ul" | "ol";
  /** The narrowest a column may get. */
  size?: "s" | "m" | "l";
  /** A step of the spacing scale. */
  gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  /** The name other libraries use.
   *  @deprecated Use `gap`. `npm run codemod` renames it. */
  spacing?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  /** The cells. */
  children: ReactNode;
}

/** Lines things up in as many equal columns as fit. */
export const Grid = forwardRef<HTMLElement, GridProps>(function Grid({ as = "div", size = "m", spacing, gap = spacing ?? 5, className, style, ...rest }, ref) {
  const Element = as as "div";
  return (
    <Element
      ref={ref as never}
      role={as === "ul" || as === "ol" ? "list" : undefined /* Safari forgets it without bullets */}
      {...rest}
      data-part="root"
      data-size={size}
      className={cx(styles.root, className)}
      style={{ "--_gap": `var(--nito-space-${gap})`, ...style } as CSSProperties}
    />
  );
});
