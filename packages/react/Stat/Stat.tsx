import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx";
import styles from "./Stat.module.css";

export interface StatProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** What the number counts. */
  label: ReactNode;
  /** The number, formatted. */
  value: ReactNode;
  /** Change or context under the number. */
  detail?: ReactNode;
}

/** One number worth seeing first, with its name. */
export const Stat = forwardRef<HTMLDivElement, StatProps>(function Stat({ label, value, detail, className, ...rest }, ref) {
  return (
    <div ref={ref} {...rest} data-part="root" className={cx(styles.root, className)}>
      <p data-part="label" className={styles.label}>{label}</p>
      <p data-part="value" className={styles.value}>{value}</p>
      {detail && <div data-part="detail" className={styles.detail}>{detail}</div>}
    </div>
  );
});
