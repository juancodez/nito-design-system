import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type MutableRefObject,
} from "react";
import { useAnchoredPanel } from "../internal/useAnchoredPanel";
import styles from "./Select.module.css";

type Size = "s" | "m" | "l";
type Variant = "neutral" | "danger";

export interface SelectOption {
  /** What onChange reports. */
  value: string;
  /** What people read. */
  label: string;
  /** Cannot be used, and looks it. */
  disabled?: boolean;
}

export interface SelectProps {
  /** Controlled selected value (option id). */
  value?: string;
  /** Uncontrolled initial. */
  defaultValue?: string;
  /** Fires with (nextValue, option, event) when a selection is committed. */
  onChange?: (nextValue: string, option: SelectOption) => void;
  /** Array of { value: string, label: string, disabled?: boolean } */
  options: SelectOption[];
  /** Shown when no option is selected. */
  placeholder?: string;
  /** Cannot be used, and looks it. */
  disabled?: boolean;
  /** aria-invalid=true; triggers danger metal. */
  invalid?: boolean;
  /** The name other libraries use.
   *  @deprecated Use `invalid`. `npm run codemod` renames it. */
  isInvalid?: boolean;
  /** Has to be filled in. FormField sets it. */
  required?: boolean;
  /** Physical size. */
  size?: Size;
  /** What it means, which sets the color. Separate from hierarchy. */
  variant?: Variant;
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

const ChevronDown = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="4 6 8 11 12 6" />
  </svg>
);

/** Pick one option from a known set of 2-~12. */
export const Select = forwardRef<HTMLButtonElement, SelectProps>(function Select(
  {
    value,
    defaultValue,
    onChange,
    options,
    placeholder = "Select…",
    disabled = false,
    isInvalid = false,
    invalid = isInvalid,
    required = false,
    size = "m",
    variant = "neutral",
    id: idProp,
    name,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    className,
  },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const listboxId = `${id}-listbox`;

  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue);
  const currentValue = isControlled ? value : internalValue;

  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(() =>
    options.findIndex((o) => o.value === currentValue),
  );

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const typeahead = useRef({ text: "", at: 0 });
  const placement = useAnchoredPanel(rootRef, panelRef, open, () => setOpen(false));
  const effectiveVariant: Variant = invalid ? "danger" : variant;
  const selectedOption = options.find((o) => o.value === currentValue);
  const displayLabel = selectedOption?.label ?? placeholder;
  const showPlaceholder = !selectedOption;

  // Merge external ref with internal.
  const setTriggerRef = useCallback(
    (node: HTMLButtonElement | null) => {
      triggerRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as MutableRefObject<HTMLButtonElement | null>).current = node;
    },
    [ref],
  );

  const openPanel = () => {
    const idx = options.findIndex((o) => o.value === currentValue);
    setHighlightedIndex(idx >= 0 ? idx : nextEnabledIndex(options, -1, 1));
    setOpen(true);
  };

  // aria-activedescendant does not scroll; keep the highlighted option visible.
  useEffect(() => {
    if (open) panelRef.current?.querySelector("[data-highlighted]")?.scrollIntoView({ block: "nearest" });
  }, [open, highlightedIndex]);

  const handleTypeahead = (char: string, at: number) => {
    const buffer = typeahead.current;
    buffer.text = at - buffer.at > 500 ? char : buffer.text + char;
    buffer.at = at;
    const query = buffer.text.toLowerCase();
    const matches = (o: SelectOption) => !o.disabled && o.label.toLowerCase().startsWith(query);
    // A fresh single character moves on from the current option, so repeating it cycles.
    const from = Math.max(highlightedIndex, 0) + (query.length === 1 ? 1 : 0);
    const found = options.map((_, i) => (from + i) % options.length).find((i) => matches(options[i]));
    if (found !== undefined) setHighlightedIndex(found);
  };

  const commit = useCallback(
    (index: number) => {
      const option = options[index];
      if (!option || option.disabled) return;
      if (!isControlled) setInternalValue(option.value);
      onChange?.(option.value, option);
      setOpen(false);
      // Return focus to trigger on close.
      requestAnimationFrame(() => triggerRef.current?.focus());
    },
    [options, isControlled, onChange],
  );

  const handleTriggerKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const typing =
      e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey &&
      (e.key !== " " || (open && typeahead.current.text !== "" && e.timeStamp - typeahead.current.at < 500));
    if (typing) {
      e.preventDefault();
      if (!open) openPanel();
      handleTypeahead(e.key, e.timeStamp);
      return;
    }
    if (!open) {
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        openPanel();
      }
      return;
    }
    // Open state — keyboard operates on the listbox via aria-activedescendant.
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlightedIndex((i) => nextEnabledIndex(options, i, 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightedIndex((i) => nextEnabledIndex(options, i, -1));
        break;
      case "Home":
        e.preventDefault();
        setHighlightedIndex(nextEnabledIndex(options, -1, 1));
        break;
      case "End":
        e.preventDefault();
        setHighlightedIndex(nextEnabledIndex(options, options.length, -1));
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        commit(highlightedIndex);
        break;
      case "Escape":
        e.preventDefault();
        e.stopPropagation(); // an enclosing Dialog must not close too
        setOpen(false);
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  };

  const handleOptionClick = (e: MouseEvent<HTMLLIElement>, index: number) => {
    e.preventDefault();
    commit(index);
  };

  const highlightedId = highlightedIndex >= 0 ? `${id}-option-${highlightedIndex}` : undefined;

  return (
    <div
      ref={rootRef}
      data-part="root"
      data-size={size}
      data-variant={effectiveVariant}
      data-open={open || undefined}
      data-placement={open ? placement : undefined}
      className={[styles.root, className].filter(Boolean).join(" ")}
    >
      {/* Hidden native input to carry value for form submission */}
      {name && <input type="hidden" name={name} value={currentValue ?? ""} disabled={disabled} />}

      <button
        ref={setTriggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-activedescendant={open ? highlightedId : undefined}
        aria-invalid={invalid || variant === "danger" || undefined}
        aria-required={required || undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        disabled={disabled}
        data-part="trigger"
        data-placeholder={showPlaceholder || undefined}
        className={styles.trigger}
        onClick={() => (open ? setOpen(false) : openPanel())}
        onKeyDown={handleTriggerKey}
      >
        <span data-part="value" className={styles.value}>{displayLabel}</span>
        <span data-part="chevron" className={styles.chevron} aria-hidden="true">
          <ChevronDown />
        </span>
      </button>

      {open && (
        <div ref={panelRef} data-part="panel" className={styles.panel}>
          <ul
            id={listboxId}
            role="listbox"
            data-part="listbox"
            className={styles.listbox}
            tabIndex={-1}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabel ? undefined : ariaLabelledBy ?? id}
          >
            {options.map((option, index) => {
              const isSelected = option.value === currentValue;
              const isHighlighted = index === highlightedIndex;
              return (
                <li
                  key={option.value}
                  id={`${id}-option-${index}`}
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={option.disabled || undefined}
                  data-part="option"
                  data-highlighted={isHighlighted || undefined}
                  data-selected={isSelected || undefined}
                  data-disabled={option.disabled || undefined}
                  className={styles.option}
                  onMouseEnter={() => !option.disabled && setHighlightedIndex(index)}
                  onMouseDown={(e) => handleOptionClick(e, index)}
                >
                  {option.label}
                  {isSelected && (
                    <svg className={styles.checkmark} viewBox="0 0 16 16" width="1em" height="1em" aria-hidden="true">
                      <path d="M3.5 8.5 L7 12 L13 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
});

function nextEnabledIndex(options: SelectOption[], from: number, dir: 1 | -1): number {
  const n = options.length;
  if (n === 0) return -1;
  let i = from;
  for (let step = 0; step < n; step++) {
    i = (i + dir + n) % n;
    if (!options[i].disabled) return i;
  }
  return from;
}
