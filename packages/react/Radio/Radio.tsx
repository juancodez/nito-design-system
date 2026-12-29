import { forwardRef, useId, type ReactNode } from "react";
import { useRadioGroup } from "../RadioGroup/RadioGroup";
import styles from "./Radio.module.css";

export interface RadioProps {
  /** The value this radio contributes to the group. Required. */
  value: string;
  /** Visible label. */
  children?: ReactNode;
  /** Cannot be used, and looks it. */
  disabled?: boolean;
  /** DOM id. Auto-generated if omitted. */
  id?: string;
  /** Accessible name, when no visible text names it. */
  "aria-label"?: string;
  /** Id of its help or error text. FormField sets it. */
  "aria-describedby"?: string;
  /** Extra class on the root, for placing it. The look is locked. */
  className?: string;
}

/** One of a set of mutually exclusive options. */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { value, children, disabled: ownDisabled = false, id: idProp, "aria-label": ariaLabel, "aria-describedby": ariaDescribedBy, className },
  ref,
) {
  const { name, value: groupValue, onChange, size, groupDisabled, groupRequired, groupInvalid } = useRadioGroup();
  const autoId = useId();
  const id = idProp ?? autoId;
  const checked = groupValue === value;
  const disabled = ownDisabled || groupDisabled;

  return (
    <label
      htmlFor={id}
      data-part="root"
      data-size={size}
      data-variant={groupInvalid ? "danger" : "neutral"}
      data-checked={checked || undefined}
      data-disabled={disabled || undefined}
      className={[styles.root, className].filter(Boolean).join(" ")}
    >
      <input
        ref={ref}
        id={id}
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        required={groupRequired}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        data-part="input"
        className={styles.input}
        onChange={(e) => onChange(value, e)}
      />
      <span data-part="box" className={styles.box} aria-hidden="true">
        <span data-part="dot" className={styles.dot} />
      </span>
      {children && (
        <span data-part="label" className={styles.label}>
          {children}
        </span>
      )}
    </label>
  );
});
