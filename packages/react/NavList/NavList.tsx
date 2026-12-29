import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { Anchor, type AnchorProps } from "../internal/anchor";
import { cx } from "../internal/cx";
import styles from "./NavList.module.css";

export interface NavListProps extends HTMLAttributes<HTMLElement> {
  /** Names the landmark: "Main", "Settings". */
  "aria-label": string;
  /** Direction the parts flow in. */
  orientation?: "horizontal" | "vertical";
  /** NavItems. */
  children: ReactNode;
}

/** The places someone can go, with the current one marked. */
export const NavList = forwardRef<HTMLElement, NavListProps>(function NavList({ orientation = "vertical", children, className, ...rest }, ref) {
  return (
    <nav ref={ref} {...rest} data-part="root" data-orientation={orientation} className={cx(styles.root, className)}>
      <ul role="list" className={styles.list}>{children}</ul>
    </nav>
  );
});

export interface NavItemProps extends Omit<AnchorProps, "ref"> {
  /** Where it leads. */
  href: string;
  /** This is the page people are on. Sets aria-current. */
  current?: boolean;
  /** Decorative. */
  icon?: ReactNode;
  /** A number. Add words for screen readers with VisuallyHidden: "2 waiting for you". */
  count?: ReactNode;
  /** Name of the place. */
  children: ReactNode;
}

/** One place in a NavList. It marks the current page. */
export function NavItem({ current = false, "aria-current": ariaCurrent = current ? "page" : undefined, icon, count, children, className, ...rest }: NavItemProps) {
  return (
    <li className={styles.entry}>
      <Anchor {...rest} aria-current={ariaCurrent} data-part="item" className={cx(styles.item, className)}>
        {icon && <span data-part="icon" className={styles.icon} aria-hidden="true">{icon}</span>}
        <span data-part="label" className={styles.label}>{children}</span>
        {count != null && count !== false && <span data-part="count" className={styles.count}>{count}</span>}
      </Anchor>
    </li>
  );
}
