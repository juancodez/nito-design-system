import { forwardRef, useId, type ChangeEvent, type ReactNode } from "react";
import styles from "./Switch.module.css";

type Size = "s" | "m" | "l";
type Variant = "neutral" | "danger";

export interface SwitchProps {
  /** Controlled. */
  checked?: boolean;
  /** Uncontrolled initial. @default false */
  defaultChecked?: boolean;
  /** Fires with (nextChecked, event). */
  onChange?: (nextChecked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
  /** Cannot be used, and looks it. */
  disabled?: boolean;
  /** Has to be filled in. FormField sets it. */
  required?: boolean;
  /** aria-invalid; danger rim in either position. */
  invalid?: boolean;
  /** Physical size. */
  size?: Size;
  /** What it means, which sets the color. Separate from hierarchy. */
  variant?: Variant;
  /** Label; clicking toggles. */
  children?: ReactNode;
  /** Id of the input, for an outside label. */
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

/** An on/off setting that takes effect immediately — notifications, dark mode, airplane mode. */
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
