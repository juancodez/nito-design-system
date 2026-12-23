import { forwardRef, useEffect, useRef, type HTMLAttributes } from "react";
import { IconButton } from "../IconButton/IconButton";
import { cx } from "../internal/cx";
import styles from "./Pagination.module.css";

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, "onChange"> {
  /** From 1. */
  page: number;
  /** How many pages there are. */
  pageCount: number;
  /** (page) => void */
  onChange: (page: number) => void;
  /** Accessible name of the back button. */
  previousLabel?: string;
  /** Accessible name of the forward button. */
  nextLabel?: string;
  /** (page) => string. Name of a page button. Defaults to 'Page 3'. */
  pageLabel?: (page: number) => string;
}

/** Always seven entries once there are more pages than that, so the arrows stay under the pointer. */
const entries = (page: number, count: number): (number | null)[] => {
  const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
  if (count <= 7) return range(1, count);
  if (page <= 4) return [...range(1, 5), null, count];
  if (page >= count - 3) return [1, null, ...range(count - 4, count)];
  return [1, null, page - 1, page, page + 1, null, count];
};
const Chevron = ({ d }: { d: string }) => (
  <svg aria-hidden="true" className={styles.chevron} viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);

/** Moves through a long list one page at a time. */
export const Pagination = forwardRef<HTMLElement, PaginationProps>(function Pagination(
  { page, pageCount, onChange, previousLabel = "Previous page", nextLabel = "Next page", pageLabel = (n) => `Page ${n}`, "aria-label": ariaLabel = "Pagination", className, ...rest },
  ref,
) {
  const currentRef = useRef<HTMLButtonElement>(null);
  const previousRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const pressed = useRef<HTMLButtonElement | null>(null);

  // An arrow that has just become disabled drops focus; hand it to the current page, or the other arrow.
  useEffect(() => {
    if (pressed.current?.disabled) {
      const other = pressed.current === nextRef.current ? previousRef.current : nextRef.current;
      (currentRef.current?.offsetParent ? currentRef.current : other)?.focus();
    }
    pressed.current = null;
  }, [page]);

  const step = (to: number, from: HTMLButtonElement | null) => {
    pressed.current = from;
    onChange(to);
  };

  return (
    <nav ref={ref} {...rest} aria-label={ariaLabel} data-part="root" className={cx(styles.root, className)}>
      <div className={styles.row}>
        <span data-part="previous">
          <IconButton ref={previousRef} size="s" hierarchy="tertiary" aria-label={previousLabel} disabled={page <= 1} onPress={() => step(page - 1, previousRef.current)} icon={<Chevron d="m10 3-5 5 5 5" />} />
        </span>
        <span data-part="position" className={styles.position}>{page} / {pageCount}</span>
        <ul role="list" data-part="list" className={styles.list}>
          {entries(page, pageCount).map((n, i) => (
            <li key={n ?? `gap-${i}`}>
              {n === null ? (
                <span data-part="gap" className={styles.gap} aria-hidden="true">…</span>
              ) : (
                <button ref={n === page ? currentRef : undefined} type="button" data-part="page" className={styles.page} aria-label={pageLabel(n)} aria-current={n === page ? "page" : undefined} onClick={() => n !== page && onChange(n)}>
                  {n}
                </button>
              )}
            </li>
          ))}
        </ul>
        <span data-part="next">
          <IconButton ref={nextRef} size="s" hierarchy="tertiary" aria-label={nextLabel} disabled={page >= pageCount} onPress={() => step(page + 1, nextRef.current)} icon={<Chevron d="m6 3 5 5-5 5" />} />
        </span>
      </div>
    </nav>
  );
});
