import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import styles from "./Tabs.module.css";

type Orientation = "horizontal" | "vertical";

interface TabsContextValue {
  value: string;
  setValue: (v: string) => void;
  orientation: Orientation;
  baseId: string;
  registerTab: (value: string) => () => void;
}
const TabsContext = createContext<TabsContextValue | null>(null);
function useTabs() {
  const c = useContext(TabsContext);
  if (!c) throw new Error("Nito: Tab/TabList/TabPanel must be inside <Tabs>");
  return c;
}

export interface TabsProps {
  /** Controlled chosen tab. */
  value?: string;
  /** Value to begin with, when the component keeps its own state. */
  defaultValue?: string;
  /** (value) => void */
  onChange?: (nextValue: string) => void;
  /** Direction the parts flow in. */
  orientation?: Orientation;
  /** TabList and one TabPanel for each Tab. */
  children: ReactNode;
  /** Extra class on the root, for placing it. The look is locked. */
  className?: string;
}

/** Switch between sibling views without changing route. */
export const Tabs = forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  { value, defaultValue, onChange, orientation = "horizontal", children, className },
  ref,
) {
  const baseId = useId();
  const [internal, setInternal] = useState<string>(defaultValue ?? "");
  const isControlled = value !== undefined;
  const current = isControlled ? value! : internal;
  const [tabValues, setTabValues] = useState<string[]>([]);

  const registerTab = useCallback((v: string) => {
    setTabValues((prev) => (prev.includes(v) ? prev : [...prev, v]));
    return () => setTabValues((prev) => prev.filter((x) => x !== v));
  }, []);

  const setValue = useCallback(
    (v: string) => {
      if (!isControlled) setInternal(v);
      onChange?.(v);
    },
    [isControlled, onChange],
  );

  return (
    <TabsContext.Provider value={{ value: current || tabValues[0] || "", setValue, orientation, baseId, registerTab }}>
      <div
        ref={ref}
        data-part="root"
        data-orientation={orientation}
        className={[styles.root, className].filter(Boolean).join(" ")}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
});

// Ids are referenced by space-separated ARIA attributes, so a value may not contribute spaces.
const idFor = (baseId: string, kind: "tab" | "panel", value: string) =>
  `${baseId}-${kind}-${encodeURIComponent(value)}`;

export interface TabListProps {
  /** Names the set of tabs, when no heading does. */
  "aria-label"?: string;
  /** Tabs. */
  children: ReactNode;
}

/** Holds the tabs. Arrow keys move between them. */
export function TabList({ "aria-label": ariaLabel, children }: TabListProps) {
  const { orientation } = useTabs();
  const listRef = useRef<HTMLDivElement>(null);
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!listRef.current) return;
    const tabs = Array.from(listRef.current.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])'));
    const activeIndex = tabs.findIndex((t) => t === document.activeElement);
    if (activeIndex < 0) return;
    const horizontal = orientation === "horizontal";
    const prevKey = horizontal ? "ArrowLeft" : "ArrowUp";
    const nextKey = horizontal ? "ArrowRight" : "ArrowDown";
    let next: number | null = null;
    if (e.key === nextKey) next = (activeIndex + 1) % tabs.length;
    else if (e.key === prevKey) next = (activeIndex - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    if (next !== null) {
      e.preventDefault();
      tabs[next].focus();
      tabs[next].click();
    }
  };
  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={ariaLabel}
      aria-orientation={orientation}
      data-part="list"
      className={styles.list}
      onKeyDown={onKey}
    >
      {children}
    </div>
  );
}

export interface TabProps {
  /** The value of the TabPanel it shows. */
  value: string;
  /** Cannot be chosen, and the arrow keys skip it. */
  disabled?: boolean;
  /** Name of the view. */
  children: ReactNode;
}

/** Shows the TabPanel with the same value. */
export function Tab({ value, disabled = false, children }: TabProps) {
  const { value: selected, setValue, baseId, registerTab } = useTabs();
  // Enabled tabs register so an uncontrolled <Tabs> without defaultValue selects the first one.
  useEffect(() => (disabled ? undefined : registerTab(value)), [disabled, registerTab, value]);
  const isSelected = selected === value;
  return (
    <button
      type="button"
      role="tab"
      id={idFor(baseId, "tab", value)}
      aria-selected={isSelected}
      aria-controls={idFor(baseId, "panel", value)}
      tabIndex={isSelected ? 0 : -1}
      disabled={disabled}
      data-part="tab"
      data-selected={isSelected || undefined}
      data-disabled={disabled || undefined}
      className={styles.tab}
      onClick={() => !disabled && setValue(value)}
    >
      {children}
    </button>
  );
}

export interface TabPanelProps {
  /** The value of the Tab that shows it. */
  value: string;
  /** The view. Only rendered while its Tab is chosen. */
  children: ReactNode;
}

/** The content of one Tab. */
export function TabPanel({ value, children }: TabPanelProps) {
  const { value: selected, baseId } = useTabs();
  const active = selected === value;
  return (
    <div
      role="tabpanel"
      id={idFor(baseId, "panel", value)}
      aria-labelledby={idFor(baseId, "tab", value)}
      hidden={!active}
      tabIndex={0}
      data-part="panel"
      className={styles.panel}
    >
      {active ? children : null}
    </div>
  );
}
