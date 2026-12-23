import { useState } from "react";
import { LinkProvider } from "../internal/anchor";
import type { Meta, StoryObj } from "@storybook/react";
import { Link } from "./Link";

const meta: Meta<typeof Link> = {
  title: "Primitives/Link",
  component: Link,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Goes to an address. Quiet by default; primary and secondary wear the Button rim." } } },
};
export default meta;
type Story = StoryObj<typeof Link>;

export const InText: Story = {
  render: () => <p style={{ maxInlineSize: 420, lineHeight: 1.5 }}>Every component has a contract. <Link href="#contracts">Read the contracts</Link> before you change one, or see how <Link href="https://www.w3.org/TR/WCAG22/" external>WCAG 2.2</Link> defines contrast.</p>,
};
export const Hierarchies: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
      <Link href="#a">Changelog</Link>
      <Link href="#b" hierarchy="secondary">Browse components</Link>
      <Link href="#c" hierarchy="primary">Get started</Link>
    </div>
  ),
};
export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
      {(["s", "m", "l"] as const).map((size) => <Link key={size} href="#x" hierarchy="secondary" size={size} external>Open report</Link>)}
    </div>
  ),
};

/** A router draws the link, so the page does not reload. Works for Card, Breadcrumb, NavItem and MenuItem too. */
export const WithRouter: Story = {
  render: function WithRouter() {
    const [path, setPath] = useState("/projects");
    return (
      <LinkProvider render={({ href = "", onClick, ...rest }) => <a href={href} {...rest} onClick={(e) => { onClick?.(e); e.preventDefault(); setPath(href); }} />}>
        <p>You are at {path}. Go to <Link href="/invoices">invoices</Link>.</p>
      </LinkProvider>
    );
  },
};
