import { useEffect, useRef, type RefObject } from "react";

export const FOCUSABLE =
  "a[href], button:not(:disabled), input:not(:disabled):not([type='hidden']), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex='-1'])";

// Only the topmost modal reacts to Escape and Tab.
const openPanels: HTMLElement[] = [];

/** Shared by Dialog and Drawer: focus trap, scroll lock, Escape, and focus back to the opener.
 *  A close button marked data-dialog-close gets focus only when there is nothing else. */
export function useModal(panelRef: RefObject<HTMLElement | null>, open: boolean, close: () => void, closeOnEscape = true) {
  // Latest props, read by the effect below without re-running it. Re-running on every parent
  // render would restore and re-steal focus on each keystroke in a controlled field.
  const latest = useRef({ closeOnEscape, close });
  useEffect(() => {
    latest.current = { closeOnEscape, close };
  });

  useEffect(() => {
    const panel = panelRef.current;
    if (!open || !panel) return;
    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    openPanels.push(panel);

    const focusables = () => Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));

    // Content first, then the close button. An autoFocus child already has focus by now.
    if (!panel.contains(document.activeElement)) {
      const all = focusables();
      (all.find((el) => !el.hasAttribute("data-dialog-close")) ?? all[0] ?? panel).focus();
    }

    const isTopmost = () => openPanels[openPanels.length - 1] === panel;

    const handleKey = (e: KeyboardEvent) => {
      if (!isTopmost()) return;
      if (e.key === "Escape" && latest.current.closeOnEscape) {
        e.preventDefault();
        latest.current.close();
      } else if (e.key === "Tab") {
        const all = focusables();
        const first = all[0] ?? panel;
        const last = all[all.length - 1] ?? panel;
        const active = document.activeElement;
        if (e.shiftKey && (active === first || active === panel)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    // Catches focus that leaves some other way (e.g. a radio group sitting last in the panel).
    const handleFocusIn = (e: FocusEvent) => {
      if (isTopmost() && !panel.contains(e.target as Node)) (focusables()[0] ?? panel).focus();
    };
    document.addEventListener("keydown", handleKey);
    document.addEventListener("focusin", handleFocusIn);

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("focusin", handleFocusIn);
      openPanels.splice(openPanels.indexOf(panel), 1);
      document.body.style.overflow = previousOverflow;
      opener?.focus();
    };
  }, [open, panelRef]);
}
