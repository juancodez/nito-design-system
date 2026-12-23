import { forwardRef, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx";
import styles from "./Stack.module.css";

export interface StackProps extends HTMLAttributes<HTMLElement> {
  as?: "div" | "section" | "article" | "ul" | "ol" | "form" | "fieldset" | "header" | "footer";
  orientation?: "horizontal" | "vertical";
  /** A step of the spacing scale. */
  gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  align?: "start" | "center" | "end" | "stretch" | "baseline";
  justify?: "start" | "center" | "end" | "between";
  wrap?: boolean;
  children: ReactNode;
}

export const Stack = forwardRef<HTMLElement, StackProps>(function Stack(
  { as = "div", orientation = "vertical", gap = 4, align, justify, wrap = false, className, style, ...rest },
  ref,
) {
  const Element = as as "div";
  return (
    <Element
      ref={ref as never}
      role={as === "ul" || as === "ol" ? "list" : undefined /* Safari forgets it without bullets */}
      {...rest}
      data-part="root"
      data-orientation={orientation}
      className={cx(styles.root, className)}
      style={{ "--_gap": `var(--nito-space-${gap})`, alignItems: align, justifyContent: justify === "between" ? "space-between" : justify, flexWrap: wrap ? "wrap" : undefined, ...style } as CSSProperties}
    />
  );
});
