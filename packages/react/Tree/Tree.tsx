import { forwardRef, useRef, useState, type CSSProperties, type HTMLAttributes, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "../internal/cx";
import shared from "../internal/shared.module.css";
import { mergeRefs } from "../internal/trigger";
import styles from "./Tree.module.css";

export interface TreeItem {
  /** Unique in the whole tree. */
  id: string;
  /** What people read. */
  label: string;
  /** Decorative. */
  icon?: ReactNode;
  /** Items inside this one. */
  children?: TreeItem[];
}
export interface TreeProps extends Omit<HTMLAttributes<HTMLUListElement>, "onSelect" | "children"> {
  /** Names the tree: "Project files". */
  "aria-label": string;
  /** { id, label, icon?, children? }[] */
  items: TreeItem[];
  /** Controlled id. */
  selected?: string;
  /** Id selected to begin with. */
  defaultSelected?: string;
  /** (id) => void */
  onSelect?: (id: string) => void;
  /** Ids open to begin with. */
  defaultExpanded?: string[];
}

/** Shows things inside things: folders, categories, teams. */
export const Tree = forwardRef<HTMLUListElement, TreeProps>(function Tree({ items, selected, defaultSelected, onSelect, defaultExpanded = [], className, ...rest }, ref) {
  const rootRef = useRef<HTMLUListElement>(null);
  const [internal, setInternal] = useState(defaultSelected);
  const current = selected ?? internal;
  const [open, setOpen] = useState(() => new Set(defaultExpanded));
  const [focused, setFocused] = useState(current);
  const typed = useRef({ text: "", at: 0 });

  /** What can be seen, top to bottom. */
  const visible: { item: TreeItem; parent?: string; level: number; at: number; of: number }[] = [];
  (function walk(list: TreeItem[], level: number, parent?: string) {
    list.forEach((item, i) => {
      visible.push({ item, parent, level, at: i + 1, of: list.length });
      if (item.children && open.has(item.id)) walk(item.children, level + 1, item.id);
    });
  })(items, 1);
  const stop = visible.some((v) => v.item.id === focused) ? focused : visible[0]?.item.id;

  const toggle = (item: TreeItem, to = !open.has(item.id)) => {
    if (!item.children) return;
    const next = new Set(open);
    if (to) next.add(item.id);
    else next.delete(item.id);
    setOpen(next);
  };
  const select = (item: TreeItem) => {
    if (selected === undefined) setInternal(item.id);
    onSelect?.(item.id);
  };
  const focus = (to?: string) => {
    if (to === undefined) return;
    setFocused(to);
    rootRef.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(to)}"]`)?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    const at = visible.findIndex((v) => v.item.id === stop);
    const { item, parent } = visible[at] ?? {};
    if (!item || e.ctrlKey || e.metaKey || e.altKey) return;
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const inward = rtl ? "ArrowLeft" : "ArrowRight";
    const outward = rtl ? "ArrowRight" : "ArrowLeft";
    const isOpen = open.has(item.id);
    if (e.key === "ArrowDown") focus(visible[at + 1]?.item.id);
    else if (e.key === "ArrowUp") focus(visible[at - 1]?.item.id);
    else if (e.key === "Home") focus(visible[0].item.id);
    else if (e.key === "End") focus(visible[visible.length - 1].item.id);
    else if (e.key === inward) {
      if (item.children && isOpen) focus(item.children[0]?.id);
      else toggle(item, true);
    } else if (e.key === outward) {
      if (item.children && isOpen) toggle(item, false);
      else focus(parent);
    } else if (e.key === "Enter" || e.key === " ") select(item);
    else if (e.key.length === 1) {
      const buffer = typed.current;
      buffer.text = e.timeStamp - buffer.at > 500 ? e.key.toLowerCase() : buffer.text + e.key.toLowerCase();
      buffer.at = e.timeStamp;
      const from = at + (buffer.text.length === 1 ? 1 : 0);
      focus(visible.map((_, i) => visible[(from + i) % visible.length]).find((v) => v.item.label.toLowerCase().startsWith(buffer.text))?.item.id);
    } else return;
    e.preventDefault();
  };

  // A flat list: nested items would carry the text of everything inside them as their name.
  return (
    <ul ref={mergeRefs(ref, rootRef)} {...rest} role="tree" data-part="root" className={cx(styles.root, className)} onKeyDown={onKeyDown}>
      {visible.map(({ item, level, at, of }) => (
        <li
          key={item.id}
          role="treeitem"
          data-part="item"
          data-id={item.id}
          aria-level={level}
          aria-posinset={at}
          aria-setsize={of}
          aria-expanded={item.children ? open.has(item.id) : undefined}
          aria-selected={item.id === current}
          tabIndex={item.id === stop ? 0 : -1}
          style={{ "--_level": level - 1 } as CSSProperties}
          className={cx(shared.row, styles.item)}
          onClick={() => {
            focus(item.id);
            toggle(item);
            select(item);
          }}
        >
          <svg aria-hidden="true" data-leaf={!item.children || undefined} className={styles.chevron} viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 4 4 4-4 4" /></svg>
          {item.icon && <span className={styles.icon} aria-hidden="true">{item.icon}</span>}
          <span className={styles.label}>{item.label}</span>
        </li>
      ))}
    </ul>
  );
});
