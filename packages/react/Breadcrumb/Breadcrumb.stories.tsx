import type { Meta, StoryObj } from "@storybook/react";
import { Breadcrumb } from "./Breadcrumb";

const meta: Meta<typeof Breadcrumb> = {
  title: "Primitives/Breadcrumb",
  component: Breadcrumb,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Where this page sits, and the way back up." } } },
};
export default meta;
type Story = StoryObj<typeof Breadcrumb>;

const items = [{ label: "Projects", href: "#projects" }, { label: "Harbour rebrand", href: "#harbour" }, { label: "Signage" }];
export const Default: Story = { render: () => <Breadcrumb items={items} /> };
export const Wrapping: Story = { render: () => <div style={{ inlineSize: 200 }}><Breadcrumb items={items} /></div> };
