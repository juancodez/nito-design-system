import type { Meta, StoryObj } from "@storybook/react";

import { Heading } from "./Heading";

const meta: Meta<typeof Heading> = {
  title: "Primitives/Heading",
  component: Heading,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "A title, with its level and its size chosen separately." } } },
};
export default meta;
type Story = StoryObj<typeof Heading>;

export const Levels: Story = { render: () => <div style={{ display: "grid", gap: 12 }}><Heading level={1}>Projects</Heading><Heading level={2}>In progress</Heading><Heading level={3}>Lumen</Heading><Heading level={4}>Files</Heading></div> };
export const SizeApartFromLevel: Story = { render: () => <Heading level={2} size="xl">A second level that looks like a first</Heading> };
