import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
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

const FOCUSABLE =
  "a[href], button:not(:disabled), input:not(:disabled):not([type='hidden']), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex='-1'])";

// Only the topmost dialog reacts to Escape and Tab.
const openPanels: HTMLElement[] = [];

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

  // Latest props, read by the effect below without re-running it. Re-running on every parent
  // render would restore and re-steal focus on each keystroke in a controlled field.
  const latest = useRef({ closeOnEscape, onOpenChange });
  useEffect(() => {
    latest.current = { closeOnEscape, onOpenChange };
  });
  const close = () => latest.current.onOpenChange?.(false);

  // Focus trap + body scroll lock + remember/restore focus.
  useEffect(() => {
    const panel = panelRef.current;
    if (!open || !panel) return;
    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    openPanels.push(panel);

    const focusables = () => Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));

    // Content first, then the close button. An autoFocus child already has focus by now.
    if (!panel.contains(document.activeElement)) {
      const all = focusables();
      (all.find((el) => !el.hasAttribute("data-dialog-close")) ?? all[0] ?? panel).focus();
    }

    const isTopmost = () => openPanels[openPanels.length - 1] === panel;

    const handleKey = (e: KeyboardEvent) => {
      if (!isTopmost()) return;
      if (e.key === "Escape" && latest.current.closeOnEscape) {
        e.preventDefault();
        latest.current.onOpenChange?.(false);
      } else if (e.key === "Tab") {
        const all = focusables();
        const first = all[0] ?? panel;
        const last = all[all.length - 1] ?? panel;
        const active = document.activeElement;
        if (e.shiftKey && (active === first || active === panel)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    // Catches focus that leaves some other way (e.g. a radio group sitting last in the panel).
    const handleFocusIn = (e: FocusEvent) => {
      if (isTopmost() && !panel.contains(e.target as Node)) (focusables()[0] ?? panel).focus();
    };
    document.addEventListener("keydown", handleKey);
    document.addEventListener("focusin", handleFocusIn);

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("focusin", handleFocusIn);
      openPanels.splice(openPanels.indexOf(panel), 1);
      document.body.style.overflow = previousOverflow;
      opener?.focus();
    };
  }, [open]);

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
        <header data-part="header" className={styles.header}>
          <h2 id={titleId} data-part="title" className={styles.title}>{title}</h2>
          <button type="button" className={styles.closeBtn} aria-label="Close dialog" data-part="close-btn" data-dialog-close="" onClick={close}>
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
    </div>,
    document.body,
  );
});
