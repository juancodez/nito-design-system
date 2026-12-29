import { forwardRef, useState, type ReactNode } from "react";
import { Checkbox } from "../Checkbox/Checkbox";
import { cx } from "../internal/cx";
import styles from "./CheckboxGroup.module.css";

export interface CheckboxGroupOption {
  /** What onChange reports. */
  value: string;
  /** What people read. */
  label: ReactNode;
  /** Cannot be used, and looks it. */
  disabled?: boolean;
}
export interface CheckboxGroupProps {
  /** { value, label, disabled? }[] */
  options: CheckboxGroupOption[];
  /** Controlled string[]. */
  value?: string[];
  /** string[] */
  defaultValue?: string[];
  /** (values) => void */
  onChange?: (values: string[]) => void;
  /** Physical size. */
  size?: "s" | "m" | "l";
  /** Direction the parts flow in. */
  orientation?: "horizontal" | "vertical";
  /** Cannot be used, and looks it. @default false */
  disabled?: boolean;
  /** Failed validation. FormField sets it with its error. @default false */
  invalid?: boolean;
  /** FormField shows it; the form has to check it. @default false */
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

/** Picks any number of options under one question. */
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
