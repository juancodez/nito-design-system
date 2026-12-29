import { forwardRef, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { IconButton } from "../IconButton/IconButton";
import { cx } from "../internal/cx";
import { useModal } from "../internal/useModal";
import styles from "./Drawer.module.css";

export interface DrawerProps {
  /** Controlled open state. */
  open: boolean;
  /** (open) => void */
  onOpenChange?: (open: boolean) => void;
  /** Heading, and the accessible name. */
  title: ReactNode;
  /** A line under the heading. Read together with it. */
  description?: ReactNode;
  /** The content. */
  children?: ReactNode;
  /** Action buttons area. */
  footer?: ReactNode;
  /** Where it sits. Floating panels move when there is no room. */
  placement?: "start" | "end" | "bottom";
  /** Accessible name of the close button. */
  closeLabel?: string;
  /** Extra class on the root, for placing it. The look is locked. */
  className?: string;
}

/** A panel from the edge for details or a longer form, without leaving the page. */
export const Drawer = forwardRef<HTMLDivElement, DrawerProps>(function Drawer(
  { open, onOpenChange, title, description, children, footer, placement = "end", closeLabel = "Close", className },
  ref,
) {
  const id = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const close = () => onOpenChange?.(false);
  useModal(panelRef, open, close);
  if (!open) return null;
  return createPortal(
    <div ref={ref} data-part="root" data-placement={placement} role="presentation" className={cx(styles.root, className)} onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div ref={panelRef} role="dialog" aria-modal="true" aria-labelledby={`${id}-title`} aria-describedby={description ? `${id}-description` : undefined} tabIndex={-1} data-part="panel" className={styles.panel}>
        <div className={styles.header}>
          <h2 id={`${id}-title`} data-part="title" className={styles.title}>{title}</h2>
          <IconButton hierarchy="tertiary" aria-label={closeLabel} data-dialog-close="" onPress={close} icon={<svg aria-hidden="true" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m12 4-8 8M4 4l8 8" /></svg>} />
        </div>
        <div data-part="body" className={styles.body}>
          {description && <p id={`${id}-description`} data-part="description" className={styles.description}>{description}</p>}
          {children}
        </div>
        {footer && <div data-part="footer" className={styles.footer}>{footer}</div>}
      </div>
    </div>,
    document.body,
  );
});
