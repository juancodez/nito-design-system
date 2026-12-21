import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  type ReactNode,
} from "react";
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
  const prevFocusRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => onOpenChange?.(false), [onOpenChange]);

  // Focus trap + body scroll lock + remember/restore focus.
  useEffect(() => {
    if (!open) return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus first focusable in panel.
    requestAnimationFrame(() => {
      if (!panelRef.current) return;
      const first = panelRef.current.querySelector<HTMLElement>(
        "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])",
      );
      (first ?? panelRef.current).focus();
    });

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && closeOnEscape) {
        e.preventDefault();
        close();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            "button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex='-1'])",
          ),
        ).filter((el) => !el.hasAttribute("disabled"));
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
      prevFocusRef.current?.focus?.();
    };
  }, [open, closeOnEscape, close]);

  if (!open) return null;

  return (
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
        <header data-part="header" className={styles.header}>
          <h2 id={titleId} className={styles.title}>{title}</h2>
          <button type="button" className={styles.closeBtn} aria-label="Close dialog" onClick={close}>
            <CloseIcon />
          </button>
        </header>
        {description && (
          <p id={descId} data-part="description" className={styles.description}>{description}</p>
        )}
        <div data-part="body" className={styles.body}>
          {children}
        </div>
        {footer && (
          <footer data-part="footer" className={styles.footer}>{footer}</footer>
        )}
      </div>
    </div>
  );
});

