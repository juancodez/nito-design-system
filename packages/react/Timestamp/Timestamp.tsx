import { forwardRef, useEffect, useState, type TimeHTMLAttributes } from "react";
import { cx } from "../internal/cx";
import styles from "./Timestamp.module.css";

export interface TimestampProps extends Omit<TimeHTMLAttributes<HTMLTimeElement>, "dateTime" | "children"> {
  /** Date, ISO string or milliseconds. */
  date: Date | string | number;
  /** Distance from now instead of the date. */
  relative?: boolean;
  /** Intl.DateTimeFormatOptions. Day, short month and year when left out. */
  format?: Intl.DateTimeFormatOptions;
  /** BCP-47 tag. The browser's when left out. */
  locale?: string;
}

const UNITS = [["year", 31_557_600], ["month", 2_629_800], ["week", 604_800], ["day", 86_400], ["hour", 3_600], ["minute", 60]] as const;
const fromNow = (date: Date, now: number, locale?: string) => {
  const seconds = (date.getTime() - now) / 1000;
  const [unit, size] = UNITS.find(([, s]) => Math.abs(seconds) >= s) ?? (["second", 1] as const);
  // Under a minute is "now": counting seconds would be wrong a moment later.
  return new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(unit === "second" ? 0 : Math.trunc(seconds / size), unit);
};

/** Says when something happened, in the reader's language. */
export const Timestamp = forwardRef<HTMLTimeElement, TimestampProps>(function Timestamp(
  { date, relative = false, format = { year: "numeric", month: "short", day: "numeric" }, locale, className, ...rest },
  ref,
) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (!relative) return;
    const timer = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(timer);
  }, [relative]);
  const moment = new Date(date);
  if (Number.isNaN(moment.getTime())) return null;
  return (
    // The server may be in another time zone, or a minute behind.
    <time ref={ref} suppressHydrationWarning title={new Intl.DateTimeFormat(locale, { dateStyle: "full", timeStyle: "short" }).format(moment)} {...rest} dateTime={moment.toISOString()} data-part="root" className={cx(styles.root, className)}>
      {relative ? fromNow(moment, now, locale) : new Intl.DateTimeFormat(locale, format).format(moment)}
    </time>
  );
});
