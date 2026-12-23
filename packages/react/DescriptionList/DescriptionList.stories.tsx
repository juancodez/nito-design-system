import type { Meta, StoryObj } from "@storybook/react";

import { DescriptionList } from "./DescriptionList";

const meta: Meta<typeof DescriptionList> = {
  title: "Primitives/DescriptionList",
  component: DescriptionList,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "The facts about one thing: names with values." } } },
};
export default meta;
type Story = StoryObj<typeof DescriptionList>;

const items = [{ term: "Client", description: "Marea Studio" }, { term: "Started", description: "4 November 2026" }, { term: "Budget", description: "€4,000" }];
export const Vertical: Story = { render: () => <DescriptionList items={items} /> };
export const Horizontal: Story = { render: () => <div style={{ inlineSize: "min(360px, 100vw - 2rem)" }}><DescriptionList items={items} orientation="horizontal" /></div> };
