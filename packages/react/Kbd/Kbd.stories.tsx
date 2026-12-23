import type { Meta, StoryObj } from "@storybook/react";
import { Text } from "../Text/Text";
import { Kbd } from "./Kbd";

const meta: Meta<typeof Kbd> = {
  title: "Primitives/Kbd",
  component: Kbd,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "A key to press." } } },
};
export default meta;
type Story = StoryObj<typeof Kbd>;

export const Default: Story = { render: () => <Kbd>Esc</Kbd> };
export const Shortcut: Story = { render: () => <Text>Press <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd> to search.</Text> };
