import { forwardRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx";
import styles from "./ToggleButton.module.css";

export interface ToggleButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "onClick"> {
  /** Controlled state. */
  pressed?: boolean;
  /** State to begin with. */
  defaultPressed?: boolean;
  /** (pressed) => void */
  onChange?: (pressed: boolean) => void;
  /** Physical size. */
  size?: "s" | "m" | "l";
  /** Decorative. Without children, name the button with aria-label. */
  icon?: ReactNode;
  /** The label. */
  children?: ReactNode;
}

/** Switches a tool or a view option on and off. */
export const ToggleButton = forwardRef<HTMLButtonElement, ToggleButtonProps>(function ToggleButton(
  { pressed, defaultPressed = false, onChange, size = "m", icon, children, className, ...rest },
  ref,
) {
  const [internal, setInternal] = useState(defaultPressed);
  const on = pressed ?? internal;
  return (
    <button
      ref={ref}
      type="button"
      {...rest}
      aria-pressed={on}
      data-part="root"
      data-size={size}
      data-icon-only={children == null || undefined}
      className={cx(styles.root, className)}
      onClick={() => {
        if (pressed === undefined) setInternal(!on);
        onChange?.(!on);
      }}
    >
      {icon && <span data-part="icon" className={styles.icon} aria-hidden="true">{icon}</span>}
      {children != null && <span data-part="label">{children}</span>}
    </button>
  );
});
