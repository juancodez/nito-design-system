import { forwardRef, type ReactNode } from "react";
import styles from "./EmptyState.module.css";

export interface EmptyStateProps {
  /** Decorative picture above the title. */
  icon?: ReactNode;
  /** What is missing here. */
  title: ReactNode;
  /** Match the surrounding document outline. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** Why, or what happens next. */
  description?: ReactNode;
  /** The button that fills it. */
  action?: ReactNode;
  /** A quieter way out, such as a link to help. */
  secondaryAction?: ReactNode;
  /** Extra class on the root, for placing it. The look is locked. */
  className?: string;
}

/** Show something meaningful when the natural content is empty — help the user understand why + what to do next. */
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
