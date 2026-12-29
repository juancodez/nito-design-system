import { forwardRef, useState } from "react";
import { DateField } from "../internal/DateField";

type Size = "s" | "m" | "l";
type Variant = "neutral" | "danger";

export interface DatePickerProps {
  /** Controlled Date | null. */
  value?: Date | null;
  /** Value to begin with, when the component keeps its own state. */
  defaultValue?: Date | null;
  /** (date) => void */
  onChange?: (date: Date | null) => void;
  /** Date floor. */
  minDate?: Date;
  /** Date ceiling. */
  maxDate?: Date;
  /** Shown while empty. Never the only label. */
  placeholder?: string;
  /** Cannot be used, and looks it. @default false */
  disabled?: boolean;
  /** Failed validation. FormField sets it with its error. */
  invalid?: boolean;
  /** Has to be filled in. FormField sets it. @default false */
  required?: boolean;
  /** Physical size. @default "m" */
  size?: Size;
  /** What it means, which sets the color. Separate from hierarchy. */
  variant?: Variant;
  /** Intl.DateTimeFormatOptions for the trigger label. */
  format?: Intl.DateTimeFormatOptions;
  /** BCP-47 locale tag; defaults to browser locale. */
  locale?: string;
  /** 0 = Sunday … 6 = Saturday. @default 1 */
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  /** DOM id. Generated when left out. */
  id?: string;
  /** Accessible name, when no visible text names it. */
  "aria-label"?: string;
  /** Id of the element that names it. FormField sets it. */
  "aria-labelledby"?: string;
  /** Id of its help or error text. FormField sets it. */
  "aria-describedby"?: string;
  /** Extra class on the root, for placing it. The look is locked. */
  className?: string;
}

/** Pick a single calendar date. */
export const DatePicker = forwardRef<HTMLButtonElement, DatePickerProps>(function DatePicker(
  { value, defaultValue, onChange, placeholder = "Select date", invalid = false, variant = "neutral", format = { year: "numeric", month: "short", day: "numeric" }, locale, ...rest },
  ref,
) {
  const [internal, setInternal] = useState<Date | null | undefined>(defaultValue);
  const current = value !== undefined ? value : internal;
  return (
    <DateField
      ref={ref}
      {...rest}
      locale={locale}
      invalid={invalid || variant === "danger"}
      placeholder={placeholder}
      panelLabel="Choose date"
      display={current ? new Intl.DateTimeFormat(locale, format).format(current) : undefined}
      openOn={current ?? undefined}
      selected={current ? [current] : []}
      onPick={(day) => {
        if (value === undefined) setInternal(day);
        onChange?.(day);
        return true;
      }}
    />
  );
});
