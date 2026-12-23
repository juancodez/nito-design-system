import { forwardRef, useState, type ReactNode } from "react";
import { Checkbox } from "../Checkbox/Checkbox";
import { cx } from "../internal/cx";
import styles from "./CheckboxGroup.module.css";

export interface CheckboxGroupOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}
export interface CheckboxGroupProps {
  options: CheckboxGroupOption[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (values: string[]) => void;
  size?: "s" | "m" | "l";
  orientation?: "horizontal" | "vertical";
  disabled?: boolean;
  invalid?: boolean;
  /** FormField shows it; the form has to check it. */
  required?: boolean;
  id?: string;
  name?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  className?: string;
}

export const CheckboxGroup = forwardRef<HTMLDivElement, CheckboxGroupProps>(function CheckboxGroup(
  { options, value, defaultValue = [], onChange, size = "m", orientation = "vertical", disabled, invalid, id, name, className, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-describedby": ariaDescribedBy },
  ref,
) {
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  const toggle = (option: string, on: boolean) => {
    // In the order of the options, whatever the order of the clicks.
    const next = options.map((o) => o.value).filter((v) => (v === option ? on : current.includes(v)));
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };
  return (
    <div ref={ref} id={id} role="group" aria-label={ariaLabel} aria-labelledby={ariaLabelledBy} aria-describedby={ariaDescribedBy} data-part="root" data-orientation={orientation} className={cx(styles.root, className)}>
      {options.map((o) => (
        <Checkbox key={o.value} name={name} value={o.value} size={size} checked={current.includes(o.value)} disabled={disabled || o.disabled} invalid={invalid} onChange={(on) => toggle(o.value, on)}>
          {o.label}
        </Checkbox>
      ))}
    </div>
  );
});
