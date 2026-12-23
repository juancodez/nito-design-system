import type { Meta, StoryObj } from "@storybook/react";
import * as icons from "../internal/storyIcons";
import { NavItem, NavList } from "./NavList";

const meta: Meta<typeof NavList> = {
  title: "Primitives/NavList",
  component: NavList,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "The places someone can go, with the current one marked." } } },
};
export default meta;
type Story = StoryObj<typeof NavList>;

export const Vertical: Story = {
  render: () => (
    <div style={{ inlineSize: 220 }}>
      <NavList aria-label="Main">
        <NavItem href="#projects" icon={icons.folder} current>Projects</NavItem>
        <NavItem href="#invoices" icon={icons.receipt} count={2}>Invoices</NavItem>
        <NavItem href="#settings" icon={icons.gear}>Settings</NavItem>
      </NavList>
    </div>
  ),
};
export const Horizontal: Story = {
  render: () => (
    <NavList aria-label="Main" orientation="horizontal">
      <NavItem href="#a" current>Projects</NavItem>
      <NavItem href="#b">Invoices</NavItem>
      <NavItem href="#c">Files</NavItem>
    </NavList>
  ),
};
