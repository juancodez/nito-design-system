import { forwardRef, useId, type ChangeEvent, type ReactNode } from "react";
import styles from "./Switch.module.css";

type Size = "s" | "m" | "l";
type Variant = "neutral" | "danger";

export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (nextChecked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  required?: boolean;
  invalid?: boolean;
  size?: Size;
  variant?: Variant;
  children?: ReactNode;
  id?: string;
  name?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  className?: string;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  {
    checked,
    defaultChecked,
    onChange,
    disabled = false,
    required = false,
    invalid = false,
    size = "m",
    variant = "neutral",
    children,
    id: idProp,
    name,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    className,
  },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;

  return (
    <label
      htmlFor={id}
      data-part="root"
      data-size={size}
      data-variant={variant}
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
      className={[styles.root, className].filter(Boolean).join(" ")}
    >
      <input
        ref={ref}
        id={id}
        type="checkbox"
        role="switch"
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={disabled}
        name={name}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy && children ? `${ariaLabelledBy} ${id}-label` : ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        aria-invalid={invalid || undefined}
        required={required}
        data-part="input"
        className={styles.input}
        onChange={(e) => onChange?.(e.target.checked, e)}
      />
      <span data-part="track" className={styles.track} aria-hidden="true">
        <span data-part="thumb" className={styles.thumb} />
      </span>
      {children && (
        <span id={`${id}-label`} data-part="label" className={styles.label}>
          {children}
        </span>
      )}
    </label>
  );
});
