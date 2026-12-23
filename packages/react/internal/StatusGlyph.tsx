export type Status = "neutral" | "success" | "warning" | "danger";

const PATHS: Record<Status, string> = {
  neutral: "M8 7.25V11.5M8 4.6v.1",
  success: "m4.75 8.25 2.25 2.25 4.25-5",
  warning: "M8 4.5v4.25M8 11.3v.1",
  danger: "m5.5 5.5 5 5m0-5-5 5",
};
/** One shape per status, so none depends on color. */
export const StatusGlyph = ({ status }: { status: Status }) => (
  <svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={PATHS[status]} />
  </svg>
);
