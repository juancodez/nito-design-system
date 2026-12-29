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
  /** Physical size. */
  size?: Size;
  /** What it means, which sets the color. Separate from hierarchy. */
  variant?: Variant;
  /** Marks input as failing validation. Sets aria-invalid=true + applies variant=danger visual regardless of variant prop. */
  invalid?: boolean;
  /** The name other libraries use.
   *  @deprecated Use `invalid`. `npm run codemod` renames it. */
  isInvalid?: boolean;
  /** Icon at start of input (inside the plate). For search magnifiers, avatar marks, format hints. */
  iconStart?: ReactNode;
  /** Icon at end of input. For units and validation status. Decorative; buttons go in action. */
  iconEnd?: ReactNode;
  /** A button that works on this field, after iconEnd. PasswordInput and SearchField use it. */
  action?: ReactNode;
  /** Fires on every keystroke. Receives native change event. */
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  /** Native focus handler. */
  onFocus?: (event: FocusEvent<HTMLInputElement>) => void;
  /** Native blur handler. */
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
}

/** A single-line text entry control. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    size = "m",
    variant = "neutral",
    isInvalid = false,
    invalid = isInvalid,
    disabled = false,
    readOnly = false,
    required = false,
    iconStart,
    iconEnd,
    action,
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
      {action}
    </div>
  );
});
