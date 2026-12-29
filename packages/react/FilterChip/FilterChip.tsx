import { forwardRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx";
import styles from "./FilterChip.module.css";

export interface FilterChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "onClick"> {
  /** Controlled state. */
  pressed?: boolean;
  /** On to begin with. */
  defaultPressed?: boolean;
  /** (pressed) => void */
  onChange?: (pressed: boolean) => void;
  /** How many results the filter has. */
  count?: number;
  /** Physical size. */
  size?: "s" | "m";
  /** What the filter keeps. */
  children: ReactNode;
}

/** Turns one filter of a list on or off. */
export const FilterChip = forwardRef<HTMLButtonElement, FilterChipProps>(function FilterChip(
  { pressed, defaultPressed = false, onChange, count, size = "m", children, className, ...rest },
  ref,
) {
  const [internal, setInternal] = useState(defaultPressed);
  const on = pressed ?? internal;
  return (
    <button
      ref={ref}
      type="button"
      {...rest}
      aria-pressed={on}
      data-part="root"
      data-size={size}
      className={cx(styles.root, className)}
      onClick={() => {
        if (pressed === undefined) setInternal(!on);
        onChange?.(!on);
      }}
    >
      {on && <svg data-part="check" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg>}
      <span data-part="label">{children}</span>
      {count !== undefined && <span data-part="count" className={styles.count}>{count}</span>}
    </button>
  );
});
