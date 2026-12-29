import { createContext, forwardRef, useContext, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactElement, type ReactNode } from "react";
import { Anchor } from "../internal/anchor";
import { cx } from "../internal/cx";
import shared from "../internal/shared.module.css";
import { mergeRefs, renderTrigger } from "../internal/trigger";
import { useDismiss, useFloating } from "../internal/useFloating";
import styles from "./Menu.module.css";

const MenuContext = createContext<() => void>(() => {});

export interface MenuProps {
  /** A Button or IconButton. */
  trigger: ReactElement;
  /** MenuItem takes onPress or href, icon, variant (neutral or danger) and disabled. */
  children: ReactNode;
  /** Where it sits. Floating panels move when there is no room. */
  placement?: "top" | "top-start" | "top-end" | "bottom" | "bottom-start" | "bottom-end";
  /** Extra class on the root, for placing it. The look is locked. */
  className?: string;
}

/** A short list of actions behind one button. */
export const Menu = forwardRef<HTMLDivElement, MenuProps>(function Menu({ trigger, children, placement = "bottom-start", className }, ref) {
  const autoId = useId();
  const triggerId = trigger.props.id ?? `${autoId}-trigger`;
  const [open, setOpen] = useState(false);
  const last = useRef(false); // ArrowUp opens on the last item
  const anchorRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const typed = useRef({ text: "", at: 0 });
  useFloating(anchorRef, panelRef, open, placement);
  useDismiss([anchorRef, panelRef], open, () => setOpen(false));

  const items = () => Array.from(panelRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])') ?? []);
  useEffect(() => {
    const all = items();
    if (open) all[last.current ? all.length - 1 : 0]?.focus();
  }, [open]);

  const show = (atEnd = false) => {
    last.current = atEnd;
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    anchorRef.current?.focus();
  };

  const onTriggerKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    show(e.key === "ArrowUp");
  };
  const onKey = (e: KeyboardEvent) => {
    const all = items();
    const at = all.indexOf(document.activeElement as HTMLElement);
    const go = (i: number) => (e.preventDefault(), all[(i + all.length) % all.length]?.focus());
    if (e.key === "ArrowDown") go(at + 1);
    else if (e.key === "ArrowUp") go(at < 0 ? all.length - 1 : at - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(all.length - 1);
    else if (e.key === "Tab") setOpen(false);
    else if (e.key === "Escape") {
      e.stopPropagation(); // an enclosing Dialog must not close too
      close();
    } else if (e.key.length === 1 && e.key !== " " && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const buffer = typed.current;
      buffer.text = e.timeStamp - buffer.at > 500 ? e.key.toLowerCase() : buffer.text + e.key.toLowerCase();
      buffer.at = e.timeStamp;
      const from = at + (buffer.text.length === 1 ? 1 : 0);
      all.map((_, i) => all[(from + i) % all.length]).find((el) => el.textContent?.trim().toLowerCase().startsWith(buffer.text))?.focus();
    }
  };

  return (
    <>
      {renderTrigger(trigger, anchorRef, () => (open ? setOpen(false) : show()), {
        id: triggerId, "aria-haspopup": "menu", "aria-expanded": open, "aria-controls": open ? `${autoId}-menu` : undefined, onKeyDown: onTriggerKey,
      })}
      {open && (
        <div ref={mergeRefs(ref, panelRef)} id={`${autoId}-menu`} role="menu" aria-labelledby={triggerId} tabIndex={-1} {...{ popover: "manual" }} data-part="root" className={cx(shared.floating, styles.root, className)} onKeyDown={onKey}>
          <MenuContext.Provider value={close}>{children}</MenuContext.Provider>
        </div>
      )}
    </>
  );
});

export interface MenuItemProps {
  /** Runs after the menu has closed. */
  onPress?: () => void;
  /** Makes it a link. */
  href?: string;
  /** Decorative. */
  icon?: ReactNode;
  /** danger for what destroys something. */
  variant?: "neutral" | "danger";
  /** Cannot be used, and looks it. */
  disabled?: boolean;
  /** The action, as a verb. */
  children: ReactNode;
}

/** One action or link in a Menu. */
export function MenuItem({ onPress, href, icon, variant = "neutral", disabled = false, children }: MenuItemProps) {
  const close = useContext(MenuContext);
  const props = {
    role: "menuitem",
    tabIndex: -1,
    "aria-disabled": disabled || undefined,
    "data-variant": variant,
    className: cx(shared.row, styles.item),
    onPointerMove: (e: { currentTarget: HTMLElement }) => !disabled && e.currentTarget.focus({ preventScroll: true }),
    onClick: (e: { preventDefault: () => void }) => {
      if (disabled) return e.preventDefault();
      close(); // first, so a Dialog the action opens gives focus back to the trigger
      onPress?.();
    },
  };
  const content = (
    <>
      {icon && <span data-part="icon" className={styles.icon} aria-hidden="true">{icon}</span>}
      {children}
    </>
  );
  return href !== undefined && !disabled ? <Anchor href={href} data-part="item" {...props}>{content}</Anchor> : <button type="button" data-part="item" {...props}>{content}</button>;
}

/** A line between groups of actions. */
export const MenuSeparator = () => <div role="separator" data-part="separator" className={styles.separator} />;
