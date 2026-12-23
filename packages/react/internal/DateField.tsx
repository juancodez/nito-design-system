import { forwardRef, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import styles from "../DatePicker/DatePicker.module.css";
import { mergeRefs } from "./trigger";
import { useAnchoredPanel } from "./useAnchoredPanel";

/** What DatePicker and DateRangePicker share: the field, the calendar and its keys. */
export interface DateFieldProps {
  /** Text in the field; the placeholder shows when left out. */
  display?: string;
  placeholder: string;
  panelLabel: string;
  /** Said and shown above the days. */
  hint?: string;
  /** The gold days. */
  selected: Date[];
  /** The day the calendar opens on; today when left out. */
  openOn?: Date;
  /** Tinted days. Gets the focused day too, so a range can follow the keyboard. */
  between?: (day: Date, focused: Date) => boolean;
  onOpen?: () => void;
  /** Return true to close the calendar. */
  onPick: (day: Date) => boolean;
  minDate?: Date;
  maxDate?: Date;
  disabled?: boolean;
  invalid?: boolean;
  required?: boolean;
  size?: "s" | "m" | "l";
  locale?: string;
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  className?: string;
}

const CalendarIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2.5" y="3.5" width="11" height="10" rx="1.5" />
    <path d="M2.5 6.5h11M5.5 2v3M10.5 2v3" />
  </svg>
);
const ChevronLeft = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="10 4 6 8 10 12" /></svg>
);
const ChevronRight = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 4 10 8 6 12" /></svg>
);

const startOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1);
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
/** Same day n months away, clamped to that month's length (Jan 31 + 1 → Feb 28). */
const addMonths = (d: Date, n: number) => {
  const lastDay = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), lastDay));
};
/** Comparable calendar day; ignores time so minDate/maxDate are inclusive. */
export const dayKey = (d: Date) => d.getFullYear() * 10000 + d.getMonth() * 100 + d.getDate();

/** 6 weeks × 7 days covering the month. */
function buildMonthGrid(viewDate: Date, weekStartsOn: number): Date[][] {
  const first = startOfMonth(viewDate);
  const start = addDays(first, -((first.getDay() - weekStartsOn + 7) % 7));
  return Array.from({ length: 6 }, (_, week) => Array.from({ length: 7 }, (_, day) => addDays(start, week * 7 + day)));
}

export const DateField = forwardRef<HTMLButtonElement, DateFieldProps>(function DateField(
  { display, placeholder, panelLabel, hint, selected, openOn, between, onOpen, onPick, minDate, maxDate, disabled = false, invalid = false, required = false, size = "m", locale, weekStartsOn = 1, id: idProp, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-describedby": ariaDescribedBy, className },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const panelId = `${id}-panel`;
  const monthId = `${id}-month`;

  const [open, setOpen] = useState(false);
  // The focused day drives the visible month, so the two cannot disagree.
  const [focusedDate, setFocusedDate] = useState<Date>(() => openOn ?? new Date());
  // Set when the keyboard (or opening) moved the day, so DOM focus follows; month buttons keep theirs.
  const moveDomFocus = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const placement = useAnchoredPanel(rootRef, panelRef, open, () => setOpen(false));

  useEffect(() => {
    if (!open || !moveDomFocus.current) return;
    moveDomFocus.current = false;
    panelRef.current?.querySelector<HTMLElement>("[data-focused]")?.focus();
  }, [open, focusedDate]);

  const openPanel = () => {
    moveDomFocus.current = true;
    setFocusedDate(openOn ?? new Date());
    onOpen?.();
    setOpen(true);
  };
  const closeToTrigger = () => {
    triggerRef.current?.focus();
    setOpen(false);
  };

  const isDisabled = (d: Date) =>
    (minDate !== undefined && dayKey(d) < dayKey(minDate)) || (maxDate !== undefined && dayKey(d) > dayKey(maxDate));

  const commit = (d: Date) => {
    if (isDisabled(d)) return;
    if (onPick(d)) return closeToTrigger();
    moveDomFocus.current = true; // the day may have been in another month
    setFocusedDate(d);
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
      data-variant={invalid ? "danger" : "neutral"}
      data-open={open || undefined}
      data-placement={open ? placement : undefined}
      className={[styles.root, className].filter(Boolean).join(" ")}
    >
      <button
        ref={mergeRefs(ref, triggerRef)}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-required={required || undefined}
        aria-invalid={invalid || undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        disabled={disabled}
        data-part="trigger"
        data-placeholder={!display || undefined}
        className={styles.trigger}
        onClick={() => (open ? setOpen(false) : openPanel())}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && !open) {
            e.preventDefault();
            openPanel();
          }
        }}
      >
        <span data-part="value" className={styles.value}>{display ?? placeholder}</span>
        <span className={styles.icon} aria-hidden="true"><CalendarIcon /></span>
      </button>

      {open && (
        <div
          ref={panelRef}
          id={panelId}
          data-part="panel"
          role="dialog"
          aria-label={panelLabel}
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
          {hint && <p data-part="hint" aria-live="polite" className={styles.hint}>{hint}</p>}
          <div role="grid" data-part="grid" aria-multiselectable={between ? true : undefined} aria-labelledby={monthId} className={styles.grid} onKeyDown={handleGridKey}>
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
                  const end = selected.some((s) => dayKey(s) === dayKey(d));
                  const inside = !end && !!between?.(d, focusedDate);
                  const focused = dayKey(d) === dayKey(focusedDate);
                  const isToday = dayKey(d) === today;
                  return (
                    <button
                      key={dayKey(d)}
                      type="button"
                      role="gridcell"
                      tabIndex={focused ? 0 : -1}
                      aria-label={dayLabel.format(d)}
                      aria-selected={end || inside}
                      aria-current={isToday ? "date" : undefined}
                      // Not `disabled`: arrow keys pass over out-of-range days and must be able to land on them.
                      aria-disabled={isDisabled(d) || undefined}
                      data-part="day"
                      data-selected={end || undefined}
                      data-between={inside || undefined}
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
