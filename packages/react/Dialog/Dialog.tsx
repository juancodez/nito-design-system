import {
  forwardRef,
  useId,
  useRef,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { useModal } from "../internal/useModal";
import styles from "./Dialog.module.css";

type Size = "s" | "m" | "l";

export interface DialogProps {
  /** Controlled open state. */
  open: boolean;
  /** (open) => void. Called by Escape, the backdrop and the close button. */
  onOpenChange?: (nextOpen: boolean) => void;
  /** Heading, and the accessible name. */
  title: ReactNode;
  /** Optional sub-heading; wired to aria-describedby. */
  description?: ReactNode;
  /** The content. */
  children?: ReactNode;
  /** Action buttons area. */
  footer?: ReactNode;
  /** Physical size. */
  size?: Size;
  /** A press outside closes it. */
  closeOnBackdrop?: boolean;
  /** Escape closes it. */
  closeOnEscape?: boolean;
  /** DOM id. Generated when left out. */
  id?: string;
  /** Accessible name, when no visible text names it. */
  "aria-label"?: string;
  /** Extra class on the root, for placing it. The look is locked. */
  className?: string;
}

const CloseIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 4-8 8M4 4l8 8" />
  </svg>
);

/** Interrupt the user flow to require a decision or present important info that needs full attention. */
export const Dialog = forwardRef<HTMLDivElement, DialogProps>(function Dialog(
  {
    open,
    onOpenChange,
    title,
    description,
    children,
    footer,
    size = "m",
    closeOnBackdrop = true,
    closeOnEscape = true,
    id: idProp,
    "aria-label": ariaLabel,
    className,
  },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const titleId = `${id}-title`;
  const descId = `${id}-description`;
  const panelRef = useRef<HTMLDivElement>(null);

  const close = () => onOpenChange?.(false);
  useModal(panelRef, open, close, closeOnEscape);

  if (!open) return null;

  return createPortal(
    <div
      ref={ref}
      data-part="root"
      className={[styles.root, className].filter(Boolean).join(" ")}
      role="presentation"
      onMouseDown={(e) => {
        if (closeOnBackdrop && e.target === e.currentTarget) close();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={ariaLabel ? undefined : titleId}
        aria-label={ariaLabel}
        aria-describedby={description ? descId : undefined}
        data-part="panel"
        data-size={size}
        className={styles.panel}
        tabIndex={-1}
      >
        <div data-part="header" className={styles.header}>
          <h2 id={titleId} data-part="title" className={styles.title}>{title}</h2>
          <button type="button" className={styles.closeBtn} aria-label="Close dialog" data-part="close-btn" data-dialog-close="" onClick={close}>
            <CloseIcon />
          </button>
        </div>
        {description && (
          <p id={descId} data-part="description" className={styles.description}>{description}</p>
        )}
        <div data-part="body" className={styles.body}>
          {children}
        </div>
        {footer && (
          <div data-part="footer" className={styles.footer}>{footer}</div>
        )}
      </div>
    </div>,
    document.body,
  );
});
