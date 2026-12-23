import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../Button/Button";
import { IconButton } from "../IconButton/IconButton";
import { ToggleButton } from "../ToggleButton/ToggleButton";
import { edit, folder, grid, list, trash } from "../internal/storyIcons";
import { Toolbar, ToolbarSeparator } from "./Toolbar";

const meta: Meta<typeof Toolbar> = {
  title: "Primitives/Toolbar",
  component: Toolbar,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Groups the tools for one thing into a single Tab stop." } } },
};
export default meta;
type Story = StoryObj<typeof Toolbar>;

const tools = (
  <>
    <ToggleButton aria-label="Show as grid" icon={grid} defaultPressed />
    <ToggleButton aria-label="Show as list" icon={list} />
    <ToolbarSeparator />
    <IconButton aria-label="Rename" icon={edit} />
    <IconButton aria-label="Archive" icon={folder} disabled />
    <IconButton aria-label="Delete" icon={trash} />
  </>
);
export const Horizontal: Story = { render: () => <Toolbar aria-label="Files">{tools}</Toolbar> };
export const Vertical: Story = { render: () => <Toolbar aria-label="Files" orientation="vertical">{tools}</Toolbar> };
export const WithText: Story = { render: () => <Toolbar aria-label="Text formatting"><ToggleButton>Bold</ToggleButton><ToggleButton defaultPressed>Italic</ToggleButton><ToolbarSeparator /><Button hierarchy="tertiary">Clear</Button></Toolbar> };
