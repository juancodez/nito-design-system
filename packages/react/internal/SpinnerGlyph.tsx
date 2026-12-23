import shared from "./shared.module.css";

/** The one spinner drawing, used by Spinner, Button and IconButton. */
export function SpinnerGlyph() {
  return (
    <svg className={shared.spinner} viewBox="0 0 16 16" width="1em" height="1em" aria-hidden="true">
      <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="28 10" />
    </svg>
  );
}
