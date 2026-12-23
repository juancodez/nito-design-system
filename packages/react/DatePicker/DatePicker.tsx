import { forwardRef, useEffect, useId, useRef, useState, type KeyboardEvent, type MutableRefObject } from "react";
import { useAnchoredPanel } from "../internal/useAnchoredPanel";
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
  required?: boolean;
  size?: Size;
  variant?: Variant;
  format?: Intl.DateTimeFormatOptions;
  locale?: string;
  /** 0 = Sunday … 6 = Saturday. */
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  className?: string;
}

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
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
/** Same day n months away, clamped to that month's length (Jan 31 + 1 → Feb 28). */
const addMonths = (d: Date, n: number) => {
  const lastDay = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), lastDay));
};
/** Comparable calendar day; ignores time so minDate/maxDate are inclusive. */
const dayKey = (d: Date) => d.getFullYear() * 10000 + d.getMonth() * 100 + d.getDate();

/** 6 weeks × 7 days covering the month. */
function buildMonthGrid(viewDate: Date, weekStartsOn: number): Date[][] {
  const first = startOfMonth(viewDate);
  const start = addDays(first, -((first.getDay() - weekStartsOn + 7) % 7));
  return Array.from({ length: 6 }, (_, week) => Array.from({ length: 7 }, (_, day) => addDays(start, week * 7 + day)));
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
    required = false,
    size = "m",
    variant = "neutral",
    format = { year: "numeric", month: "short", day: "numeric" },
    locale,
    weekStartsOn = 1,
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
  const panelId = `${id}-panel`;
  const monthId = `${id}-month`;

  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<Date | null | undefined>(defaultValue);
  const currentValue = isControlled ? value : internalValue;

  const [open, setOpen] = useState(false);
  // The focused day drives the visible month, so the two cannot disagree.
  const [focusedDate, setFocusedDate] = useState<Date>(() => currentValue ?? new Date());
  // Set when the keyboard (or opening) moved the day, so DOM focus follows; month buttons keep theirs.
  const moveDomFocus = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const placement = useAnchoredPanel(rootRef, panelRef, open, () => setOpen(false));
  const effectiveVariant: Variant = invalid ? "danger" : variant;

  useEffect(() => {
    if (!open || !moveDomFocus.current) return;
    moveDomFocus.current = false;
    panelRef.current?.querySelector<HTMLElement>("[data-focused]")?.focus();
  }, [open, focusedDate]);

  const openPanel = () => {
    moveDomFocus.current = true;
    setFocusedDate(currentValue ?? new Date());
    setOpen(true);
  };
  const closeToTrigger = () => {
    triggerRef.current?.focus();
    setOpen(false);
  };

  const display = currentValue ? new Intl.DateTimeFormat(locale, format).format(currentValue) : placeholder;

  const isDisabled = (d: Date) =>
    (minDate !== undefined && dayKey(d) < dayKey(minDate)) || (maxDate !== undefined && dayKey(d) > dayKey(maxDate));

  const commit = (d: Date) => {
    if (isDisabled(d)) return;
    if (!isControlled) setInternalValue(d);
    onChange?.(d);
    closeToTrigger();
  };

  const handleGridKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const weekday = (focusedDate.getDay() - weekStartsOn + 7) % 7;
    const moves: Record<string, () => Date> = {
      ArrowLeft: () => addDays(focusedDate, -1),
      ArrowRight: () => addDays(focusedDate, 1),
      ArrowUp: () => addDays(focusedDate, -7),
      ArrowDown: () => addDays(focusedDate, 7),
      Home: () => addDays(focusedDate, -weekday),
      End: () => addDays(focusedDate, 6 - weekday),
      PageUp: () => addMonths(focusedDate, e.shiftKey ? -12 : -1),
      PageDown: () => addMonths(focusedDate, e.shiftKey ? 12 : 1),
    };
    const move = moves[e.key];
    if (!move) return; // Enter and Space activate the focused day natively
    e.preventDefault();
    moveDomFocus.current = true;
    setFocusedDate(move());
  };

  const monthLabel = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(focusedDate);
  const dayLabel = new Intl.DateTimeFormat(locale, { dateStyle: "full" });
  const weekdayLong = new Intl.DateTimeFormat(locale, { weekday: "long" });
  const weekdayShort = new Intl.DateTimeFormat(locale, { weekday: "short" });
  const weeks = buildMonthGrid(focusedDate, weekStartsOn);
  const today = dayKey(new Date());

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
      <button
        ref={(node) => {
          triggerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as MutableRefObject<HTMLButtonElement | null>).current = node;
        }}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-required={required || undefined}
        aria-invalid={invalid || variant === "danger" || undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        disabled={disabled}
        data-part="trigger"
        data-placeholder={!currentValue || undefined}
        className={styles.trigger}
        onClick={() => (open ? setOpen(false) : openPanel())}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && !open) {
            e.preventDefault();
            openPanel();
          }
        }}
      >
        <span data-part="value" className={styles.value}>{display}</span>
        <span className={styles.icon} aria-hidden="true"><CalendarIcon /></span>
      </button>

      {open && (
        <div
          ref={panelRef}
          id={panelId}
          data-part="panel"
          role="dialog"
          aria-label="Choose date"
          className={styles.panel}
          onKeyDown={(e) => {
            if (e.key !== "Escape") return;
            e.preventDefault();
            e.stopPropagation(); // an enclosing Dialog must not close too
            closeToTrigger();
          }}
        >
          <div data-part="header" className={styles.header}>
            <button type="button" className={styles.navBtn} aria-label="Previous month" onClick={() => setFocusedDate(addMonths(focusedDate, -1))}>
              <ChevronLeft />
            </button>
            <span id={monthId} aria-live="polite" className={styles.monthLabel}>{monthLabel}</span>
            <button type="button" className={styles.navBtn} aria-label="Next month" onClick={() => setFocusedDate(addMonths(focusedDate, 1))}>
              <ChevronRight />
            </button>
          </div>
          <div role="grid" data-part="grid" aria-labelledby={monthId} className={styles.grid} onKeyDown={handleGridKey}>
            <div role="row" className={styles.week}>
              {weeks[0].map((d) => (
                <span key={d.getDay()} role="columnheader" aria-label={weekdayLong.format(d)} className={styles.dayName}>
                  {weekdayShort.format(d).slice(0, 2)}
                </span>
              ))}
            </div>
            {weeks.map((week) => (
              <div key={dayKey(week[0])} role="row" className={styles.week}>
                {week.map((d) => {
                  const selected = !!currentValue && dayKey(d) === dayKey(currentValue);
                  const focused = dayKey(d) === dayKey(focusedDate);
                  const isToday = dayKey(d) === today;
                  return (
                    <button
                      key={dayKey(d)}
                      type="button"
                      role="gridcell"
                      tabIndex={focused ? 0 : -1}
                      aria-label={dayLabel.format(d)}
                      aria-selected={selected}
                      aria-current={isToday ? "date" : undefined}
                      // Not `disabled`: arrow keys pass over out-of-range days and must be able to land on them.
                      aria-disabled={isDisabled(d) || undefined}
                      data-part="day"
                      data-selected={selected || undefined}
                      data-focused={focused || undefined}
                      data-today={isToday || undefined}
                      data-outside={d.getMonth() !== focusedDate.getMonth() || undefined}
                      className={styles.day}
                      onClick={() => commit(d)}
                    >
                      {d.getDate()}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
});
