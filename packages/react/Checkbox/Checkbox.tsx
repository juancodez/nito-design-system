import {
  forwardRef,
  useEffect,
  useRef,
  useImperativeHandle,
  useId,
  type ChangeEvent,
  type ReactNode,
} from "react";
import styles from "./Checkbox.module.css";

type Size = "s" | "m" | "l";
type Variant = "neutral" | "danger";

export interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  mixed?: boolean;
  onChange?: (nextChecked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  required?: boolean;
  invalid?: boolean;
  name?: string;
  value?: string;
  size?: Size;
  variant?: Variant;
  children?: ReactNode;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  className?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  {
    checked,
    defaultChecked,
    mixed = false,
    onChange,
    disabled = false,
    required = false,
    invalid = false,
    name,
    value,
    size = "m",
    variant = "neutral",
    children,
    id: idProp,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    className,
  },
  ref,
) {
  const internalRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => internalRef.current!, []);

  const autoId = useId();
  const id = idProp ?? autoId;
  const effectiveVariant: Variant = invalid ? "danger" : variant;

  // Mixed/indeterminate must be set via property; HTML has no attribute for it.
  // Runs every render because the browser clears it on each click.
  useEffect(() => {
    if (internalRef.current) internalRef.current.indeterminate = mixed;
  });

  return (
    <label
      htmlFor={id}
      data-part="root"
      data-size={size}
      data-variant={effectiveVariant}
      data-disabled={disabled || undefined}
      className={[styles.root, className].filter(Boolean).join(" ")}
    >
      <input
        ref={internalRef}
        id={id}
        type="checkbox"
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={disabled}
        required={required}
        name={name}
        value={value}
        aria-invalid={invalid || variant === "danger" || undefined}
        aria-required={required || undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy && children ? `${ariaLabelledBy} ${id}-label` : ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        data-part="input"
        className={styles.input}
        onChange={(e) => onChange?.(e.target.checked, e)}
      />
      <span data-part="box" className={styles.box} aria-hidden="true">
        {/* Both marks always render; CSS shows one from the input's own :checked / :indeterminate
            state, so uncontrolled use and form reset stay correct. */}
        <svg data-part="mixed-bar" className={styles.mixedBar} viewBox="0 0 16 16" width="60%" height="60%">
          <rect x="3" y="7" width="10" height="2" rx="1" fill="currentColor" />
        </svg>
        <svg data-part="tick" className={styles.tick} viewBox="0 0 16 16" width="70%" height="70%">
          <path
            d="M3.5 8.5 L7 12 L13 5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {children && (
        <span id={`${id}-label`} data-part="label" className={styles.label}>
          {children}
        </span>
      )}
    </label>
  );
});
