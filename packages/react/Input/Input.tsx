import {
  forwardRef,
  useId,
  type ChangeEvent,
  type FocusEvent,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import styles from "./Input.module.css";

type Size = "s" | "m" | "l";
type Variant = "neutral" | "danger" | "success";

type NativeInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size" | "onChange" | "onFocus" | "onBlur"
>;

export interface InputProps extends NativeInputProps {
  size?: Size;
  variant?: Variant;
  invalid?: boolean;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  onFocus?: (event: FocusEvent<HTMLInputElement>) => void;
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    size = "m",
    variant = "neutral",
    invalid = false,
    disabled = false,
    readOnly = false,
    required = false,
    iconStart,
    iconEnd,
    type = "text",
    className,
    id: idProp,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const effectiveVariant: Variant = invalid ? "danger" : variant;
  const effectiveInvalid = invalid || variant === "danger";

  return (
    <div
      data-part="root"
      data-size={size}
      data-variant={effectiveVariant}
      data-disabled={disabled || undefined}
      data-readonly={readOnly || undefined}
      className={[styles.root, className].filter(Boolean).join(" ")}
      onClick={(e) => {
        // Clicking the chrome / plate focuses the input.
        if (e.target === e.currentTarget) {
          (e.currentTarget.querySelector("input") as HTMLInputElement | null)?.focus();
        }
      }}
    >
      {iconStart && (
        <span data-part="icon-start" className={styles.iconStart} aria-hidden="true">
          {iconStart}
        </span>
      )}
      <input
        ref={ref}
        id={id}
        type={type}
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        aria-invalid={effectiveInvalid || undefined}
        aria-required={required || undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        data-part="field"
        className={styles.field}
        {...rest}
      />
      {iconEnd && (
        <span data-part="icon-end" className={styles.iconEnd} aria-hidden="true">
          {iconEnd}
        </span>
      )}
    </div>
  );
});
