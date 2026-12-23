import { forwardRef, type TextareaHTMLAttributes } from "react";
import input from "../Input/Input.module.css";
import { cx } from "../internal/cx";
import styles from "./TextArea.module.css";

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  size?: "s" | "m" | "l";
  variant?: "neutral" | "success" | "danger";
  invalid?: boolean;
  rows?: number;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { size = "m", variant = "neutral", invalid = false, disabled = false, readOnly = false, rows = 4, className, ...rest },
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
