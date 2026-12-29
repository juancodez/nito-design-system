import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx";
import styles from "./DescriptionList.module.css";

export interface DescriptionListItem {
  /** The name. */
  term: ReactNode;
  /** Its value. */
  description: ReactNode;
}
export interface DescriptionListProps extends Omit<HTMLAttributes<HTMLDListElement>, "children"> {
  /** { term, description }[] */
  items: DescriptionListItem[];
  /** Direction the parts flow in. */
  orientation?: "horizontal" | "vertical";
}

/** Pairs names with values: the facts about one thing. */
export const DescriptionList = forwardRef<HTMLDListElement, DescriptionListProps>(function DescriptionList(
  { items, orientation = "vertical", className, ...rest },
  ref,
) {
  return (
    <dl ref={ref} {...rest} data-part="root" data-orientation={orientation} className={cx(styles.root, className)}>
      {items.map(({ term, description }, i) => (
        <div key={i} className={styles.item}>
          <dt data-part="term" className={styles.term}>{term}</dt>
          <dd data-part="description" className={styles.description}>{description}</dd>
        </div>
      ))}
    </dl>
  );
});
