import type { Meta, StoryObj } from "@storybook/react";

import { Text } from "./Text";

const meta: Meta<typeof Text> = {
  title: "Primitives/Text",
  component: Text,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Running text in Nito's type scale." } } },
};
export default meta;
type Story = StoryObj<typeof Text>;

export const Sizes: Story = { render: () => <div style={{ display: "grid", gap: 12, maxInlineSize: "min(480px, 100vw - 2rem)" }}><Text size="l">Large, for the line under a title.</Text><Text>Medium, for everything people read.</Text><Text size="s">Small, for notes and details.</Text><Text size="xs">Extra small, for captions.</Text></div> };
export const Dim: Story = { render: () => <Text dim>Supporting text keeps a contrast of 7:1.</Text> };
export const Strong: Story = { render: () => <Text strong>Signage for Lumen</Text> };
export const Truncated: Story = { render: () => <div style={{ inlineSize: 180 }}><Text truncate>Environmental graphics and wayfinding</Text></div> };
