import { forwardRef, type TextareaHTMLAttributes } from "react";
import input from "../Input/Input.module.css";
import { cx } from "../internal/cx";
import styles from "./TextArea.module.css";

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Physical size. */
  size?: "s" | "m" | "l";
  /** What it means, which sets the color. Separate from hierarchy. */
  variant?: "neutral" | "success" | "danger";
  /** Failed validation. FormField sets it with its error. */
  invalid?: boolean;
  /** The name other libraries use.
   *  @deprecated Use `invalid`. `npm run codemod` renames it. */
  isInvalid?: boolean;
  /** Lines shown before it scrolls. */
  rows?: number;
}

/** Collects text that may run over several lines: a message, a description, notes. */
export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { size = "m", variant = "neutral", isInvalid = false, invalid = isInvalid, disabled = false, readOnly = false, rows = 4, className, ...rest },
  ref,
) {
  return (
    <div
      data-part="root"
      data-size={size}
      data-variant={invalid ? "danger" : variant}
      data-disabled={disabled || undefined}
      data-readonly={readOnly || undefined}
      className={cx(input.root, styles.root, className)}
    >
      <textarea
        ref={ref}
        rows={rows}
        disabled={disabled}
        readOnly={readOnly}
        aria-invalid={invalid || variant === "danger" || undefined}
        {...rest}
        data-part="field"
        className={cx(input.field, styles.field)}
      />
    </div>
  );
});
