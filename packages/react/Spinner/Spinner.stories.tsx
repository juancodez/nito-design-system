import type { Meta, StoryObj } from "@storybook/react";
import { Spinner } from "./Spinner";

const meta: Meta<typeof Spinner> = {
  title: "Primitives/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Something is coming and nobody knows when." } } },
};
export default meta;
type Story = StoryObj<typeof Spinner>;

export const Sizes: Story = {
  render: () => <div style={{ display: "flex", gap: 24, alignItems: "center" }}><Spinner size="s" label="Loading comments" /><Spinner label="Loading invoices" /><Spinner size="l" label="Loading project" /></div>,
};
