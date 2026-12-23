import { forwardRef, useLayoutEffect, useRef, type HTMLAttributes, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "../internal/cx";
import shared from "../internal/shared.module.css";
import { mergeRefs } from "../internal/trigger";
import styles from "./Toolbar.module.css";

export interface ToolbarProps extends HTMLAttributes<HTMLDivElement> {
  /** Names the toolbar: "Text formatting". */
  "aria-label": string;
  /** Direction the parts flow in. */
  orientation?: "horizontal" | "vertical";
  /** The tools. */
  children: ReactNode;
}

const TOOLS = "a[href], button:not(:disabled), input:not(:disabled):not([type='hidden']), select:not(:disabled), textarea:not(:disabled)";
/** These use the arrow keys themselves. */
const OWN_ARROWS = "input, select, textarea, [role=combobox], [role=menu], [role=listbox], [role=dialog]";

/** Groups the tools for one thing into a single Tab stop. */
export const Toolbar = forwardRef<HTMLDivElement, ToolbarProps>(function Toolbar({ orientation = "horizontal", children, className, onKeyDown, onFocus, ...rest }, ref) {
  const rootRef = useRef<HTMLDivElement>(null);
  const last = useRef<Element | null>(null);
  const tools = () => Array.from(rootRef.current?.querySelectorAll<HTMLElement>(TOOLS) ?? []).filter((el) => !el.closest("[popover]"));
  const rove = () => {
    const all = tools();
    const stop = all.find((el) => el === last.current) ?? all[0];
    for (const el of all) el.tabIndex = el === stop ? 0 : -1;
  };
  // After every render: tools come, go and get disabled.
  useLayoutEffect(rove);

  return (
    <div
      ref={mergeRefs(ref, rootRef)}
      {...rest}
      role="toolbar"
      aria-orientation={orientation}
      data-part="root"
      data-orientation={orientation}
      className={cx(shared.surface, styles.root, className)}
      onFocus={(e) => {
        onFocus?.(e);
        last.current = e.target;
        rove();
      }}
      onKeyDown={(e: KeyboardEvent<HTMLDivElement>) => {
        onKeyDown?.(e);
        if (e.defaultPrevented || (e.target as Element).closest(OWN_ARROWS)) return;
        const all = tools();
        const at = all.indexOf(document.activeElement as HTMLElement);
        const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
        const [next, previous] = orientation === "vertical" ? ["ArrowDown", "ArrowUp"] : rtl ? ["ArrowLeft", "ArrowRight"] : ["ArrowRight", "ArrowLeft"];
        const to = { [next]: at + 1, [previous]: at - 1, Home: 0, End: all.length - 1 }[e.key];
        if (to === undefined || at < 0) return;
        e.preventDefault();
        all[(to + all.length) % all.length].focus();
      }}
    >
      {children}
    </div>
  );
});

/** A line between two groups of tools. */
export const ToolbarSeparator = () => <div role="separator" data-part="separator" className={styles.separator} />;
