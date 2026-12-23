import type { Meta, StoryObj } from "@storybook/react";
import { FormField } from "../FormField/FormField";
import { Combobox } from "./Combobox";

const meta: Meta<typeof Combobox> = {
  title: "Primitives/Combobox",
  component: Combobox,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Pick one option from a long list by typing part of its name." } } },
};
export default meta;
type Story = StoryObj<typeof Combobox>;

const CITIES = ["Amsterdam", "Berlin", "Bogotá", "Buenos Aires", "Chicago", "Hamburg", "København", "Lima", "Madrid", "México", "München", "Oslo", "Paris", "Quito", "São Paulo", "Wien", "Zürich"]
  .map((label) => ({ value: label.toLowerCase(), label, disabled: label === "Oslo" }));
const box = { inlineSize: "min(280px, 100vw - 2rem)" };

export const Default: Story = { render: () => <div style={box}><FormField label="City" hint="Accents are optional."><Combobox options={CITIES} placeholder="Type to search" /></FormField></div> };
export const Chosen: Story = { render: () => <div style={box}><FormField label="City"><Combobox options={CITIES} defaultValue="berlin" /></FormField></div> };
export const Invalid: Story = { render: () => <div style={box}><FormField label="City" required error="Choose a city from the list."><Combobox options={CITIES} emptyLabel="No city with that name" /></FormField></div> };
export const NothingToChoose: Story = { render: () => <Combobox aria-label="Client" options={[]} emptyLabel="No clients yet" /> };
export const Disabled: Story = { render: () => <Combobox aria-label="City" options={CITIES} defaultValue="berlin" disabled /> };
export const Sizes: Story = { render: () => <div style={{ display: "grid", gap: 12, ...box }}>{(["s", "m", "l"] as const).map((s) => <Combobox key={s} size={s} aria-label={`City, size ${s}`} options={CITIES} defaultValue="lima" />)}</div> };
