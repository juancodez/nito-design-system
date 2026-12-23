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
  key: string;
  header: ReactNode;
  cell: (row: T, rowIndex: number) => ReactNode;
  align?: "start" | "center" | "end";
  width?: string;
}

export interface TableProps<T> {
  columns: TableColumn<T>[];
  rows: T[];
  rowKey: (row: T, index: number) => string | number;
  caption?: ReactNode;
  size?: Size;
  stickyHeader?: boolean;
  onRowClick?: (row: T, index: number) => void;
  emptyMessage?: ReactNode;
  className?: string;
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

  return (
    <div
      ref={ref}
      data-part="root"
      data-size={size}
      className={[styles.root, className].filter(Boolean).join(" ")}
    >
      <div
        ref={scrollerRef}
        data-part="scroller"
        className={styles.scroller}
        {...(scrolls && { tabIndex: 0, role: "region", ...name })}
      >
      <table className={styles.table} aria-label={ariaLabel}>
        {caption && <caption id={captionId} className={styles.caption}>{caption}</caption>}
        <thead data-part="head" data-sticky={stickyHeader || undefined} className={styles.head}>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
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
        <tbody data-part="body" className={styles.body}>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className={styles.empty}>{emptyMessage}</td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr
                key={rowKey(row, i)}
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
                    data-part="cell"
                    data-align={col.align || "start"}
                    className={styles.td}
                  >
                    {col.cell(row, i)}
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

export const Table = forwardRef(TableInner) as <T>(
  props: TableProps<T> & { ref?: ForwardedRef<HTMLDivElement> },
) => ReactElement;
