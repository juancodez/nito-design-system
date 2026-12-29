import { forwardRef, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactElement, type ReactNode } from "react";
import { cx } from "../internal/cx";
import shared from "../internal/shared.module.css";
import { mergeRefs, renderTrigger } from "../internal/trigger";
import { useDismiss, useFloating } from "../internal/useFloating";
import { FOCUSABLE } from "../internal/useModal";
import styles from "./Popover.module.css";

export interface PopoverProps {
  /** A Button or IconButton. */
  trigger: ReactElement;
  /** Heading, and the accessible name. */
  title?: ReactNode;
  /** The content. */
  children: ReactNode;
  /** Where it sits. Floating panels move when there is no room. */
  placement?: "top" | "top-start" | "top-end" | "bottom" | "bottom-start" | "bottom-end";
  /** Controlled state. */
  open?: boolean;
  /** Open to begin with. */
  defaultOpen?: boolean;
  /** (open) => void */
  onOpenChange?: (open: boolean) => void;
  /** Accessible name, when no visible text names it. */
  "aria-label"?: string;
  /** Extra class on the root, for placing it. The look is locked. */
  className?: string;
}

/** Holds a few controls or a short explanation next to the button that opens it. */
export const Popover = forwardRef<HTMLDivElement, PopoverProps>(function Popover(
  { trigger, title, children, placement = "bottom-start", open: openProp, defaultOpen = false, onOpenChange, "aria-label": ariaLabel, className },
  ref,
) {
  const id = useId();
  const [internal, setInternal] = useState(defaultOpen);
  const open = openProp ?? internal;
  const anchorRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const setOpen = (next: boolean) => {
    if (openProp === undefined) setInternal(next);
    onOpenChange?.(next);
  };
  useFloating(anchorRef, panelRef, open, placement);
  useDismiss([anchorRef, panelRef], open, () => setOpen(false));

  useEffect(() => {
    const panel = panelRef.current;
    if (open && panel && !panel.contains(document.activeElement)) (panel.querySelector<HTMLElement>(FOCUSABLE) ?? panel).focus();
  }, [open]);

  const onEscape = (e: KeyboardEvent) => {
    if (!open || e.key !== "Escape") return;
    e.stopPropagation(); // an enclosing Dialog must not close too
    setOpen(false);
    anchorRef.current?.focus();
  };

  return (
    <>
      {renderTrigger(trigger, anchorRef, () => setOpen(!open), { "aria-haspopup": "dialog", "aria-expanded": open, "aria-controls": open ? id : undefined, onKeyDown: onEscape })}
      {open && (
        <div
          ref={mergeRefs(ref, panelRef)}
          id={id}
          role="dialog"
          aria-label={ariaLabel}
          aria-labelledby={title && !ariaLabel ? `${id}-title` : undefined}
          tabIndex={-1}
          {...{ popover: "manual" }}
          data-part="root"
          className={cx(shared.floating, styles.root, className)}
          onKeyDown={onEscape}
        >
          {title && <p id={`${id}-title`} data-part="title" className={styles.title}>{title}</p>}
          <div data-part="body" className={styles.body}>{children}</div>
        </div>
      )}
    </>
  );
});
