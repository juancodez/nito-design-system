import type { Meta, StoryObj } from "@storybook/react";

import { Skeleton } from "./Skeleton";

const meta: Meta<typeof Skeleton> = {
  title: "Primitives/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Holds the place of content that is loading, in its shape." } } },
};
export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Text: Story = { render: () => <div style={{ inlineSize: 280 }}><Skeleton lines={3} /></div> };
export const Person: Story = { render: () => <div style={{ display: "flex", alignItems: "center", gap: 12, inlineSize: 280 }}><Skeleton shape="circle" style={{ flex: "none" }} /><Skeleton lines={2} /></div> };
export const Box: Story = { render: () => <div style={{ inlineSize: 280 }}><Skeleton shape="box" style={{ blockSize: 120 }} /></div> };
