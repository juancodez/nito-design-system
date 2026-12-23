import { forwardRef, useState, type HTMLAttributes } from "react";
import { cx } from "../internal/cx";
import styles from "./Avatar.module.css";

export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  name: string;
  src?: string;
  size?: "xs" | "s" | "m" | "l" | "xl";
  /** The name is already written next to it. */
  decorative?: boolean;
}

const initialsOf = (name: string) => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  // Array.from keeps letters outside the basic plane whole.
  return [words[0], words.length > 1 && words[words.length - 1]].map((w) => (w ? Array.from(w)[0] : "")).join("").toLocaleUpperCase();
};

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { name, src, size = "m", decorative = false, className, ...rest },
  ref,
) {
  // Remembers which address failed, so a new src gets its own chance.
  const [failed, setFailed] = useState<string>();
  const naming = decorative ? { "aria-hidden": true } : { role: "img", "aria-label": name };
  return (
    <span ref={ref} {...rest} {...naming} data-part="root" data-size={size} className={cx(styles.root, className)}>
      {src && src !== failed
        ? <img data-part="image" className={styles.image} src={src} alt="" onError={() => setFailed(src)} />
        : <span data-part="initials" aria-hidden="true">{initialsOf(name)}</span>}
    </span>
  );
});
