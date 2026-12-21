import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import styles from "./Select.module.css";

type Size = "s" | "m" | "l";
type Variant = "neutral" | "danger";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  value?: string;
  defaultValue?: string;
  onChange?: (nextValue: string, option: SelectOption) => void;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  required?: boolean;
  size?: Size;
  variant?: Variant;
  id?: string;
  name?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  className?: string;
}

const ChevronDown = () => (
  <svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="4 6 8 11 12 6" />
  </svg>
);

export const Select = forwardRef<HTMLButtonElement, SelectProps>(function Select(
  {
    value,
    defaultValue,
    onChange,
    options,
    placeholder = "Select…",
    disabled = false,
    invalid = false,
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
  const triggerRef = useRef<HTMLButtonElement>(null);
  const effectiveVariant: Variant = invalid ? "danger" : variant;
  const selectedOption = options.find((o) => o.value === currentValue);
  const displayLabel = selectedOption?.label ?? placeholder;
  const showPlaceholder = !selectedOption;

  // Merge external ref with internal.
  const setTriggerRef = useCallback(
    (node: HTMLButtonElement | null) => {
      triggerRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as React.MutableRefObject<HTMLButtonElement | null>).current = node;
    },
    [ref],
  );

  // Dismiss on outside-press.
  useEffect(() => {
    if (!open) return;
    const handler = (e: Event) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  // Reset highlight to selected when opening.
  useEffect(() => {
    if (open) {
      const idx = options.findIndex((o) => o.value === currentValue);
      setHighlightedIndex(idx >= 0 ? idx : nextEnabledIndex(options, -1, 1));
    }
  }, [open, currentValue, options]);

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
    if (!open) {
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        setOpen(true);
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
      className={[styles.root, className].filter(Boolean).join(" ")}
    >
      {/* Hidden native input to carry value for form submission */}
      {name && <input type="hidden" name={name} value={currentValue ?? ""} />}

      <button
        ref={setTriggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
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
        onClick={() => !disabled && setOpen((o) => !o)}
        onKeyDown={handleTriggerKey}
      >
        <span data-part="value" className={styles.value}>{displayLabel}</span>
        <span data-part="chevron" className={styles.chevron} aria-hidden="true">
          <ChevronDown />
        </span>
      </button>

      {open && (
        <div data-part="panel" className={styles.panel}>
          <ul
            id={listboxId}
            role="listbox"
            data-part="listbox"
            className={styles.listbox}
            tabIndex={-1}
            aria-labelledby={ariaLabelledBy ?? id}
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
