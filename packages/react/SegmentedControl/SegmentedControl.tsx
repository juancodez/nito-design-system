import { forwardRef, useId, useState, type ReactNode } from "react";
import { cx } from "../internal/cx";
import shared from "../internal/shared.module.css";
import styles from "./SegmentedControl.module.css";

export interface SegmentedControlOption {
  /** What onChange reports. */
  value: string;
  /** What people read. */
  label: ReactNode;
  /** Decorative. */
  icon?: ReactNode;
}
export interface SegmentedControlProps {
  /** { value, label, icon? }[] */
  options: SegmentedControlOption[];
  /** Controlled value of the chosen option. */
  value?: string;
  /** The first option when left out: one is always chosen. */
  defaultValue?: string;
  /** (value) => void */
  onChange?: (value: string) => void;
  /** Physical size. */
  size?: "s" | "m";
  /** Segments share the width equally. */
  fullWidth?: boolean;
  /** Cannot be used, and looks it. */
  disabled?: boolean;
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

/** Picks one of a few options that are all in view. */
export const SegmentedControl = forwardRef<HTMLDivElement, SegmentedControlProps>(function SegmentedControl(
  { options, value, defaultValue, onChange, size = "m", fullWidth = false, disabled = false, id, name, className, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-describedby": ariaDescribedBy },
  ref,
) {
  const autoName = useId();
  const [internal, setInternal] = useState(defaultValue ?? options[0]?.value);
  const current = value ?? internal;
  return (
    <div ref={ref} id={id} role="radiogroup" aria-label={ariaLabel} aria-labelledby={ariaLabelledBy} aria-describedby={ariaDescribedBy} data-part="root" data-size={size} data-disabled={disabled || undefined} data-full-width={fullWidth || undefined} className={cx(shared.surface, styles.root, className)}>
      {options.map((o) => (
        <label key={o.value} data-part="option" className={styles.option}>
          <input
            type="radio"
            className={shared.hidden}
            name={name ?? autoName}
            value={o.value}
            checked={o.value === current}
            disabled={disabled}
            onChange={() => {
              if (value === undefined) setInternal(o.value);
              onChange?.(o.value);
            }}
          />
          {o.icon && <span data-part="icon" className={styles.icon} aria-hidden="true">{o.icon}</span>}
          {o.label}
        </label>
      ))}
    </div>
  );
});
