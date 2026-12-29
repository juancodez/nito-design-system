import { forwardRef, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { SpinnerGlyph } from "../internal/SpinnerGlyph";
import styles from "./IconButton.module.css";

type Size = "xs" | "s" | "m" | "l";
type Hierarchy = "primary" | "secondary" | "tertiary";
type Variant = "neutral" | "brand" | "success" | "warning" | "danger";

type HTMLButtonExceptOverrides = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "children" | "aria-label">;

export interface IconButtonProps extends HTMLButtonExceptOverrides {
  /** REQUIRED. The accessible name. One short verb-phrase describing the action ('Open settings', not 'Settings icon'). */
  "aria-label": string;
  /** REQUIRED. The icon SVG. Consumer-supplied per ADR 005; Nito paints it with hierarchy's metallic treatment. */
  icon: ReactNode;
  /** Physical size. */
  size?: Size;
  /** How much emphasis the action carries. One primary per view. */
  hierarchy?: Hierarchy;
  /** What it means, which sets the color. Separate from hierarchy. */
  variant?: Variant;
  /** The name other libraries use.
   *  @deprecated Use `variant`. `npm run codemod` renames it. */
  color?: Variant;
  /** Spinner replaces icon; aria-busy=true; clicks blocked. */
  loading?: boolean;
  /** Fires on click + Enter + Space; not when disabled or loading. */
  onPress?: (event: MouseEvent<HTMLButtonElement>) => void;
}

/** Runs an action represented by a single icon, with no visible text label. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    "aria-label": ariaLabel,
    icon,
    size = "m",
    hierarchy = "secondary",
    color,
    variant = color ?? "neutral",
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
        {loading ? <SpinnerGlyph /> : icon}
      </span>
    </button>
  );
});
