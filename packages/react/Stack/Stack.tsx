import { forwardRef, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx";
import styles from "./Stack.module.css";

export interface StackProps extends HTMLAttributes<HTMLElement> {
  /** The element. */
  as?: "div" | "section" | "article" | "ul" | "ol" | "form" | "fieldset" | "header" | "footer";
  /** Direction the parts flow in. */
  orientation?: "horizontal" | "vertical";
  /** A step of the spacing scale. */
  gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  /** The name other libraries use.
   *  @deprecated Use `gap`. `npm run codemod` renames it. */
  spacing?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  /** Across the direction. */
  align?: "start" | "center" | "end" | "stretch" | "baseline";
  /** The name other libraries use.
   *  @deprecated Use `align`. `npm run codemod` renames it. */
  alignItems?: "start" | "center" | "end" | "stretch" | "baseline";
  /** Along the direction. */
  justify?: "start" | "center" | "end" | "between";
  /** The name other libraries use.
   *  @deprecated Use `justify`. `npm run codemod` renames it. */
  justifyContent?: "start" | "center" | "end" | "between";
  /** Lets children move to the next line. */
  wrap?: boolean;
  /** The things to space. */
  children: ReactNode;
}

/** Puts things in a row or column with even spacing that follows density. */
export const Stack = forwardRef<HTMLElement, StackProps>(function Stack(
  { as = "div", orientation = "vertical", spacing, gap = spacing ?? 4, alignItems, align = alignItems, justifyContent, justify = justifyContent, wrap = false, className, style, ...rest },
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
