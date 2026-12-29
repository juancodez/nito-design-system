import { cloneElement, useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent, type PointerEvent, type ReactElement, type Ref } from "react";
import { cx } from "../internal/cx";
import shared from "../internal/shared.module.css";
import { mergeRefs } from "../internal/trigger";
import { useFloating } from "../internal/useFloating";
import styles from "./Tooltip.module.css";

export interface TooltipProps {
  /** The words. Same as the trigger's aria-label. */
  label: string;
  /** Where it sits. Floating panels move when there is no room. */
  placement?: "top" | "bottom" | "left" | "right";
  /** One focusable element. */
  children: ReactElement;
  /** Extra class on the root, for placing it. The look is locked. */
  className?: string;
}

/** Long enough not to flash while the pointer crosses a toolbar; leaving gives time to reach the tooltip. */
const OPEN_AFTER = 400;
const CLOSE_AFTER = 120;

/** Shows sighted people the words behind an icon-only control. */
export function Tooltip({ label, placement = "top", children, className }: TooltipProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useFloating(anchorRef, panelRef, open, placement);

  const later = (next: boolean, ms: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(next), ms);
  };
  const now = (next: boolean) => {
    clearTimeout(timer.current);
    setOpen(next);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  const own = children.props;
  return (
    <>
      {cloneElement(children, {
        ref: mergeRefs((children as unknown as { ref?: Ref<HTMLElement> }).ref, anchorRef),
        // The same words twice would be read twice.
        "aria-describedby": [own["aria-describedby"], open && own["aria-label"] !== label && id].filter(Boolean).join(" ") || undefined,
        onPointerEnter: (e: PointerEvent) => (own.onPointerEnter?.(e), e.pointerType !== "touch" && later(true, OPEN_AFTER)),
        onPointerLeave: (e: PointerEvent) => (own.onPointerLeave?.(e), later(false, CLOSE_AFTER)),
        onPointerDown: (e: PointerEvent) => (own.onPointerDown?.(e), now(false)),
        onFocus: (e: FocusEvent) => (own.onFocus?.(e), e.target.matches(":focus-visible") && now(true)),
        onBlur: (e: FocusEvent) => (own.onBlur?.(e), now(false)),
        onKeyDown: (e: KeyboardEvent) => {
          if (open && e.key === "Escape") {
            e.stopPropagation(); // an enclosing Dialog must not close too
            now(false);
          }
          own.onKeyDown?.(e);
        },
      })}
      {open && (
        <div
          ref={panelRef}
          id={id}
          role="tooltip"
          {...{ popover: "manual" }}
          data-part="root"
          className={cx(shared.floating, styles.root, className)}
          onPointerEnter={() => now(true)}
          onPointerLeave={() => later(false, CLOSE_AFTER)}
        >
          {label}
        </div>
      )}
    </>
  );
}
