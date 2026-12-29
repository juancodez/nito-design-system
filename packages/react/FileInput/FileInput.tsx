import { forwardRef, useId, useRef, useState, type ReactNode } from "react";
import { IconButton } from "../IconButton/IconButton";
import { cx } from "../internal/cx";
import { mergeRefs } from "../internal/trigger";
import styles from "./FileInput.module.css";

export interface FileInputProps {
  /** Controlled File[]. */
  value?: File[];
  /** (files) => void. All files, not only the new ones. */
  onChange?: (files: File[]) => void;
  /** Types as in HTML: '.pdf,image/*'. */
  accept?: string;
  /** More than one file. */
  multiple?: boolean;
  /** Largest size of one file, in bytes. */
  maxSize?: number;
  /** The call to action in the area. */
  label?: string;
  /** Types and size accepted. */
  hint?: ReactNode;
  /** Cannot be used or submitted. @default false */
  disabled?: boolean;
  /** Failed validation. FormField sets it with its error. @default false */
  invalid?: boolean;
  /** Must be filled in. FormField sets it. @default false */
  required?: boolean;
  /** DOM id. Generated when left out. */
  id?: string;
  /** Name it is submitted under in a form. */
  name?: string;
  /** Accessible name, when no visible text names it. */
  "aria-label"?: string;
  /** Id of the element that names it. FormField sets it. */
  "aria-labelledby"?: string;
  /** Id of its help or error text. FormField sets it. */
  "aria-describedby"?: string;
  /** Extra class on the root, for placing it. The look is locked. */
  className?: string;
}

const accepts = (file: File, accept?: string) =>
  !accept || accept.split(",").map((a) => a.trim().toLowerCase()).some((a) => (a.startsWith(".") ? file.name.toLowerCase().endsWith(a) : a.endsWith("/*") ? file.type.startsWith(a.slice(0, -1)) : file.type === a));
const sizeOf = (bytes: number) => {
  const [n, unit] = bytes < 1e6 ? [Math.max(1, bytes / 1e3), "kilobyte"] : [bytes / 1e6, "megabyte"];
  return new Intl.NumberFormat(undefined, { style: "unit", unit, maximumFractionDigits: unit === "megabyte" ? 1 : 0 }).format(n as number);
};

/** Takes files from someone's device, chosen or dropped. */
export const FileInput = forwardRef<HTMLInputElement, FileInputProps>(function FileInput(
  { value, onChange, accept, multiple = false, maxSize, label = "Choose a file or drop it here", hint, disabled, invalid, required, id: idProp, className, "aria-describedby": describedBy, "aria-label": ariaLabel, "aria-labelledby": labelledBy, ...rest },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const inputRef = useRef<HTMLInputElement>(null);
  const [internal, setInternal] = useState<File[]>([]);
  const [refused, setRefused] = useState<string[]>([]);
  const [dragging, setDragging] = useState(false);
  const files = value ?? internal;

  const commit = (next: File[]) => {
    // The native input has to hold the same files, or a plain form would send the wrong ones.
    const transfer = new DataTransfer();
    next.forEach((f) => transfer.items.add(f));
    if (inputRef.current) inputRef.current.files = transfer.files;
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };
  const add = (list: FileList) => {
    const reasons: string[] = [];
    const good = Array.from(list).filter((f) => {
      const reason = !accepts(f, accept) ? "this type is not accepted" : maxSize && f.size > maxSize ? `larger than ${sizeOf(maxSize)}` : "";
      if (reason) reasons.push(`${f.name}: ${reason}`);
      return !reason;
    });
    setRefused(reasons);
    const same = (a: File, b: File) => a.name === b.name && a.size === b.size && a.lastModified === b.lastModified;
    commit(!good.length ? files : multiple ? [...files, ...good.filter((g) => !files.some((f) => same(f, g)))] : good.slice(0, 1));
  };

  return (
    <div data-part="root" className={cx(styles.root, className)}>
      <div
        data-part="area"
        data-dragging={dragging || undefined}
        data-invalid={invalid || undefined}
        data-disabled={disabled || undefined}
        aria-disabled={disabled || undefined}
        className={styles.area}
        onDragOver={(e) => {
          e.preventDefault(); // or the browser would open the file
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (!disabled) add(e.dataTransfer.files);
        }}
      >
        <input
          {...rest}
          ref={mergeRefs(ref, inputRef)}
          id={id}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          required={required}
          aria-invalid={invalid || undefined}
          aria-describedby={[describedBy, hint && `${id}-types`].filter(Boolean).join(" ") || undefined}
          aria-labelledby={ariaLabel ? undefined : [labelledBy, `${id}-label`].filter(Boolean).join(" ")}
          aria-label={ariaLabel && `${ariaLabel} ${label}`}
          className={styles.input}
          onChange={(e) => e.target.files && add(e.target.files)}
        />
        <svg className={styles.icon} aria-hidden="true" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 10.5v-8M5 5.25 8 2.25l3 3M2.5 10.5v3h11v-3" /></svg>
        <span id={`${id}-label`} className={styles.label}>{label}</span>
        {hint && <span id={`${id}-types`} data-part="hint" className={styles.hint}>{hint}</span>}
      </div>
      {refused.length > 0 && <div role="alert">{refused.map((r) => <p key={r} data-part="refused" className={styles.refused}>{r}</p>)}</div>}
      {files.length > 0 && (
        <ul role="list" data-part="list" className={styles.list}>
          {files.map((f, i) => (
            <li key={`${i}-${f.name}`} data-part="file" className={styles.file}>
              <span className={styles.name}>{f.name}</span>
              <span className={styles.size}>{sizeOf(f.size)}</span>
              <IconButton
                hierarchy="tertiary"
                aria-label={`Remove ${f.name}`}
                disabled={disabled}
                onPress={() => {
                  setRefused([]);
                  commit(files.filter((x) => x !== f));
                  inputRef.current?.focus(); // the button is about to go
                }}
                icon={<svg aria-hidden="true" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m12 4-8 8M4 4l8 8" /></svg>}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});
