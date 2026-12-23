import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Text } from "../Text/Text";
import { SearchField } from "./SearchField";

const meta: Meta<typeof SearchField> = {
  title: "Primitives/SearchField",
  component: SearchField,
  tags: ["autodocs"],
  args: { "aria-label": "Search clients" },
  parameters: { docs: { description: { component: "Searches or narrows down a list by text." } } },
};
export default meta;
type Story = StoryObj<typeof SearchField>;

const box = { inlineSize: "min(280px, 100vw - 2rem)" };
export const Default: Story = { args: { placeholder: "Acme Corp" } };
export const Filled: Story = { args: { defaultValue: "invoice" } };
export const FiltersAList: Story = {
  render: () => {
    const [text, setText] = useState("");
    const found = ["Acme Corp", "Blue Fig", "Northwind", "Studio Lumen"].filter((c) => c.toLowerCase().includes(text.toLowerCase()));
    return (
      <div style={{ display: "grid", gap: 12, ...box }}>
        <SearchField aria-label="Search clients" value={text} onChange={setText} />
        <Text role="status" dim>{found.length} {found.length === 1 ? "client" : "clients"}</Text>
        {found.map((c) => <Text key={c}>{c}</Text>)}
      </div>
    );
  },
};
export const Disabled: Story = { args: { disabled: true, defaultValue: "invoice" } };
export const Sizes: Story = { render: () => <div style={{ display: "grid", gap: 12, ...box }}>{(["s", "m", "l"] as const).map((s) => <SearchField key={s} size={s} aria-label={`Size ${s}`} defaultValue="invoice" />)}</div> };
