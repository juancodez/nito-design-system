import { forwardRef, useState, type ChangeEvent, type InputHTMLAttributes } from "react";
import { Input } from "../Input/Input";
import shared from "../internal/shared.module.css";

export interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "onChange"> {
  /** Physical size. @default "m" */
  size?: "s" | "m" | "l";
  /** Failed validation. FormField sets it with its error. @default false */
  invalid?: boolean;
  /** Native change event, as in Input. */
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  /** Accessible name of the show button. */
  toggleLabel?: string;
}

/** Takes a password, and lets people check what they typed. */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(function PasswordInput(
  { toggleLabel = "Show password", disabled, autoComplete = "current-password", ...rest },
  ref,
) {
  const [shown, setShown] = useState(false);
  return (
    <Input
      autoCapitalize="none"
      spellCheck={false}
      {...rest}
      ref={ref}
      type={shown ? "text" : "password"}
      autoComplete={autoComplete}
      disabled={disabled}
      action={
        <button type="button" data-part="action" className={shared.fieldAction} aria-label={toggleLabel} aria-pressed={shown} disabled={disabled} onClick={() => setShown(!shown)}>
          <svg aria-hidden="true" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8Z" /><circle cx="8" cy="8" r="2" />
            {shown && <path d="m2.5 2.5 11 11" />}
          </svg>
        </button>
      }
    />
  );
});
