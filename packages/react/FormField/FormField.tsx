import {
  Children,
  cloneElement,
  isValidElement,
  useId,
  type ReactElement,
  type ReactNode,
} from "react";
import styles from "./FormField.module.css";

export interface FormFieldProps {
  /** Name of the field. */
  label: ReactNode;
  /** Help that is always visible. */
  hint?: ReactNode;
  /** What is wrong and how to fix it. Marks the field invalid. */
  error?: ReactNode;
  /** Has to be filled in. FormField sets it. @default false */
  required?: boolean;
  /** Says that the field may stay empty. @default false */
  optional?: boolean;
  /** Exactly one child — the form control. */
  children: ReactNode;
  /** DOM id. Generated when left out. */
  id?: string;
  /** Extra class on the root, for placing it. The look is locked. */
  className?: string;
}

/**
 * Wraps any form control (Input, Select, Checkbox, Switch, etc.) with a label,
 * hint, and error. Wires the accessible name, aria-describedby, invalid and required.
 */
export function FormField({
  label,
  hint,
  error,
  required,
  optional,
  children,
  id: idProp,
  className,
}: FormFieldProps) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const labelId = `${id}-field-label`;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  // Inject id + aria-* into the single child control.
  const control = Children.only(children);
  const enhancedControl = isValidElement(control)
    ? cloneElement(control as ReactElement<any>, {
        id,
        // Named by reference, not only <label for>: a radiogroup is a <div>, which `for` cannot name.
        "aria-labelledby": (control.props as any)["aria-labelledby"] ?? labelId,
        "aria-describedby":
          [(control.props as any)["aria-describedby"], describedBy].filter(Boolean).join(" ") || undefined,
        ...(error && (typeof control.type === "string" ? { "aria-invalid": true } : { invalid: true })),
        required: required ?? (control.props as any).required,
      })
    : control;

  return (
    <div data-part="root" className={[styles.root, className].filter(Boolean).join(" ")}>
      <label id={labelId} htmlFor={id} data-part="label" className={styles.label}>
        {label}
        {required && <span className={styles.required} aria-hidden="true"> *</span>}
        {optional && <span className={styles.optional}> (optional)</span>}
      </label>
      {enhancedControl}
      {hint && (
        <span id={hintId} data-part="hint" className={styles.hint}>{hint}</span>
      )}
      {error && (
        <span id={errorId} data-part="error" role="alert" className={styles.error}>{error}</span>
      )}
    </div>
  );
}
