import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type ForwardedRef,
  type ReactElement,
  type ReactNode,
} from "react";
import styles from "./Table.module.css";

type Size = "s" | "m" | "l";

export interface TableColumn<T> {
  /** Unique among the columns. */
  key: string;
  /** Heading of the column. */
  header: ReactNode;
  /** Draws one cell from its row. */
  cell: (row: T, rowIndex: number) => ReactNode;
  /** Side the text sits on. Numbers go to the end. */
  align?: "start" | "center" | "end";
  /** CSS width of the column. */
  width?: string;
}

export interface TableProps<T> {
  /** Array<{key, header, cell, align?, width?}> */
  columns: TableColumn<T>[];
  /** Array<T> */
  rows: T[];
  /** (row, index) => string | number */
  rowKey: (row: T, index: number) => string | number;
  /** Visible title of the table. */
  caption?: ReactNode;
  /** Physical size. */
  size?: Size;
  /** The header stays while the rows scroll. */
  stickyHeader?: boolean;
  /** In a narrow container, each row becomes a block with the header beside every value. */
  stacked?: boolean;
  /** (row) => void. Makes every row a button. */
  onRowClick?: (row: T, index: number) => void;
  /** Shown when there are no rows. */
  emptyMessage?: ReactNode;
  /** Extra class on the root, for placing it. The look is locked. */
  className?: string;
  /** Accessible name, when no visible text names it. */
  "aria-label"?: string;
}

function TableInner<T>(
  {
    columns,
    rows,
    rowKey,
    caption,
    size = "m",
    stickyHeader = false,
    stacked = false,
    onRowClick,
    emptyMessage = "No data",
    className,
    "aria-label": ariaLabel,
  }: TableProps<T>,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const captionId = useId();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);

  // A scrolling container must be reachable by keyboard; a non-scrolling one should not be a tab stop.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() =>
      setScrolls(el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight),
    );
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    return () => observer.disconnect();
  }, []);

  const name = { "aria-label": ariaLabel, "aria-labelledby": !ariaLabel && caption ? captionId : undefined };

  // Stacking takes display: table away, and browsers drop the table semantics with it.
  const role = (name: string) => (stacked ? name : undefined);

  return (
    <div
      ref={ref}
      data-part="root"
      data-stacked={stacked || undefined}
      data-size={size}
      className={[styles.root, className].filter(Boolean).join(" ")}
    >
      <div
        ref={scrollerRef}
        data-part="scroller"
        className={styles.scroller}
        {...(scrolls && { tabIndex: 0, role: "region", ...name })}
      >
      <table role={role("table")} className={styles.table} aria-label={ariaLabel}>
        {caption && <caption id={captionId} className={styles.caption}>{caption}</caption>}
        <thead role={role("rowgroup")} data-part="head" data-sticky={stickyHeader || undefined} className={styles.head}>
          <tr role={role("row")}>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                role={role("columnheader")}
                data-part="header-cell"
                data-align={col.align || "start"}
                style={col.width ? { width: col.width } : undefined}
                className={styles.th}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role={role("rowgroup")} data-part="body" className={styles.body}>
          {rows.length === 0 ? (
            <tr role={role("row")}>
              <td role={role("cell")} colSpan={columns.length} className={styles.empty}>{emptyMessage}</td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr
                key={rowKey(row, i)}
                role={role("row")}
                data-part="row"
                data-clickable={onRowClick ? true : undefined}
                tabIndex={onRowClick ? 0 : undefined}
                onClick={
                  onRowClick &&
                  ((e) => {
                    // A control inside the row handles its own click.
                    if (!(e.target as Element).closest("a, button, input, select, textarea, label")) onRowClick(row, i);
                  })
                }
                onKeyDown={
                  onRowClick &&
                  ((e) => {
                    if (e.target !== e.currentTarget || (e.key !== "Enter" && e.key !== " ")) return;
                    e.preventDefault();
                    onRowClick(row, i);
                  })
                }
                className={styles.row}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    role={role("cell")}
                    data-part="cell"
                    data-align={col.align || "start"}
                    className={styles.td}
                  >
                    {stacked && <span data-part="cell-label" className={styles.cellLabel} aria-hidden="true">{col.header}</span>}
                    {stacked ? <span className={styles.cellValue}>{col.cell(row, i)}</span> : col.cell(row, i)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
      </div>
    </div>
  );
}

/** Render tabular data with consistent spacing, metallic rim, zebra-on-hover, and basic a11y (native <table>, <th scope>, caption). */
export const Table = forwardRef(TableInner) as <T>(
  props: TableProps<T> & { ref?: ForwardedRef<HTMLDivElement> },
) => ReactElement;
