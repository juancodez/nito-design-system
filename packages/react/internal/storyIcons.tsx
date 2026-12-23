/** Icons for stories only: products bring their own (ADR 005). */
const icon = (d: string) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
export const edit = icon("M4 20h4L19 9l-4-4L4 16zM13 7l4 4");
export const more = icon("M5 12h.01M12 12h.01M19 12h.01");
export const trash = icon("M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13");
export const folder = icon("M3 6h6l2 2h10v11H3z");
export const receipt = icon("M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6");
export const gear = icon("M4 7h10M18 7h2M4 17h2M10 17h10M14 5v4M6 15v4");
export const list = icon("M4 6h16M4 12h16M4 18h16");
export const grid = icon("M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z");
