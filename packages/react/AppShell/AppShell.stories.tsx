import type { Meta, StoryObj } from "@storybook/react";
import { Avatar } from "../Avatar/Avatar";
import { Heading } from "../Heading/Heading";
import { NavItem, NavList } from "../NavList/NavList";
import { Text } from "../Text/Text";
import * as icons from "../internal/storyIcons";
import { AppShell } from "./AppShell";

const meta: Meta<typeof AppShell> = {
  title: "Primitives/AppShell",
  component: AppShell,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen", docs: { description: { component: "The frame of a product: name, navigation, account and the page itself." } } },
};
export default meta;
type Story = StoryObj<typeof AppShell>;

const nav = (
  <NavList aria-label="Main">
    <NavItem href="#projects" icon={icons.folder} current>Projects</NavItem>
    <NavItem href="#invoices" icon={icons.receipt} count={2}>Invoices</NavItem>
    <NavItem href="#settings" icon={icons.gear}>Settings</NavItem>
  </NavList>
);
const page = <><Heading level={1}>Projects</Heading><Text dim>Everything we are making for you.</Text></>;

/** A sidebar; below 60rem it becomes a bar on top. */
export const Sidebar: Story = { render: () => <AppShell brand="Marea" nav={nav} actions={<Avatar name="Ana Ruiz" size="s" />}>{page}</AppShell> };
export const TopBar: Story = { render: () => <AppShell placement="top" brand="Marea" nav={nav} actions={<Avatar name="Ana Ruiz" size="s" />}>{page}</AppShell> };
