import { forwardRef, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import styles from "./DatePicker.module.css";

type Size = "s" | "m" | "l";
type Variant = "neutral" | "danger";

export interface DatePickerProps {
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date | null) => void;
  minDate?: Date;
  maxDate?: Date;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  size?: Size;
  variant?: Variant;
  format?: Intl.DateTimeFormatOptions;
  locale?: string;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  className?: string;
}

const DAY_NAMES_EN = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

const CalendarIcon = () => (
  <svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2.5" y="3.5" width="11" height="10" rx="1.5" />
    <path d="M2.5 6.5h11M5.5 2v3M10.5 2v3" />
  </svg>
);
const ChevronLeft = () => (
  <svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="10 4 6 8 10 12" /></svg>
);
const ChevronRight = () => (
  <svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 4 10 8 6 12" /></svg>
);

const startOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1);
const addMonths = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth() + n, 1);
const isSameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const isBefore = (a: Date, b: Date) => a.getTime() < b.getTime();
const isAfter = (a: Date, b: Date) => a.getTime() > b.getTime();

function buildMonthGrid(viewDate: Date): Date[] {
  // Monday-first week; 6 rows × 7 cols = 42 cells.
  const firstOfMonth = startOfMonth(viewDate);
  const dayOfWeek = (firstOfMonth.getDay() + 6) % 7; // 0=Mon ... 6=Sun
  const gridStart = new Date(firstOfMonth);
  gridStart.setDate(firstOfMonth.getDate() - dayOfWeek);
  return Array.from({ length: 42 }, (_, i) => {
    const d = new Date(gridStart);
    d.setDate(gridStart.getDate() + i);
    return d;
  });
}

export const DatePicker = forwardRef<HTMLButtonElement, DatePickerProps>(function DatePicker(
  {
    value,
    defaultValue,
    onChange,
    minDate,
    maxDate,
    placeholder = "Select date",
    disabled = false,
    invalid = false,
    size = "m",
    variant = "neutral",
    format = { year: "numeric", month: "short", day: "numeric" },
    locale,
    id: idProp,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    className,
  },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const gridId = `${id}-grid`;

  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<Date | null | undefined>(defaultValue);
  const currentValue = isControlled ? value : internalValue;

  const [open, setOpen] = useState(false);
  const [viewDate, setViewDate] = useState<Date>(() => startOfMonth(currentValue ?? new Date()));
  const [focusedDate, setFocusedDate] = useState<Date>(() => currentValue ?? new Date());
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const effectiveVariant: Variant = invalid ? "danger" : variant;

  useEffect(() => {
    if (!open) return;
    const handler = (e: Event) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  useEffect(() => {
    if (open) {
      const anchor = currentValue ?? new Date();
      setViewDate(startOfMonth(anchor));
      setFocusedDate(anchor);
    }
  }, [open, currentValue]);

  const display = currentValue
    ? new Intl.DateTimeFormat(locale, format).format(currentValue)
    : placeholder;

  const isDisabled = (d: Date) => {
    if (minDate && isBefore(d, minDate)) return true;
    if (maxDate && isAfter(d, maxDate)) return true;
    return false;
  };

  const commit = (d: Date) => {
    if (isDisabled(d)) return;
    if (!isControlled) setInternalValue(d);
    onChange?.(d);
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const moveFocus = (deltaDays: number) => {
    const next = new Date(focusedDate);
    next.setDate(focusedDate.getDate() + deltaDays);
    setFocusedDate(next);
    if (next.getMonth() !== viewDate.getMonth() || next.getFullYear() !== viewDate.getFullYear()) {
      setViewDate(startOfMonth(next));
    }
  };

  const handleGridKey = (e: KeyboardEvent<HTMLDivElement>) => {
    switch (e.key) {
      case "ArrowLeft":  e.preventDefault(); moveFocus(-1); break;
      case "ArrowRight": e.preventDefault(); moveFocus(1); break;
      case "ArrowUp":    e.preventDefault(); moveFocus(-7); break;
      case "ArrowDown":  e.preventDefault(); moveFocus(7); break;
      case "PageUp":     e.preventDefault(); { const next = addMonths(viewDate, -1); setViewDate(next); setFocusedDate(next); } break;
      case "PageDown":   e.preventDefault(); { const next = addMonths(viewDate, 1); setViewDate(next); setFocusedDate(next); } break;
      case "Home":       e.preventDefault(); { const m = startOfMonth(focusedDate); setFocusedDate(m); } break;
      case "End":        e.preventDefault(); { const m = new Date(focusedDate.getFullYear(), focusedDate.getMonth() + 1, 0); setFocusedDate(m); } break;
      case "Enter":
      case " ":          e.preventDefault(); commit(focusedDate); break;
      case "Escape":     e.preventDefault(); setOpen(false); break;
    }
  };

  const monthLabel = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(viewDate);
  const grid = buildMonthGrid(viewDate);
  const today = new Date();

  return (
    <div
      ref={rootRef}
      data-part="root"
      data-size={size}
      data-variant={effectiveVariant}
      data-open={open || undefined}
      className={[styles.root, className].filter(Boolean).join(" ")}
    >
      <button
        ref={(node) => {
          triggerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLButtonElement | null>).current = node;
        }}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-invalid={invalid || variant === "danger" || undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        disabled={disabled}
        data-part="trigger"
        data-placeholder={!currentValue || undefined}
        className={styles.trigger}
        onClick={() => !disabled && setOpen((o) => !o)}
      >
        <span className={styles.value}>{display}</span>
        <span className={styles.icon} aria-hidden="true"><CalendarIcon /></span>
      </button>

      {open && (
        <div data-part="panel" role="dialog" aria-label="Choose date" className={styles.panel}>
          <div className={styles.header}>
            <button type="button" className={styles.navBtn} aria-label="Previous month" onClick={() => { const next = addMonths(viewDate, -1); setViewDate(next); setFocusedDate(next); }}>
              <ChevronLeft />
            </button>
            <span className={styles.monthLabel}>{monthLabel}</span>
            <button type="button" className={styles.navBtn} aria-label="Next month" onClick={() => { const next = addMonths(viewDate, 1); setViewDate(next); setFocusedDate(next); }}>
              <ChevronRight />
            </button>
          </div>
          <div className={styles.dayNames} aria-hidden="true">
            {DAY_NAMES_EN.map((d) => <span key={d}>{d}</span>)}
          </div>
          <div
            role="grid"
            id={gridId}
            tabIndex={0}
            aria-label={monthLabel}
            className={styles.grid}
            onKeyDown={handleGridKey}
          >
            {grid.map((d) => {
              const inMonth = d.getMonth() === viewDate.getMonth();
              const selected = currentValue && isSameDay(d, currentValue);
              const focused = isSameDay(d, focusedDate);
              const isToday = isSameDay(d, today);
              const disabledCell = isDisabled(d);
              return (
                <button
                  key={d.toISOString()}
                  type="button"
                  role="gridcell"
                  tabIndex={focused ? 0 : -1}
                  aria-selected={selected || undefined}
                  aria-current={isToday ? "date" : undefined}
                  aria-disabled={disabledCell || undefined}
                  disabled={disabledCell}
                  data-selected={selected || undefined}
                  data-focused={focused || undefined}
                  data-today={isToday || undefined}
                  data-outside={!inMonth || undefined}
                  className={styles.day}
                  onClick={() => commit(d)}
                  onFocus={() => setFocusedDate(d)}
                >
                  {d.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
});
