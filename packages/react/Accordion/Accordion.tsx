import { createContext, forwardRef, useContext, useId, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../internal/cx";
import shared from "../internal/shared.module.css";
import styles from "./Accordion.module.css";

type HeadingLevel = 2 | 3 | 4 | 5 | 6;
const AccordionContext = createContext<{ group?: string; headingLevel: HeadingLevel }>({ headingLevel: 3 });

export interface AccordionProps extends HTMLAttributes<HTMLDivElement> {
  /** Opening one item closes the others. */
  exclusive?: boolean;
  /** Match the surrounding document outline. */
  headingLevel?: HeadingLevel;
  /** AccordionItems in Accordion; the revealed content in AccordionItem. */
  children: ReactNode;
}

/** Lets people open only the parts they need, when most will need few of them. */
export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(function Accordion(
  { exclusive = false, headingLevel = 3, children, className, ...rest },
  ref,
) {
  const group = useId();
  return (
    <AccordionContext.Provider value={{ group: exclusive ? group : undefined, headingLevel }}>
      <div ref={ref} {...rest} data-part="root" className={cx(shared.surface, styles.root, className)}>{children}</div>
    </AccordionContext.Provider>
  );
});

export interface AccordionItemProps {
  /** The heading that opens and closes the section. */
  title: ReactNode;
  /** Open to begin with. */
  defaultOpen?: boolean;
  /** What the section holds. */
  children: ReactNode;
}

/** One heading that opens and closes its content. */
export function AccordionItem({ title, defaultOpen = false, children }: AccordionItemProps) {
  const { group, headingLevel } = useContext(AccordionContext);
  const Heading = `h${headingLevel}` as "h3";
  // `name` makes the browser keep one item open; React 18's types do not list it yet.
  const exclusive = group ? { name: group } : {};
  return (
    <details data-part="item" className={styles.item} open={defaultOpen} {...exclusive}>
      <summary data-part="trigger" className={styles.trigger}>
        <Heading data-part="title" className={styles.title}>{title}</Heading>
        <svg data-part="marker" className={styles.marker} viewBox="0 0 16 16" width="1em" height="1em" aria-hidden="true">
          <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <div data-part="content" className={styles.content}>{children}</div>
    </details>
  );
}
