import { forwardRef, useState } from "react";
import { DateField, dayKey } from "../internal/DateField";

export interface DateRange {
  start: Date;
  end: Date;
}
export interface DateRangePickerProps {
  /** Controlled { start, end } | null. */
  value?: DateRange | null;
  /** { start, end } to begin with. */
  defaultValue?: DateRange | null;
  /** (range) => void. Called once both ends are chosen. */
  onChange?: (range: DateRange) => void;
  /** First day that can be chosen. */
  minDate?: Date;
  /** Last day that can be chosen. */
  maxDate?: Date;
  /** Shown while nothing is chosen. */
  placeholder?: string;
  /** Cannot be used or submitted. */
  disabled?: boolean;
  /** Failed validation. FormField sets it with its error. */
  invalid?: boolean;
  /** Must be filled in. FormField sets it. */
  required?: boolean;
  /** Physical size. */
  size?: "s" | "m" | "l";
  /** Intl.DateTimeFormatOptions for the field. */
  format?: Intl.DateTimeFormatOptions;
  /** BCP-47 tag. The browser's when left out. */
  locale?: string;
  /** 0 = Sunday to 6 = Saturday. */
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  className?: string;
}

const inOrder = (a: Date, b: Date): DateRange => (dayKey(a) <= dayKey(b) ? { start: a, end: b } : { start: b, end: a });

/** Pick a first and a last day. */
export const DateRangePicker = forwardRef<HTMLButtonElement, DateRangePickerProps>(function DateRangePicker(
  { value, defaultValue = null, onChange, placeholder = "Select dates", format = { year: "numeric", month: "short", day: "numeric" }, locale, ...rest },
  ref,
) {
  const [internal, setInternal] = useState<DateRange | null>(defaultValue);
  /** The end that was pressed first, until the other one is. */
  const [first, setFirst] = useState<Date | null>(null);
  const current = value !== undefined ? value : internal;
  return (
    <DateField
      ref={ref}
      {...rest}
      locale={locale}
      placeholder={placeholder}
      panelLabel="Choose dates"
      hint={first ? "Now the other end" : "Choose the first or last day"}
      display={current ? new Intl.DateTimeFormat(locale, format).formatRange(current.start, current.end) : undefined}
      openOn={current?.start}
      selected={first ? [first] : current ? [current.start, current.end] : []}
      between={(day, focused) => {
        const range = first ? inOrder(first, focused) : current;
        return !!range && dayKey(day) >= dayKey(range.start) && dayKey(day) <= dayKey(range.end);
      }}
      onOpen={() => setFirst(null)}
      onPick={(day) => {
        if (!first) {
          setFirst(day);
          return false;
        }
        const range = inOrder(first, day);
        setFirst(null);
        if (value === undefined) setInternal(range);
        onChange?.(range);
        return true;
      }}
    />
  );
});
