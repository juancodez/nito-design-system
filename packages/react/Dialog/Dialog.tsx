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
  open: boolean;
  onOpenChange?: (nextOpen: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  size?: Size;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
  id?: string;
  "aria-label"?: string;
  className?: string;
}

const CloseIcon = () => (
  <svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 4-8 8M4 4l8 8" />
  </svg>
);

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
