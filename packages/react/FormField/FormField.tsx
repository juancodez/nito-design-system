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
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  optional?: boolean;
  children: ReactNode;
  id?: string;
  className?: string;
}

/**
 * Wraps any form control (Input, Select, Checkbox, Switch, etc.) with a label,
 * hint, and error. Wires aria-describedby + aria-invalid automatically.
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
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  // Inject id + aria-* into the single child control.
  const control = Children.only(children);
  const enhancedControl = isValidElement(control)
    ? cloneElement(control as ReactElement<any>, {
        id,
        "aria-describedby": describedBy,
        "aria-invalid": error ? true : (control.props as any)["aria-invalid"],
        invalid: error ? true : (control.props as any).invalid,
        required: required ?? (control.props as any).required,
      })
    : control;

  return (
    <div data-part="root" className={[styles.root, className].filter(Boolean).join(" ")}>
      <label htmlFor={id} data-part="label" className={styles.label}>
        {label}
        {required && <span className={styles.required} aria-hidden="true"> *</span>}
        {optional && <span className={styles.optional}> (optional)</span>}
      </label>
      {enhancedControl}
      {hint && !error && (
        <span id={hintId} data-part="hint" className={styles.hint}>{hint}</span>
      )}
      {error && (
        <span id={errorId} data-part="error" role="alert" className={styles.error}>{error}</span>
      )}
    </div>
  );
}
