import { forwardRef, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { SpinnerGlyph } from "../internal/SpinnerGlyph";
import styles from "./Button.module.css";

type Size = "s" | "m" | "l";
type Hierarchy = "primary" | "secondary" | "tertiary";
type Variant = "neutral" | "brand" | "success" | "warning" | "danger";

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "children"> {
  /** Physical size. */
  size?: Size;
  /** How much emphasis the action carries. One primary per view. */
  hierarchy?: Hierarchy;
  /** What it means, which sets the color. Separate from hierarchy. */
  variant?: Variant;
  /** The name other libraries use.
   *  @deprecated Use `variant`. `npm run codemod` renames it. */
  color?: Variant;
  /** Action in progress. Spinner replaces iconStart at the same iconSize; aria-busy=true; button stays focusable but blocks activation, including native form submit. */
  loading?: boolean;
  /** Stretches to container width. Never used as the sole emphasis signal — see visual-hierarchy.md DR7. */
  fullWidth?: boolean;
  /** Consumer-supplied SVG. Nito's Icon wrapper paints with hierarchy's metallic treatment. Replaced by Spinner when loading=true. */
  iconStart?: ReactNode;
  /** Trailing icon — for disclosure carets, external-link marks. Decorative; label carries the meaning. */
  iconEnd?: ReactNode;
  /** Label text. Weight clamped to >=500 over glass — Outfit 400 disappears behind backdrop blur (typography.md DR8). */
  children: ReactNode;
  /** Fires on click + Enter + Space + touch-release. Not called when disabled or loading. */
  onPress?: (event: MouseEvent<HTMLButtonElement>) => void;
}

/** Runs an action when chosen. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    size = "m",
    hierarchy = "primary",
    color,
    variant = color ?? "neutral",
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
          {loading ? <SpinnerGlyph /> : iconStart}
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
