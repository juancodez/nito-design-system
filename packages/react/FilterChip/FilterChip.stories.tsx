import type { Meta, StoryObj } from "@storybook/react";

import { FilterChip } from "./FilterChip";

const meta: Meta<typeof FilterChip> = {
  title: "Primitives/FilterChip",
  component: FilterChip,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Turns one filter of a list on or off." } } },
};
export default meta;
type Story = StoryObj<typeof FilterChip>;

const row = { display: "flex", flexWrap: "wrap", gap: 8 } as const;
export const Default: Story = { render: () => <div role="group" aria-label="Status" style={row}><FilterChip defaultPressed count={4}>In progress</FilterChip><FilterChip count={2}>Waiting for you</FilterChip><FilterChip count={9}>Done</FilterChip></div> };
export const Small: Story = { render: () => <div role="group" aria-label="Type" style={row}><FilterChip size="s">Print</FilterChip><FilterChip size="s" defaultPressed>Web</FilterChip></div> };
export const Disabled: Story = { render: () => <FilterChip disabled count={0}>Overdue</FilterChip> };
