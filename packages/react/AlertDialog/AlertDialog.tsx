import { forwardRef, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Button } from "../Button/Button";
import dialog from "../Dialog/Dialog.module.css";
import { cx } from "../internal/cx";
import { useModal } from "../internal/useModal";
import styles from "./AlertDialog.module.css";

export interface AlertDialogProps {
  /** Controlled open state. */
  open: boolean;
  /** (open) => void. Called with false on cancel and Escape. */
  onOpenChange?: (open: boolean) => void;
  /** The question. */
  title: ReactNode;
  /** What happens, and what cannot be undone. */
  description: ReactNode;
  /** The verb and its object. */
  confirmLabel: string;
  /** The way out. */
  cancelLabel?: string;
  /** Runs the action. Close it yourself when it worked. */
  onConfirm: () => void;
  /** What it means, which sets the color of the confirm button. */
  variant?: "neutral" | "danger";
  /** The action is running. Blocks both buttons and Escape. */
  loading?: boolean;
  /** Extra class on the root, for placing it. The look is locked. */
  className?: string;
}

/** Asks someone to confirm one action before it happens. */
export const AlertDialog = forwardRef<HTMLDivElement, AlertDialogProps>(function AlertDialog(
  { open, onOpenChange, title, description, confirmLabel, cancelLabel = "Cancel", onConfirm, variant = "neutral", loading = false, className },
  ref,
) {
  const id = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const cancel = () => !loading && onOpenChange?.(false);
  useModal(panelRef, open, cancel, !loading);
  if (!open) return null;
  return createPortal(
    <div ref={ref} data-part="root" role="presentation" className={cx(dialog.root, className)}>
      <div ref={panelRef} role="alertdialog" aria-modal="true" aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`} tabIndex={-1} data-part="panel" data-size="s" className={dialog.panel}>
        <div className={styles.text}>
          <h2 id={`${id}-title`} data-part="title" className={dialog.title}>{title}</h2>
          <p id={`${id}-description`} data-part="description" className={styles.description}>{description}</p>
        </div>
        {/* Cancel comes first: it gets the focus. */}
        <div data-part="footer" className={cx(dialog.footer, styles.footer)}>
          <Button hierarchy="tertiary" disabled={loading} onPress={cancel}>{cancelLabel}</Button>
          <Button variant={variant} loading={loading} onPress={onConfirm}>{confirmLabel}</Button>
        </div>
      </div>
    </div>,
    document.body,
  );
});
