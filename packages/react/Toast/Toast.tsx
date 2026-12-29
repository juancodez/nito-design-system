import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import styles from "./Toast.module.css";

export type ToastKind = "info" | "success" | "warning" | "danger";
export interface Toast {
  /** Reusing an id updates that toast in place. */
  id: string;
  /** What it means. danger and warning interrupt a screen reader. */
  kind?: ToastKind;
  /** What happened, in one line. */
  title: ReactNode;
  /** Details under the title. */
  description?: ReactNode;
  /** ms; 0 = persistent. Default 6000, except danger which persists until dismissed. */
  duration?: number;
}

interface ToastContextValue {
  /** Shows a toast and returns its id. */
  toast: (t: Omit<Toast, "id"> & { id?: string }) => string;
  /** Takes a toast away. */
  dismiss: (id: string) => void;
}
const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast(): ToastContextValue {
  const c = useContext(ToastContext);
  if (!c) throw new Error("Nito: useToast requires <ToastProvider> ancestor");
  return c;
}

/** More than this covers what people are working on. Older toasts wait, and come back when there is room. */
const LIMIT = 4;
const PHONE_LIMIT = 1;
const PHONE = "(max-width: 40rem)";
const subscribe = (changed: () => void) => {
  const query = window.matchMedia(PHONE);
  query.addEventListener("change", changed);
  return () => query.removeEventListener("change", changed);
};

export interface ToastProviderProps {
  /** The product. */
  children: ReactNode;
}

/** Shows the toasts sent with useToast. Put it once, around the product. */
export function ToastProvider({ children }: ToastProviderProps) {
  const limit = useSyncExternalStore(subscribe, () => (window.matchMedia(PHONE).matches ? PHONE_LIMIT : LIMIT), () => LIMIT);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const idCounter = useRef(0);
  const regionRef = useRef<HTMLDivElement>(null);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback<ToastContextValue["toast"]>((t) => {
    const id = t.id ?? `t-${++idCounter.current}`;
    const kind = t.kind ?? "info";
    const next: Toast = { ...t, id, kind, duration: t.duration ?? (kind === "danger" ? 0 : 6000) };
    // Re-using an id updates that toast in place.
    setToasts((prev) => (prev.some((p) => p.id === id) ? prev.map((p) => (p.id === id ? next : p)) : [...prev, next]));
    return id;
  }, []);

  // Dismissing from the keyboard must not drop focus to <body>.
  const dismissByUser = (id: string) => {
    regionRef.current?.focus();
    dismiss(id);
  };

  const isUrgent = (t: Toast) => t.kind === "danger" || t.kind === "warning";
  const renderToast = (t: Toast) => (
    <ToastItem key={t.id} toast={t} onExpire={() => dismiss(t.id)} onDismiss={() => dismissByUser(t.id)} />
  );

  const visible = toasts.slice(-limit);

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}
      <div ref={regionRef} data-part="root" className={styles.root} role="region" aria-label="Notifications" tabIndex={-1}>
        {/* The live regions exist before any toast does — inserting a region together with its
            content is not announced reliably. */}
        <div role="alert" className={styles.stack}>{visible.filter(isUrgent).map(renderToast)}</div>
        <div role="status" className={styles.stack}>{visible.filter((t) => !isUrgent(t)).map(renderToast)}</div>
      </div>
    </ToastContext.Provider>
  );
}

function ToastItem({ toast: t, onExpire, onDismiss }: { toast: Toast; onExpire: () => void; onDismiss: () => void }) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = hovered || focused;
  const expire = useRef(onExpire);
  useEffect(() => {
    expire.current = onExpire;
  });

  // WCAG 2.2.1: the clock stops while someone is reading (hover) or using (focus) the toast.
  useEffect(() => {
    if (!t.duration || paused) return;
    const timer = setTimeout(() => expire.current(), t.duration);
    return () => clearTimeout(timer);
  }, [t, paused]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      data-part="toast"
      data-kind={t.kind}
      className={styles.toast}
    >
      <div data-part="icon" className={styles.icon} aria-hidden="true">
        {t.kind === "success" && "✓"}
        {t.kind === "danger" && "✕"}
        {t.kind === "warning" && "!"}
        {t.kind === "info" && "i"}
      </div>
      <div className={styles.body}>
        <div data-part="title" className={styles.title}>{t.title}</div>
        {t.description && <div className={styles.description}>{t.description}</div>}
      </div>
      <button type="button" data-part="close-btn" className={styles.closeBtn} aria-label="Dismiss notification" onClick={onDismiss}>
        <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 4-8 8M4 4l8 8" />
        </svg>
      </button>
    </div>
  );
}
