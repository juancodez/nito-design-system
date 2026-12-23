import { forwardRef, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from "react";
import styles from "./Button.module.css";

type Size = "s" | "m" | "l";
type Hierarchy = "primary" | "secondary" | "tertiary";
type Variant = "neutral" | "brand" | "success" | "warning" | "danger";

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "children"> {
  size?: Size;
  hierarchy?: Hierarchy;
  variant?: Variant;
  loading?: boolean;
  fullWidth?: boolean;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  children: ReactNode;
  onPress?: (event: MouseEvent<HTMLButtonElement>) => void;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    size = "m",
    hierarchy = "primary",
    variant = "neutral",
    loading = false,
    disabled = false,
    fullWidth = false,
    iconStart,
    iconEnd,
    children,
    type = "button",
    onPress,
    className,
    ...rest
  },
  ref,
) {
  const blocked = disabled || loading;

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      aria-disabled={blocked || undefined}
      aria-busy={loading || undefined}
      data-part="root"
      data-size={size}
      data-hierarchy={hierarchy}
      data-variant={variant}
      data-full-width={fullWidth || undefined}
      className={[styles.root, className].filter(Boolean).join(" ")}
      onClick={(event) => {
        // Loading keeps the button focusable, so a native submit has to be cancelled here.
        if (blocked) return event.preventDefault();
        onPress?.(event);
      }}
      {...rest}
    >
      {(iconStart || loading) && (
        <span data-part="icon-start" className={styles.iconStart} aria-hidden="true">
          {loading ? <Spinner /> : iconStart}
        </span>
      )}
      <span data-part="label" className={styles.label}>
        {children}
      </span>
      {iconEnd && (
        <span data-part="icon-end" className={styles.iconEnd} aria-hidden="true">
          {iconEnd}
        </span>
      )}
    </button>
  );
});

function Spinner() {
  return (
    <svg
      className={styles.spinner}
      viewBox="0 0 16 16"
      width="1em"
      height="1em"
    >
      <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="28 10" />
    </svg>
  );
}
