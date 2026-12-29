import { forwardRef, useMemo } from "react";
import { Combobox } from "../Combobox/Combobox";

export interface TimePickerProps {
  /** Controlled 'HH:MM', 24 hours. */
  value?: string;
  /** 'HH:MM' to begin with. */
  defaultValue?: string;
  /** (time) => void. '' when cleared. */
  onChange?: (time: string) => void;
  /** First time offered. */
  min?: string;
  /** Last time offered. */
  max?: string;
  /** Minutes between two times. */
  step?: number;
  /** BCP-47 tag. The browser's when left out. */
  locale?: string;
  /** Shown while nothing is chosen. */
  placeholder?: string;
  /** Shown when nothing matches. */
  emptyLabel?: string;
  /** Physical size. @default "m" */
  size?: "s" | "m" | "l";
  /** Cannot be used or submitted. @default false */
  disabled?: boolean;
  /** Failed validation. FormField sets it with its error. @default false */
  invalid?: boolean;
  /** Must be filled in. FormField sets it. @default false */
  required?: boolean;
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

const minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));
const two = (n: number) => String(n).padStart(2, "0");

/** Pick a time of day. */
export const TimePicker = forwardRef<HTMLInputElement, TimePickerProps>(function TimePicker(
  { onChange, min = "00:00", max = "23:59", step = 30, locale, placeholder = "Select time", emptyLabel = "No such time", ...rest },
  ref,
) {
  const options = useMemo(() => {
    // A fixed winter day in UTC: no hour is skipped or repeated by a clock change.
    const text = new Intl.DateTimeFormat(locale, { timeStyle: "short", timeZone: "UTC" });
    const all = [];
    for (let m = minutes(min); m <= minutes(max); m += Math.max(1, step))
      all.push({ value: `${two(Math.floor(m / 60))}:${two(m % 60)}`, label: text.format(new Date(Date.UTC(2026, 0, 1, 0, m))) });
    return all;
  }, [min, max, step, locale]);
  return <Combobox {...rest} ref={ref} options={options} placeholder={placeholder} emptyLabel={emptyLabel} onChange={(time) => onChange?.(time)} />;
});
