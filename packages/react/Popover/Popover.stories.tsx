import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Button } from "../Button/Button";
import { IconButton } from "../IconButton/IconButton";
import { FormField } from "../FormField/FormField";
import { Input } from "../Input/Input";
import * as icons from "../internal/storyIcons";
import { Popover } from "./Popover";

const meta: Meta<typeof Popover> = {
  title: "Primitives/Popover",
  component: Popover,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "A few controls or a short explanation next to the button that opens it." } } },
};
export default meta;
type Story = StoryObj<typeof Popover>;

export const Default: Story = {
  render: function Default() {
    const [open, setOpen] = useState(false);
    return (
      <Popover trigger={<Button hierarchy="secondary">Rename</Button>} title="Rename project" open={open} onOpenChange={setOpen}>
        <div style={{ display: "grid", gap: 12 }}>
          <FormField label="Name"><Input defaultValue="Lumen" /></FormField>
          <div><Button size="s" onPress={() => setOpen(false)}>Save name</Button></div>
        </div>
      </Popover>
    );
  },
};
export const TextOnly: Story = {
  render: () => <Popover trigger={<IconButton aria-label="About review rounds" icon={icons.more} />} aria-label="About review rounds" placement="bottom">Each project includes two rounds of changes. More rounds are billed by the hour.</Popover>,
};
/** Stays with its button while the page scrolls, and is not cut off by the box. */
export const InScrollingBox: Story = {
  render: () => (
    <div tabIndex={0} role="region" aria-label="Scrolling box" style={{ blockSize: 160, inlineSize: 220, overflow: "auto" }}>
      <div style={{ blockSize: 400, paddingBlockStart: 60 }}>
        <Popover trigger={<Button hierarchy="secondary">Details</Button>} title="Details">Follows the button.</Popover>
      </div>
    </div>
  ),
};
