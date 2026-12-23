import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useId,
  useState,
  type ChangeEvent,
  type ReactNode,
} from "react";
import styles from "./RadioGroup.module.css";

type Size = "s" | "m" | "l";
type Orientation = "vertical" | "horizontal";

export interface RadioGroupProps {
  value?: string;
  defaultValue?: string;
  onChange?: (nextValue: string, event: ChangeEvent<HTMLInputElement>) => void;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  invalid?: boolean;
  size?: Size;
  orientation?: Orientation;
  children: ReactNode;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  className?: string;
}

interface RadioContextValue {
  name: string;
  value: string | undefined;
  onChange: (value: string, event: ChangeEvent<HTMLInputElement>) => void;
  size: Size;
  groupDisabled: boolean;
  groupRequired: boolean;
  groupInvalid: boolean;
}

export const RadioGroupContext = createContext<RadioContextValue | null>(null);

export function useRadioGroup(): RadioContextValue {
  const ctx = useContext(RadioGroupContext);
  if (!ctx) {
    throw new Error("Nito: Radio must be used inside a RadioGroup.");
  }
  return ctx;
}

export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(function RadioGroup(
  {
    value,
    defaultValue,
    onChange,
    name,
    disabled = false,
    required = false,
    invalid = false,
    size = "m",
    orientation = "vertical",
    children,
    id,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    className,
  },
  ref,
) {
  const autoName = useId();
  const resolvedName = name ?? autoName;
  const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue);
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const handleChange = useCallback(
    (nextValue: string, event: ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) setInternalValue(nextValue);
      onChange?.(nextValue, event);
    },
    [isControlled, onChange],
  );

  return (
    <div
      ref={ref}
      id={id}
      role="radiogroup"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-describedby={ariaDescribedBy}
      aria-orientation={orientation}
      aria-required={required || undefined}
      aria-invalid={invalid || undefined}
      aria-disabled={disabled || undefined}
      data-part="root"
      data-orientation={orientation}
      data-size={size}
      className={[styles.root, className].filter(Boolean).join(" ")}
    >
      <RadioGroupContext.Provider
        value={{
          name: resolvedName,
          value: currentValue,
          onChange: handleChange,
          size,
          groupDisabled: disabled,
          groupRequired: required,
          groupInvalid: invalid,
        }}
      >
        {children}
      </RadioGroupContext.Provider>
    </div>
  );
});
