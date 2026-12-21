import { forwardRef, useId, type ReactNode } from "react";
import { useRadioGroup } from "../RadioGroup/RadioGroup";
import styles from "./Radio.module.css";

export interface RadioProps {
  value: string;
  children?: ReactNode;
  disabled?: boolean;
  id?: string;
  "aria-label"?: string;
  className?: string;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { value, children, disabled: ownDisabled = false, id: idProp, "aria-label": ariaLabel, className },
  ref,
) {
  const { name, value: groupValue, onChange, size, groupDisabled } = useRadioGroup();
  const autoId = useId();
  const id = idProp ?? autoId;
  const checked = groupValue === value;
  const disabled = ownDisabled || groupDisabled;

  return (
    <label
      htmlFor={id}
      data-part="root"
      data-size={size}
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
        aria-label={ariaLabel}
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
