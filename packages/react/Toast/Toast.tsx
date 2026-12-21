import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import styles from "./Toast.module.css";

export type ToastKind = "info" | "success" | "warning" | "danger";
export interface Toast {
  id: string;
  kind?: ToastKind;
  title: ReactNode;
  description?: ReactNode;
  duration?: number; // ms; 0 = persistent
}

interface ToastContextValue {
  toast: (t: Omit<Toast, "id"> & { id?: string }) => string;
  dismiss: (id: string) => void;
}
const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast(): ToastContextValue {
  const c = useContext(ToastContext);
  if (!c) throw new Error("Nito: useToast requires <ToastProvider> ancestor");
  return c;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const idCounter = useRef(0);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback<ToastContextValue["toast"]>((t) => {
    const id = t.id ?? `t-${++idCounter.current}`;
    const toastObj: Toast = { duration: 4000, kind: "info", ...t, id };
    setToasts((prev) => [...prev, toastObj]);
    if (toastObj.duration && toastObj.duration > 0) {
      setTimeout(() => dismiss(id), toastObj.duration);
    }
    return id;
  }, [dismiss]);

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}
      <div data-part="root" className={styles.root} role="region" aria-label="Notifications">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onDismiss={() => dismiss(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastItem({ toast: t, onDismiss }: { toast: Toast; onDismiss: () => void }) {
  return (
    <div
      role={t.kind === "danger" || t.kind === "warning" ? "alert" : "status"}
      aria-live={t.kind === "danger" || t.kind === "warning" ? "assertive" : "polite"}
      data-part="toast"
      data-kind={t.kind}
      className={styles.toast}
    >
      <div className={styles.icon} aria-hidden="true">
        {t.kind === "success" && "✓"}
        {t.kind === "danger" && "✕"}
        {t.kind === "warning" && "!"}
        {t.kind === "info" && "i"}
      </div>
      <div className={styles.body}>
        <div className={styles.title}>{t.title}</div>
        {t.description && <div className={styles.description}>{t.description}</div>}
      </div>
      <button type="button" className={styles.closeBtn} aria-label="Dismiss" onClick={onDismiss}>
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 4-8 8M4 4l8 8" />
        </svg>
      </button>
    </div>
  );
}
