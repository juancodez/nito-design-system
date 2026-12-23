import { forwardRef, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from "react";
import styles from "./IconButton.module.css";

type Size = "xs" | "s" | "m" | "l";
type Hierarchy = "primary" | "secondary" | "tertiary";
type Variant = "neutral" | "brand" | "success" | "warning" | "danger";

type HTMLButtonExceptOverrides = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "children" | "aria-label">;

export interface IconButtonProps extends HTMLButtonExceptOverrides {
  "aria-label": string;
  icon: ReactNode;
  size?: Size;
  hierarchy?: Hierarchy;
  variant?: Variant;
  loading?: boolean;
  onPress?: (event: MouseEvent<HTMLButtonElement>) => void;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    "aria-label": ariaLabel,
    icon,
    size = "m",
    hierarchy = "secondary",
    variant = "neutral",
    loading = false,
    disabled = false,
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
      aria-label={ariaLabel}
      disabled={disabled}
      aria-disabled={blocked || undefined}
      aria-busy={loading || undefined}
      data-part="root"
      data-size={size}
      data-hierarchy={hierarchy}
      data-variant={variant}
      className={[styles.root, className].filter(Boolean).join(" ")}
      onClick={(event) => {
        // Loading keeps the button focusable, so a native submit has to be cancelled here.
        if (blocked) return event.preventDefault();
        onPress?.(event);
      }}
      {...rest}
    >
      <span data-part="icon" className={styles.icon} aria-hidden="true">
        {loading ? <Spinner /> : icon}
      </span>
    </button>
  );
});

function Spinner() {
  return (
    <svg className={styles.spinner} viewBox="0 0 16 16" width="1em" height="1em">
      <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="28 10" />
    </svg>
  );
}
