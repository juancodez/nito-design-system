import { forwardRef, type ReactNode } from "react";
import styles from "./EmptyState.module.css";

export interface EmptyStateProps {
  icon?: ReactNode;
  title: ReactNode;
  /** Match the surrounding document outline. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  description?: ReactNode;
  action?: ReactNode;
  secondaryAction?: ReactNode;
  className?: string;
}

export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(function EmptyState(
  { icon, title, headingLevel = 3, description, action, secondaryAction, className },
  ref,
) {
  const Heading = `h${headingLevel}` as "h3";
  return (
    <div ref={ref} data-part="root" className={[styles.root, className].filter(Boolean).join(" ")}>
      {icon && <div data-part="icon" className={styles.icon} aria-hidden="true">{icon}</div>}
      <Heading data-part="title" className={styles.title}>{title}</Heading>
      {description && <p data-part="description" className={styles.description}>{description}</p>}
      {(action || secondaryAction) && (
        <div data-part="actions" className={styles.actions}>
          {secondaryAction}
          {action}
        </div>
      )}
    </div>
  );
});
