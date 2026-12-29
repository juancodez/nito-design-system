import { forwardRef, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode, type Ref } from "react";
import { createPortal } from "react-dom";
import dialog from "../Dialog/Dialog.module.css";
import { IconButton } from "../IconButton/IconButton";
import { Input } from "../Input/Input";
import { Kbd } from "../Kbd/Kbd";
import { cx } from "../internal/cx";
import { firstEnabled, matching, move } from "../internal/list";
import shared from "../internal/shared.module.css";
import { useModal } from "../internal/useModal";
import styles from "./CommandPalette.module.css";

export interface Command {
  /** Unique among the commands. */
  id: string;
  /** What people read and search. */
  label: string;
  /** Runs after the palette has closed. */
  onSelect: () => void;
  /** Heading it is listed under. */
  group?: string;
  /** Decorative. */
  icon?: ReactNode;
  /** Shown at the end, for example "Ctrl+N". The product listens for them. */
  keys?: string;
  /** Other words that find it. */
  keywords?: string;
  /** Cannot be used, and looks it. */
  disabled?: boolean;
}
export interface CommandPaletteProps {
  /** Controlled open state. */
  open: boolean;
  /** (open) => void */
  onOpenChange: (open: boolean) => void;
  /** { id, label, onSelect, group?, icon?, keys?, keywords?, disabled? }[] */
  commands: Command[];
  /** Accessible name of the palette and its field. */
  label?: string;
  /** Shown in the empty field. */
  placeholder?: string;
  /** Shown when nothing matches. */
  emptyLabel?: string;
  /** Accessible name of the close button. */
  closeLabel?: string;
  /** Extra class on the root, for placing it. The look is locked. */
  className?: string;
}

/** Finds and runs any command from the keyboard. */
export const CommandPalette = forwardRef<HTMLDivElement, CommandPaletteProps>(function CommandPalette({ open, ...rest }, ref) {
  // Mounted while open, so every opening starts with an empty field.
  return open ? createPortal(<Palette {...rest} rootRef={ref} />, document.body) : null;
});

function Palette({ onOpenChange, commands, label = "Commands", placeholder = "Type a command", emptyLabel = "No matches", closeLabel = "Close", className, rootRef }: Omit<CommandPaletteProps, "open"> & { rootRef: Ref<HTMLDivElement> }) {
  const id = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const close = () => onOpenChange(false);
  useModal(panelRef, true, close);

  // In the order they are drawn: a group's commands together, where the group first appears.
  const inOrder = (list: Command[]) => [...new Set(list.map((c) => c.group))].flatMap((g) => list.filter((c) => c.group === g));
  const shown = inOrder(matching(commands, query));
  const [active, setActive] = useState(() => firstEnabled(inOrder(commands)));
  useEffect(() => {
    panelRef.current?.querySelector("[data-highlighted]")?.scrollIntoView({ block: "nearest" });
  }, [active, query]);

  const run = (command?: Command) => {
    if (!command || command.disabled) return;
    close(); // first, so a Dialog the command opens gives focus back to the opener
    command.onSelect();
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setActive(move(shown, active, e.key === "ArrowDown" ? 1 : -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(shown[active]);
    }
  };
  const option = (c: Command) => {
    const i = shown.indexOf(c);
    return (
      <div key={c.id} id={`${id}-${i}`} role="option" aria-selected={i === active} aria-disabled={c.disabled || undefined} data-part="option" data-highlighted={i === active || undefined} className={cx(shared.row, styles.option)} onPointerMove={() => !c.disabled && setActive(i)} onClick={() => run(c)}>
        {c.icon && <span className={styles.icon} aria-hidden="true">{c.icon}</span>}
        <span className={styles.label}>{c.label}</span>
        {c.keys && <span className={styles.keys}>{c.keys.split("+").map((k) => <Kbd key={k}>{k}</Kbd>)}</span>}
      </div>
    );
  };

  return (
    <div ref={rootRef} data-part="root" role="presentation" className={cx(dialog.root, styles.root, className)} onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div ref={panelRef} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1} data-part="panel" className={cx(dialog.panel, styles.panel)}>
        <div className={styles.field}>
          <Input
            className={styles.input}
            role="combobox"
            aria-label={label}
            aria-autocomplete="list"
            aria-expanded={shown.length > 0}
            aria-controls={shown.length ? `${id}-list` : undefined}
            aria-activedescendant={shown[active] ? `${id}-${active}` : undefined}
            autoComplete="off"
            placeholder={placeholder}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(firstEnabled(inOrder(matching(commands, e.target.value))));
            }}
            onKeyDown={onKeyDown}
          />
          <IconButton hierarchy="tertiary" aria-label={closeLabel} data-dialog-close="" onPress={close} icon={<svg aria-hidden="true" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m12 4-8 8M4 4l8 8" /></svg>} />
        </div>
        {shown.length ? (
          <div id={`${id}-list`} role="listbox" aria-label={label} data-part="listbox" className={styles.listbox} onMouseDown={(e) => e.preventDefault() /* focus stays in the field */}>
            {[...new Set(shown.map((c) => c.group))].map((g, n) => {
              const members = shown.filter((c) => c.group === g).map(option);
              return g === undefined ? members : (
                <div key={g} role="group" aria-labelledby={`${id}-group-${n}`}>
                  <div id={`${id}-group-${n}`} data-part="group" className={styles.group}>{g}</div>
                  {members}
                </div>
              );
            })}
          </div>
        ) : <p role="status" data-part="empty" className={styles.empty}>{emptyLabel}</p>}
      </div>
    </div>
  );
}
