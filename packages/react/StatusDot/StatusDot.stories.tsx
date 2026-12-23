import type { Meta, StoryObj } from "@storybook/react";

import { StatusDot } from "./StatusDot";

const meta: Meta<typeof StatusDot> = {
  title: "Primitives/StatusDot",
  component: StatusDot,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "The state of something in a dense list: a dot and a word." } } },
};
export default meta;
type Story = StoryObj<typeof StatusDot>;

export const Variants: Story = { render: () => <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}><StatusDot>Draft</StatusDot><StatusDot variant="success">Paid</StatusDot><StatusDot variant="warning">Due soon</StatusDot><StatusDot variant="danger">Overdue</StatusDot></div> };
