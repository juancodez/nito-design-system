import { forwardRef, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Input } from "../Input/Input";
import { Tag } from "../Tag/Tag";
import { cx } from "../internal/cx";
import { firstEnabled, matching, move } from "../internal/list";
import shared from "../internal/shared.module.css";
import { mergeRefs } from "../internal/trigger";
import { useDismiss, useFloating } from "../internal/useFloating";
import styles from "./MultiSelect.module.css";

export interface MultiSelectOption {
  /** What onChange reports. */
  value: string;
  /** What people read and search. */
  label: string;
  /** Cannot be used, and looks it. */
  disabled?: boolean;
}
export interface MultiSelectProps {
  /** { value, label, disabled? }[] */
  options: MultiSelectOption[];
  /** Controlled string[]. */
  value?: string[];
  /** Values chosen to begin with. */
  defaultValue?: string[];
  /** (values) => void */
  onChange?: (values: string[]) => void;
  /** Shown in the empty field. */
  placeholder?: string;
  /** Shown when nothing matches. */
  emptyLabel?: string;
  /** Accessible name of the list of chosen options. */
  chosenLabel?: string;
  /** Physical size. */
  size?: "s" | "m" | "l";
  /** Cannot be used or submitted. @default false */
  disabled?: boolean;
  /** Failed validation. FormField sets it with its error. @default false */
  invalid?: boolean;
  /** Must be filled in. FormField sets it. @default false */
  required?: boolean;
  /** DOM id. Generated when left out. */
  id?: string;
  /** Submitted once per chosen value. */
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

/** Pick several options from a long list by typing. */
export const MultiSelect = forwardRef<HTMLInputElement, MultiSelectProps>(function MultiSelect(
  { options, value, defaultValue = [], onChange, placeholder, emptyLabel = "No matches", chosenLabel = "Chosen", size = "m", disabled, invalid, required, id: idProp, name, className, ...aria },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  const fieldRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useFloating(fieldRef, panelRef, open, "bottom-start", true);
  const close = () => {
    setOpen(false);
    setQuery("");
  };
  useDismiss([fieldRef, panelRef], open, close);

  const shown = matching(options, query);
  const show = () => {
    setActive(firstEnabled(options));
    setOpen(true);
  };
  const toggle = (option?: MultiSelectOption) => {
    if (!option || option.disabled) return;
    const next = current.includes(option.value) ? current.filter((v) => v !== option.value) : [...current, option.value];
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };
  useEffect(() => {
    if (open) panelRef.current?.querySelector("[data-highlighted]")?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return show();
      setActive(move(shown, active, e.key === "ArrowDown" ? 1 : -1));
    } else if (e.key === "Enter" && open) {
      e.preventDefault();
      toggle(shown[active]);
    } else if (e.key === "Backspace" && !query && current.length) toggle(options.find((o) => o.value === current[current.length - 1]));
    else if (e.key === "Escape" && open) {
      e.preventDefault();
      e.stopPropagation(); // an enclosing Dialog must not close too
      close();
    } else if (e.key === "Tab") close();
  };

  const chosen = current.map((v) => options.find((o) => o.value === v)).filter((o) => o !== undefined);
  return (
    <div data-part="root" className={cx(styles.root, className)}>
      {name && current.map((v) => <input key={v} type="hidden" name={name} value={v} disabled={disabled} />)}
      <div ref={fieldRef}>
        <Input
          {...aria}
          ref={mergeRefs(ref, inputRef)}
          id={id}
          className={styles.input}
          size={size}
          disabled={disabled}
          invalid={invalid}
          aria-required={required || undefined}
          placeholder={placeholder}
          autoComplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-haspopup="listbox"
          aria-expanded={open && shown.length > 0}
          aria-controls={open && shown.length ? `${id}-listbox` : undefined}
          aria-activedescendant={open && shown[active] ? `${id}-option-${active}` : undefined}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(firstEnabled(matching(options, e.target.value)));
            setOpen(true);
          }}
          onClick={() => !open && show()}
          onKeyDown={onKeyDown}
          iconEnd={<svg aria-hidden="true" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m4 6 4 5 4-5" /></svg>}
        />
      </div>
      {open && (
        <div ref={panelRef} {...{ popover: "manual" }} data-part="panel" className={cx(shared.floating, styles.panel)} onMouseDown={(e) => e.preventDefault() /* focus stays in the field */}>
          {shown.length ? (
            <ul id={`${id}-listbox`} role="listbox" aria-multiselectable="true" data-part="listbox" className={styles.listbox} aria-label={aria["aria-label"]} aria-labelledby={aria["aria-labelledby"]}>
              {shown.map((o, i) => {
                const on = current.includes(o.value);
                return (
                  <li key={o.value} id={`${id}-option-${i}`} role="option" aria-selected={on} aria-disabled={o.disabled || undefined} data-part="option" data-highlighted={i === active || undefined} className={cx(shared.row, styles.option)} onPointerMove={() => !o.disabled && setActive(i)} onClick={() => toggle(o)}>
                    <span className={styles.label}>{o.label}</span>
                    {on && <svg aria-hidden="true" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><path d="m3.5 8.5 3 3 6-7" /></svg>}
                  </li>
                );
              })}
            </ul>
          ) : <p role="status" data-part="empty" className={styles.empty}>{emptyLabel}</p>}
        </div>
      )}
      {chosen.length > 0 && (
        <ul role="list" aria-label={chosenLabel} data-part="chosen" className={styles.chosen}>
          {chosen.map((o) => (
            <li key={o.value}>
              <Tag onRemove={disabled ? undefined : () => (toggle({ ...o, disabled: false }), inputRef.current?.focus())}>{o.label}</Tag>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});
