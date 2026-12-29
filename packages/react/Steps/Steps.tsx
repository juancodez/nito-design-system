import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx";
import shared from "../internal/shared.module.css";
import styles from "./Steps.module.css";

export interface StepItem {
  /** Name of the step. */
  label: ReactNode;
  /** A line under the name. */
  description?: ReactNode;
}
export interface StepsProps extends Omit<HTMLAttributes<HTMLOListElement>, "children"> {
  /** { label, description? }[] */
  items: StepItem[];
  /** Index of the current step, from 0. */
  current: number;
  /** Direction the parts flow in. */
  orientation?: "horizontal" | "vertical";
  /** Read after a finished step. */
  completedLabel?: string;
}

/** Shows how far along a fixed sequence someone is. */
export const Steps = forwardRef<HTMLOListElement, StepsProps>(function Steps(
  { items, current, orientation = "horizontal", completedLabel = "completed", className, ...rest },
  ref,
) {
  return (
    <ol ref={ref} role="list" {...rest} data-part="root" data-orientation={orientation} className={cx(styles.root, className)}>
      {items.map(({ label, description }, i) => {
        const done = i < current;
        return (
          <li key={i} data-part="step" data-done={done || undefined} aria-current={i === current ? "step" : undefined} className={styles.step}>
            <span data-part="marker" className={styles.marker} aria-hidden="true">
              {done ? <svg aria-hidden="true" viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><path d="m3.5 8.5 3 3 6-7" /></svg> : i + 1}
            </span>
            <span className={styles.text}>
              <span data-part="label" className={styles.label}>{label}</span>
              {done && <span className={shared.hidden}>, {completedLabel}</span>}
              {description && <span data-part="description" className={styles.description}>{description}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
});
