import { forwardRef, type ReactNode } from "react";
import styles from "./EmptyState.module.css";

export interface EmptyStateProps {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  secondaryAction?: ReactNode;
  className?: string;
}

export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(function EmptyState(
  { icon, title, description, action, secondaryAction, className },
  ref,
) {
  return (
    <div ref={ref} data-part="root" className={[styles.root, className].filter(Boolean).join(" ")}>
      {icon && <div data-part="icon" className={styles.icon} aria-hidden="true">{icon}</div>}
      <h3 data-part="title" className={styles.title}>{title}</h3>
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
