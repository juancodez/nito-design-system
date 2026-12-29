import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from "react";
import button from "../Button/Button.module.css";
import { Anchor } from "../internal/anchor";
import { cx } from "../internal/cx";
import shared from "../internal/shared.module.css";
import styles from "./Link.module.css";

export interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "children"> {
  /** Required. */
  href: string;
  /** Only for primary and secondary; a tertiary link takes the size of the text around it. */
  size?: "s" | "m" | "l";
  /** How much emphasis the action carries. One primary per view. */
  hierarchy?: "primary" | "secondary" | "tertiary";
  /** New tab, arrow icon, spoken hint. */
  external?: boolean;
  /** Translate it. */
  externalLabel?: string;
  /** Leading icon. Decorative. */
  iconStart?: ReactNode;
  /** Replaced by the arrow when external. */
  iconEnd?: ReactNode;
  /** Where it leads, in words that make sense alone. */
  children: ReactNode;
}

/** Takes the person to another place: a page, a section, a file. */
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
    <svg aria-hidden="true" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}
