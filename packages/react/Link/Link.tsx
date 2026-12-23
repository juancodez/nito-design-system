import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from "react";
import button from "../Button/Button.module.css";
import { Anchor } from "../internal/anchor";
import { cx } from "../internal/cx";
import shared from "../internal/shared.module.css";
import styles from "./Link.module.css";

export interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "children"> {
  href: string;
  /** Only for primary and secondary; a tertiary link takes the size of the text around it. */
  size?: "s" | "m" | "l";
  hierarchy?: "primary" | "secondary" | "tertiary";
  external?: boolean;
  externalLabel?: string;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  children: ReactNode;
}

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { size = "m", hierarchy = "tertiary", external = false, externalLabel = "(opens in a new tab)", iconStart, iconEnd, children, className, ...rest },
  ref,
) {
  // Button owns the rim and plate; a link that looks like one borrows them instead of redrawing them.
  const look = hierarchy === "tertiary" ? undefined : button;
  const end = external ? <Arrow /> : iconEnd;
  return (
    <Anchor
      ref={ref}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener" : undefined}
      {...rest}
      data-part="root"
      data-size={look && size}
      data-hierarchy={hierarchy}
      className={cx(look?.root, styles.root, className)}
    >
      {iconStart && <span data-part="icon-start" className={look?.iconStart ?? styles.icon} aria-hidden="true">{iconStart}</span>}
      <span data-part="label" className={look?.label}>{children}</span>
      {end && <span data-part="icon-end" className={look?.iconEnd ?? styles.icon} aria-hidden="true">{end}</span>}
      {external && <span className={shared.hidden}> {externalLabel}</span>}
    </Anchor>
  );
});

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}
