import { forwardRef, useEffect, useRef, useState, type HTMLAttributes } from "react";
import { Button } from "../Button/Button";
import { cx } from "../internal/cx";
import shared from "../internal/shared.module.css";
import styles from "./CodeBlock.module.css";

export interface CodeBlockProps extends HTMLAttributes<HTMLDivElement> {
  /** The code, as plain text. */
  children: string;
  /** Names the scrolling region: "Install command". */
  "aria-label": string;
  /** Text of the copy button. */
  copyLabel?: string;
  /** What the button says after copying. */
  copiedLabel?: string;
}

/** Code to read and copy. */
export const CodeBlock = forwardRef<HTMLDivElement, CodeBlockProps>(function CodeBlock(
  { children, "aria-label": ariaLabel, copyLabel = "Copy", copiedLabel = "Copied", className, ...rest },
  ref,
) {
  const codeRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(children);
      setCopied(true);
    } catch {
      // No permission, or not https: select it, so Ctrl+C is all that is left to do.
      getSelection()?.selectAllChildren(codeRef.current!);
    }
  };

  return (
    <div ref={ref} {...rest} data-part="root" className={cx(styles.root, className)}>
      <pre data-part="scroller" className={styles.scroller} tabIndex={0} role="region" aria-label={ariaLabel}>
        <code ref={codeRef} data-part="code" className={styles.code}>{children}</code>
      </pre>
      <span data-part="copy" className={styles.copy}>
        <Button size="s" hierarchy="tertiary" onPress={copy}>{copied ? copiedLabel : copyLabel}</Button>
        <span role="status" className={shared.hidden}>{copied && copiedLabel}</span>
      </span>
    </div>
  );
});
