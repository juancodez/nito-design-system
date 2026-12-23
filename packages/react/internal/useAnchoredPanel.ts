import { useEffect, useLayoutEffect, useState, type RefObject } from "react";

/**
 * Shared behavior for trigger + floating panel components (Select, DatePicker).
 * Implements contracts/conformance/dismissal.json (outside press, focus leave)
 * and flips the panel above the trigger when it does not fit below.
 */
export function useAnchoredPanel(
  rootRef: RefObject<HTMLElement>,
  panelRef: RefObject<HTMLElement>,
  open: boolean,
  close: () => void,
): "top" | "bottom" {
  const [placement, setPlacement] = useState<"top" | "bottom">("bottom");

  // Measured once per open. A panel that must track scroll while open needs floating-ui.
  useLayoutEffect(() => {
    if (!open || !rootRef.current || !panelRef.current) return;
    const anchor = rootRef.current.getBoundingClientRect();
    const height = panelRef.current.offsetHeight;
    const below = window.innerHeight - anchor.bottom;
    setPlacement(below < height + 8 && anchor.top > below ? "top" : "bottom");
  }, [open, rootRef, panelRef]);

  useEffect(() => {
    if (!open) return;
    const onLeave = (e: Event) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("pointerdown", onLeave);
    document.addEventListener("focusin", onLeave);
    return () => {
      document.removeEventListener("pointerdown", onLeave);
      document.removeEventListener("focusin", onLeave);
    };
  });

  return placement;
}
