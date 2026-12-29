import { forwardRef, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Input } from "../Input/Input";
import { cx } from "../internal/cx";
import { firstEnabled, matching, move } from "../internal/list";
import shared from "../internal/shared.module.css";
import { useDismiss, useFloating } from "../internal/useFloating";
import styles from "./Combobox.module.css";

export interface ComboboxOption {
  /** What onChange reports. */
  value: string;
  /** What people read and search. */
  label: string;
  /** Cannot be used, and looks it. */
  disabled?: boolean;
}
export interface ComboboxProps {
  /** { value, label, disabled? }[] */
  options: ComboboxOption[];
  /** Controlled value of the chosen option. */
  value?: string;
  /** Value to begin with, when the component keeps its own state. */
  defaultValue?: string;
  /** (value, option) => void. value is '' and option undefined when cleared. */
  onChange?: (value: string, option?: ComboboxOption) => void;
  /** Shown while empty. Never the only label. */
  placeholder?: string;
  /** Physical size. */
  size?: "s" | "m" | "l";
  /** Cannot be used, and looks it. @default false */
  disabled?: boolean;
  /** Failed validation. FormField sets it with its error. @default false */
  invalid?: boolean;
  /** Has to be filled in. FormField sets it. @default false */
  required?: boolean;
  /** Shown when nothing matches. */
  emptyLabel?: string;
  /** DOM id. Generated when left out. */
  id?: string;
  /** Name it is submitted under in a form. */
  name?: string;
  /** Accessible name, when no visible text names it. */
  "aria-label"?: string;
  /** Id of the element that names it. FormField sets it. */
  "aria-labelledby"?: string;
  /** Id of its help or error text. FormField sets it. */
  "aria-describedby"?: string;
  /** Extra class on the root, for placing it. The look is locked. */
  className?: string;
}

/** Pick one option from a long list by typing part of its name. */
export const Combobox = forwardRef<HTMLInputElement, ComboboxProps>(function Combobox(
  { options, value, defaultValue = "", onChange, placeholder, size = "m", disabled, invalid, required, emptyLabel = "No matches", id: idProp, name, className, ...aria },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  const chosen = options.find((o) => o.value === current);
  const [open, setOpen] = useState(false);
  /** What is being typed; null while the field shows the chosen option. */
  const [query, setQuery] = useState<string | null>(null);
  const [active, setActive] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useFloating(rootRef, panelRef, open, "bottom-start", true);

  const shown = matching(options, query);

  const commit = (next: string, option?: ComboboxOption) => {
    if (value === undefined) setInternal(next);
    if (next !== current) onChange?.(next, option);
  };
  const close = () => {
    setOpen(false);
    setQuery(null);
  };
  useDismiss([rootRef, panelRef], open, close);

  const show = () => {
    setActive(Math.max(options.indexOf(chosen!), firstEnabled(options)));
    setOpen(true);
  };
  const choose = (option?: ComboboxOption) => {
    if (!option || option.disabled) return;
    commit(option.value, option);
    close();
  };
  useEffect(() => {
    if (open) panelRef.current?.querySelector("[data-highlighted]")?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return; // Enter and arrows belong to the input method
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return show();
      setActive(move(shown, active, e.key === "ArrowDown" ? 1 : -1));
    } else if (e.key === "Enter" && open) {
      e.preventDefault();
      choose(shown[active]);
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      e.stopPropagation(); // an enclosing Dialog must not close too
      close();
    } else if (e.key === "Tab") close();
  };

  return (
    <div ref={rootRef} data-part="root" data-open={open || undefined} className={cx(styles.root, className)}>
      {name && <input type="hidden" name={name} value={current} disabled={disabled} />}
      <Input
        {...aria}
        ref={ref}
        id={id}
        className={styles.input}
        size={size}
        disabled={disabled}
        invalid={invalid}
        required={required}
        placeholder={placeholder}
        autoComplete="off"
        role="combobox"
        aria-autocomplete="list"
        aria-haspopup="listbox"
        aria-expanded={open && shown.length > 0}
        aria-controls={open && shown.length ? `${id}-listbox` : undefined}
        aria-activedescendant={open && shown[active] ? `${id}-option-${active}` : undefined}
        value={query ?? chosen?.label ?? ""}
        onChange={(e) => {
          const text = e.target.value;
          setQuery(text);
          setActive(firstEnabled(matching(options, text)));
          setOpen(true);
          if (!text) commit("");
        }}
        onClick={() => !open && show()}
        onKeyDown={onKeyDown}
        iconEnd={<svg aria-hidden="true" className={styles.chevron} viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m4 6 4 5 4-5" /></svg>}
      />
      {open && (
        <div ref={panelRef} {...{ popover: "manual" }} data-part="panel" className={cx(shared.floating, styles.panel)} onMouseDown={(e) => e.preventDefault() /* focus stays in the field */}>
          {shown.length ? (
            <ul id={`${id}-listbox`} role="listbox" data-part="listbox" className={styles.listbox} aria-label={aria["aria-label"]} aria-labelledby={aria["aria-labelledby"]}>
              {shown.map((o, i) => (
                <li
                  key={o.value}
                  id={`${id}-option-${i}`}
                  role="option"
                  aria-selected={o.value === current}
                  aria-disabled={o.disabled || undefined}
                  data-part="option"
                  data-highlighted={i === active || undefined}
                  className={cx(shared.row, styles.option)}
                  onPointerMove={() => !o.disabled && setActive(i)}
                  onClick={() => choose(o)}
                >
                  {o.label}
                </li>
              ))}
            </ul>
          ) : (
            <p role="status" data-part="empty" className={styles.empty}>{emptyLabel}</p>
          )}
        </div>
      )}
    </div>
  );
});
