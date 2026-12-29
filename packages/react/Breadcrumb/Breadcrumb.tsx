import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx";
import { Link } from "../Link/Link";
import styles from "./Breadcrumb.module.css";

export interface BreadcrumbItem {
  /** Name of the page. */
  label: ReactNode;
  /** Where it leads. The current page has none. */
  href?: string;
}
export interface BreadcrumbProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  /** Top level first; the last one is the current page. */
  items: BreadcrumbItem[];
  /** Accessible name of the navigation. */
  "aria-label"?: string;
}

/** Shows where the current page sits in the hierarchy and offers the way back up. */
export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(function Breadcrumb(
  { items, "aria-label": ariaLabel = "Breadcrumb", className, ...rest },
  ref,
) {
  return (
    <nav ref={ref} {...rest} aria-label={ariaLabel} data-part="root" className={cx(styles.root, className)}>
      <ol data-part="list" className={styles.list}>
        {items.map(({ label, href }, i) => {
          const current = i === items.length - 1;
          return (
            <li key={i} data-part="item" className={styles.item}>
              {href && !current
                ? <Link href={href} className={styles.link}>{label}</Link>
                : <span aria-current={current ? "page" : undefined} className={styles.text}>{label}</span>}
              {!current && (
                <svg data-part="separator" className={styles.separator} viewBox="0 0 12 12" width="1em" height="1em" aria-hidden="true">
                  <path d="m4.5 2.5 3.5 3.5-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
});
