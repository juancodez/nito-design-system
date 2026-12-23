import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "Primitives/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Read-only status. The word carries the meaning, color supports it." } } },
};
export default meta;
type Story = StoryObj<typeof Badge>;

export const Variants: Story = {
  render: () => <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}><Badge>Draft</Badge><Badge variant="success">Paid</Badge><Badge variant="warning">Due soon</Badge><Badge variant="danger">Overdue</Badge></div>,
};
export const Small: Story = {
  render: () => <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}><Badge size="s">Draft</Badge><Badge size="s" variant="success">Paid</Badge><Badge size="s" variant="warning">Due soon</Badge><Badge size="s" variant="danger">Overdue</Badge></div>,
};
export const WithIcon: Story = {
  render: () => <Badge variant="success" icon={<svg viewBox="0 0 12 12"><path d="m2.5 6.5 2.5 2.5 4.5-5.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>}>Approved</Badge>,
};
