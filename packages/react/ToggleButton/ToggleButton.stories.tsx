import type { Meta, StoryObj } from "@storybook/react";
import { grid, list } from "../internal/storyIcons";
import { ToggleButton } from "./ToggleButton";

const meta: Meta<typeof ToggleButton> = {
  title: "Primitives/ToggleButton",
  component: ToggleButton,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Switches a tool or a view option on and off." } } },
};
export default meta;
type Story = StoryObj<typeof ToggleButton>;

const row = { display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" } as const;
export const Default: Story = { args: { children: "Show grid", icon: grid } };
export const Pressed: Story = { args: { children: "Show grid", icon: grid, defaultPressed: true } };
export const IconOnly: Story = { render: () => <div style={row}><ToggleButton aria-label="Show as grid" icon={grid} defaultPressed /><ToggleButton aria-label="Show as list" icon={list} /></div> };
export const Sizes: Story = { render: () => <div style={row}>{(["s", "m", "l"] as const).map((s) => <ToggleButton key={s} size={s} defaultPressed>Size {s}</ToggleButton>)}</div> };
export const Disabled: Story = { render: () => <div style={row}><ToggleButton disabled icon={grid}>Show grid</ToggleButton><ToggleButton disabled defaultPressed>Snap</ToggleButton></div> };
