import type { Meta, StoryObj } from "@storybook/react";
import { IconButton } from "../IconButton/IconButton";
import { Button } from "../Button/Button";
import * as icons from "../internal/storyIcons";
import { Menu, MenuItem, MenuSeparator } from "./Menu";

const meta: Meta<typeof Menu> = {
  title: "Primitives/Menu",
  component: Menu,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "A short list of actions behind one button." } } },
};
export default meta;
type Story = StoryObj<typeof Menu>;

export const Default: Story = {
  render: () => (
    <Menu trigger={<IconButton aria-label="Project actions" icon={icons.more} />}>
      <MenuItem icon={icons.edit} onPress={() => {}}>Rename</MenuItem>
      <MenuItem icon={icons.folder} href="#files">Show files</MenuItem>
      <MenuItem icon={icons.receipt} disabled>Create invoice</MenuItem>
      <MenuSeparator />
      <MenuItem icon={icons.trash} variant="danger" onPress={() => {}}>Delete project</MenuItem>
    </Menu>
  ),
};
export const TextOnly: Story = {
  render: () => (
    <Menu trigger={<Button hierarchy="secondary">Export</Button>} placement="bottom-end">
      <MenuItem>As PDF</MenuItem>
      <MenuItem>As spreadsheet</MenuItem>
      <MenuItem>Print</MenuItem>
    </Menu>
  ),
};
