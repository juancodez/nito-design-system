import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { IconButton } from "../IconButton/IconButton";
import { cx } from "../internal/cx";
import { StatusGlyph } from "../internal/StatusGlyph";
import styles from "./Notice.module.css";

export interface NoticeProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** What it means, which sets the color. Separate from hierarchy. */
  variant?: "neutral" | "success" | "warning" | "danger";
  /** The name other libraries use.
   *  @deprecated Use `variant`. `npm run codemod` renames it. */
  color?: "neutral" | "success" | "warning" | "danger";
  /** The name other libraries use.
   *  @deprecated Use `variant`. `npm run codemod` renames it. */
  severity?: "neutral" | "success" | "warning" | "danger";
  /** What happened, in one line. */
  title: ReactNode;
  /** Details, and how to solve it. */
  children?: ReactNode;
  /** One Button or Link that solves it. */
  action?: ReactNode;
  /** Shows the close button. The consumer removes the Notice. */
  onDismiss?: () => void;
  /** Accessible name of the close button. */
  dismissLabel?: string;
}

/** A message that belongs to this page and stays until it is solved or dismissed. */
export const Notice = forwardRef<HTMLDivElement, NoticeProps>(function Notice(
  { color, severity, variant = severity ?? color ?? "neutral", title, children, action, onDismiss, dismissLabel = "Dismiss", className, ...rest },
  ref,
) {
  return (
    <div ref={ref} {...rest} data-part="root" data-variant={variant} className={cx(styles.root, className)}>
      <span data-part="icon" className={styles.icon}><StatusGlyph status={variant} /></span>
      <div className={styles.content}>
        <p data-part="title" className={styles.title}>{title}</p>
        {children && <div data-part="body" className={styles.body}>{children}</div>}
        {action && <div data-part="action" className={styles.action}>{action}</div>}
      </div>
      {onDismiss && (
        <span data-part="dismiss" className={styles.dismiss}>
          <IconButton hierarchy="tertiary" aria-label={dismissLabel} onPress={onDismiss} icon={<svg aria-hidden="true" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m12 4-8 8M4 4l8 8" /></svg>} />
        </span>
      )}
    </div>
  );
});
