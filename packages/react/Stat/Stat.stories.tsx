import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "../Card/Card";
import { Stat } from "./Stat";

const meta: Meta<typeof Stat> = {
  title: "Primitives/Stat",
  component: Stat,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "One number worth seeing first, with its name." } } },
};
export default meta;
type Story = StoryObj<typeof Stat>;

export const Default: Story = { render: () => <Stat label="Open invoices" value="€2,400" detail="2 due this week" /> };
export const InCards: Story = { render: () => <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}><Card><Stat label="Projects" value={6} detail="1 more than last month" /></Card><Card><Stat label="Files to approve" value={3} /></Card></div> };
