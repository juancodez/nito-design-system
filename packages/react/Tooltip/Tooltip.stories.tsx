import type { Meta, StoryObj } from "@storybook/react";
import { IconButton } from "../IconButton/IconButton";
import * as icons from "../internal/storyIcons";
import { Tooltip } from "./Tooltip";

const meta: Meta<typeof Tooltip> = {
  title: "Primitives/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "The words behind an icon-only control, on hover and keyboard focus." } } },
};
export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Default: Story = { render: () => <Tooltip label="Edit project"><IconButton aria-label="Edit project" icon={icons.edit} /></Tooltip> };
export const Sides: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
      {(["right", "bottom", "left", "top"] as const).map((side) => (
        <Tooltip key={side} label={`Opens on the ${side}`} placement={side}><IconButton aria-label={`Opens on the ${side}`} icon={icons.more} /></Tooltip>
      ))}
    </div>
  ),
};
/** Different words from the name are read as a description. */
export const AddsToTheName: Story = { render: () => <Tooltip label="Also removes its 4 files"><IconButton aria-label="Delete project" icon={icons.trash} /></Tooltip> };
