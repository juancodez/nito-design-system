import { useEffect, useLayoutEffect, useState, type RefObject } from "react";

/** The panel is never wider than the screen less this on each side (space.4). */
const GUTTER = 16;

/**
 * Shared behavior for trigger + floating panel components (Select, DatePicker).
 * Implements contracts/conformance/dismissal.json (outside press, focus leave)
 * and contracts/conformance/overlay-positioning.json: the panel opens above the trigger when it
 * does not fit below, and moves sideways just enough to stay on screen.
 */
export function useAnchoredPanel(
  rootRef: RefObject<HTMLElement | null>,
  panelRef: RefObject<HTMLElement | null>,
  open: boolean,
  close: () => void,
): "top" | "bottom" {
  const [placement, setPlacement] = useState<"top" | "bottom">("bottom");

  // Measured once per open. A panel that must track scroll while open needs floating-ui.
  useLayoutEffect(() => {
    if (!open || !rootRef.current || !panelRef.current) return;
    const anchor = rootRef.current.getBoundingClientRect();
    const height = panelRef.current.offsetHeight;
    // Layout boxes, not getBoundingClientRect: the entrance animation is scaling the panel right now.
    const screen = document.documentElement.clientWidth;
    const rtl = getComputedStyle(rootRef.current).direction === "rtl";
    const left = rtl ? anchor.right - panelRef.current.offsetWidth : anchor.left;
    const right = left + panelRef.current.offsetWidth;
    const shift = left < GUTTER ? GUTTER - left : Math.max(Math.min(screen - GUTTER - right, 0), GUTTER - left);
    // `translate` adds to the animation's `transform` instead of replacing it.
    panelRef.current.style.translate = shift ? `${shift}px 0` : "";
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
