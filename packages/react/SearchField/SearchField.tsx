import { forwardRef, useRef, useState, type InputHTMLAttributes } from "react";
import { Input } from "../Input/Input";
import shared from "../internal/shared.module.css";
import { mergeRefs } from "../internal/trigger";

export interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "value" | "defaultValue" | "onChange"> {
  /** Controlled text. */
  value?: string;
  /** Text to begin with. */
  defaultValue?: string;
  /** (text) => void */
  onChange?: (text: string) => void;
  /** (text) => void. Enter was pressed. */
  onSearch?: (text: string) => void;
  /** Physical size. @default "m" */
  size?: "s" | "m" | "l";
  /** Accessible name of the clear button. */
  clearLabel?: string;
}

/** Searches or narrows down a list by text. */
export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(
  { value, defaultValue = "", onChange, onSearch, clearLabel = "Clear search", disabled, onKeyDown, ...rest },
  ref,
) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  const commit = (text: string) => {
    if (value === undefined) setInternal(text);
    onChange?.(text);
  };
  return (
    <Input
      autoComplete="off"
      {...rest}
      ref={mergeRefs(ref, inputRef)}
      type="search"
      disabled={disabled}
      value={current}
      onChange={(e) => commit(e.target.value)}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.nativeEvent.isComposing) return;
        if (e.key === "Enter") onSearch?.(current);
        if (e.key === "Escape" && current) {
          e.preventDefault();
          e.stopPropagation(); // an enclosing Dialog must not close too
          commit("");
        }
      }}
      iconStart={<svg aria-hidden="true" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"><circle cx="7" cy="7" r="4.5" /><path d="m10.5 10.5 3 3" /></svg>}
      action={current && !disabled ? (
        <button type="button" data-part="action" className={shared.fieldAction} aria-label={clearLabel} onClick={() => (commit(""), inputRef.current?.focus())}>
          <svg aria-hidden="true" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m12 4-8 8M4 4l8 8" /></svg>
        </button>
      ) : undefined}
    />
  );
});
