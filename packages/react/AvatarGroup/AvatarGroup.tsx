import { forwardRef, type HTMLAttributes } from "react";
import { Avatar } from "../Avatar/Avatar";
import avatar from "../Avatar/Avatar.module.css";
import { cx } from "../internal/cx";
import shared from "../internal/shared.module.css";
import styles from "./AvatarGroup.module.css";

export interface AvatarGroupProps extends Omit<HTMLAttributes<HTMLUListElement>, "children"> {
  /** { name, src? }[] */
  people: { name: string; src?: string }[];
  /** How many to show before counting. */
  max?: number;
  /** Physical size. */
  size?: "s" | "m" | "l";
}

/** Shows who is part of something, in little space. */
export const AvatarGroup = forwardRef<HTMLUListElement, AvatarGroupProps>(function AvatarGroup({ people, max = 4, size = "m", className, ...rest }, ref) {
  // A count of one would take the place of the person it hides.
  const shown = people.length <= max + 1 ? people : people.slice(0, max);
  const hidden = people.slice(shown.length);
  return (
    <ul ref={ref} role="list" {...rest} data-part="root" data-size={size} className={cx(styles.root, className)}>
      {shown.map((p, i) => <li key={`${i}-${p.name}`} className={styles.person}><Avatar name={p.name} src={p.src} size={size} /></li>)}
      {hidden.length > 0 && (
        <li data-part="rest" className={styles.person}>
          <span data-size={size} className={avatar.root} aria-hidden="true">+{hidden.length}</span>
          <span className={shared.hidden}>{hidden.map((p) => p.name).join(", ")}</span>
        </li>
      )}
    </ul>
  );
});
