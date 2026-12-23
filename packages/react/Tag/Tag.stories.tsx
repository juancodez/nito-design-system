import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Tag } from "./Tag";

const meta: Meta<typeof Tag> = {
  title: "Primitives/Tag",
  component: Tag,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "A category someone chose, and can take off again." } } },
};
export default meta;
type Story = StoryObj<typeof Tag>;

export const Static: Story = {
  render: () => <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}><Tag>Branding</Tag><Tag>Print</Tag><Tag size="s">Signage</Tag></div>,
};
export const Removable: Story = {
  render: function Removable() {
    const [tags, setTags] = useState(["Branding", "Print", "Signage"]);
    return <div style={{ display: "flex", flexWrap: "wrap", gap: 8, minBlockSize: 32 }}>{tags.map((t) => <Tag key={t} onRemove={() => setTags(tags.filter((x) => x !== t))}>{t}</Tag>)}</div>;
  },
};
export const SmallRemovable: Story = { render: () => <Tag size="s" onRemove={() => {}}>Owner: Yuki</Tag> };
export const LongLabel: Story = { render: () => <div style={{ inlineSize: 180 }}><Tag onRemove={() => {}}>Environmental graphics and wayfinding</Tag></div> };
