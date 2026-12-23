import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { Anchor } from "../internal/anchor";
import { cx } from "../internal/cx";
import shared from "../internal/shared.module.css";
import styles from "./Card.module.css";

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title?: ReactNode;
  /** Match the surrounding document outline. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  description?: ReactNode;
  media?: ReactNode;
  /** Makes the whole card a link, through its title. */
  href?: string;
  footer?: ReactNode;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { title, headingLevel = 3, description, media, href, footer, children, className, ...rest },
  ref,
) {
  const Heading = `h${headingLevel}` as "h3";
  return (
    <div ref={ref} {...rest} data-part="root" data-linked={(href && title) ? "" : undefined} className={cx(shared.surface, styles.root, className)}>
      {media && <div data-part="media" className={styles.media}>{media}</div>}
      {(title || description) && (
        <div className={styles.header}>
          {title && (
            <Heading data-part="title" className={styles.title}>
              {href ? <Anchor href={href} className={styles.link}>{title}</Anchor> : title}
            </Heading>
          )}
          {description && <p data-part="description" className={styles.description}>{description}</p>}
        </div>
      )}
      {children && <div data-part="body" className={styles.body}>{children}</div>}
      {footer && <div data-part="footer" className={styles.footer}>{footer}</div>}
    </div>
  );
});
