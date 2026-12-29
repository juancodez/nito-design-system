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
  /** Controlled. true/false. For mixed, use 'mixed' prop (separate because 'mixed' would widen checked's type unnecessarily in TS). */
  checked?: boolean;
  /** Uncontrolled initial value. @default false */
  defaultChecked?: boolean;
  /** Shows the horizontal bar (indeterminate). Visually only — not a user-reachable click state. When mixed=true AND user activates, resolves to checked=true. */
  mixed?: boolean;
  /** Fires with (nextChecked, event) when user toggles. Not fired when disabled. */
  onChange?: (nextChecked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
  /** Cannot be used, and looks it. */
  disabled?: boolean;
  /** Maps to aria-required + native HTML required. In a form, submission blocked if unchecked. */
  required?: boolean;
  /** aria-invalid=true + visual danger treatment regardless of variant. */
  invalid?: boolean;
  /** The name other libraries use.
   *  @deprecated Use `invalid`. `npm run codemod` renames it. */
  isInvalid?: boolean;
  /** Name it is submitted under in a form. */
  name?: string;
  /** Submitted when it is checked. */
  value?: string;
  /** Physical size. */
  size?: Size;
  /** What it means, which sets the color. Separate from hierarchy. */
  variant?: Variant;
  /** Label content. Appears to the right of the box. Clicking it toggles (via native label wrapping). */
  children?: ReactNode;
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

/** A single on/off choice, with the option of a third 'mixed' state for parent checkboxes that aggregate children in different states. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  {
    checked,
    defaultChecked,
    mixed = false,
    onChange,
    disabled = false,
    required = false,
    isInvalid = false,
    invalid = isInvalid,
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
        <svg aria-hidden="true" data-part="mixed-bar" className={styles.mixedBar} viewBox="0 0 16 16" width="60%" height="60%">
          <rect x="3" y="7" width="10" height="2" rx="1" fill="currentColor" />
        </svg>
        <svg aria-hidden="true" data-part="tick" className={styles.tick} viewBox="0 0 16 16" width="70%" height="70%">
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
