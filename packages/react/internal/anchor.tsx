import { createContext, forwardRef, useContext, type AnchorHTMLAttributes, type ReactElement, type ReactNode, type Ref } from "react";

export type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & { ref?: Ref<HTMLAnchorElement> };
const LinkContext = createContext<((props: AnchorProps) => ReactElement) | null>(null);

export interface LinkProviderProps {
  /** Draws one link with the router's own component. */
  render: (props: AnchorProps) => ReactElement;
  /** The product. */
  children: ReactNode;
}

/** Lets a router draw every link in Nito (Link, Card, Breadcrumb, NavItem, MenuItem), so moving between
 *  pages does not reload: `<LinkProvider render={({ href = "", ...p }) => <RouterLink to={href} {...p} />}>`. */
export function LinkProvider({ render, children }: LinkProviderProps) {
  return <LinkContext.Provider value={render}>{children}</LinkContext.Provider>;
}

/** A plain `<a>`, unless a LinkProvider says otherwise. */
export const Anchor = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement>>(function Anchor(props, ref) {
  const render = useContext(LinkContext);
  return render ? render({ ...props, ref }) : <a ref={ref} {...props} />;
});
