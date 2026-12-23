import type { Meta, StoryObj } from "@storybook/react";

import { Steps } from "./Steps";

const meta: Meta<typeof Steps> = {
  title: "Primitives/Steps",
  component: Steps,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "How far along a fixed sequence someone is." } } },
};
export default meta;
type Story = StoryObj<typeof Steps>;

const items = [{ label: "Brief", description: "What you need" }, { label: "Concepts", description: "Two directions" }, { label: "Changes", description: "Two rounds" }, { label: "Delivery", description: "Final files" }];

export const Horizontal: Story = { render: () => <div style={{ inlineSize: "min(720px, 100vw - 2rem)" }}><Steps items={items} current={2} aria-label="Project progress" /></div> };
export const Vertical: Story = { render: () => <Steps items={items} current={1} orientation="vertical" aria-label="Project progress" /> };
export const AllDone: Story = { render: () => <Steps items={items.map(({ label }) => ({ label }))} current={4} orientation="vertical" aria-label="Project progress" /> };
