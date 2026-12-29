import { forwardRef, useRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx";
import styles from "./AppShell.module.css";

export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
  /** Where it sits. Floating panels move when there is no room. */
  placement?: "top" | "start";
  /** Product name or logo, first in the frame. */
  brand: ReactNode;
  /** A NavList. */
  nav: ReactNode;
  /** Account menu and other controls that belong to the whole product. */
  actions?: ReactNode;
  /** The page. */
  children: ReactNode;
  /** Id of the main area, where the skip link leads. */
  mainId?: string;
  /** Text of the skip link. */
  skipLabel?: string;
}

/** The frame of a product: name, navigation, account and the page itself. */
export const AppShell = forwardRef<HTMLDivElement, AppShellProps>(function AppShell(
  { placement = "start", brand, nav, actions, children, mainId = "main", skipLabel = "Skip to content", className, ...rest },
  ref,
) {
  const main = useRef<HTMLElement>(null);
  return (
    <div ref={ref} {...rest} data-part="root" data-placement={placement} className={cx(styles.root, className)}>
      {/* Moves focus without touching the address, which some routers read after the #. */}
      <a href={`#${mainId}`} data-part="skip" className={styles.skip} onClick={(e) => { e.preventDefault(); main.current?.focus(); }}>{skipLabel}</a>
      <header data-part="bar" className={styles.bar}>
        <div data-part="brand" className={styles.brand}>{brand}</div>
        <div data-part="nav" className={styles.nav}>{nav}</div>
        {actions && <div data-part="actions" className={styles.actions}>{actions}</div>}
      </header>
      <main ref={main} id={mainId} tabIndex={-1} data-part="main" className={styles.main}>{children}</main>
    </div>
  );
});
