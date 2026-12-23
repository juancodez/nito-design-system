import type { Meta, StoryObj } from "@storybook/react";
import { FormField } from "../FormField/FormField";
import { MultiSelect } from "./MultiSelect";

const meta: Meta<typeof MultiSelect> = {
  title: "Primitives/MultiSelect",
  component: MultiSelect,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Pick several options from a long list by typing." } } },
};
export default meta;
type Story = StoryObj<typeof MultiSelect>;

const box = { inlineSize: "min(280px, 100vw - 2rem)" };
const SKILLS = ["Accessibility", "Animation", "Branding", "Copywriting", "Front end", "Illustration", "Photography", "Print", "Research", "Strategy", "Übersetzung", "Video"]
  .map((label) => ({ value: label.toLowerCase(), label, disabled: label === "Print" }));
export const Default: Story = { render: () => <div style={box}><FormField label="Skills" hint="As many as you need."><MultiSelect options={SKILLS} placeholder="Type to search" /></FormField></div> };
export const Chosen: Story = { render: () => <div style={box}><FormField label="Skills"><MultiSelect options={SKILLS} defaultValue={["branding", "research", "video"]} /></FormField></div> };
export const Invalid: Story = { render: () => <div style={box}><FormField label="Skills" required error="Choose at least one skill."><MultiSelect options={SKILLS} /></FormField></div> };
export const Disabled: Story = { render: () => <MultiSelect aria-label="Skills" options={SKILLS} defaultValue={["branding", "research"]} disabled /> };
export const Sizes: Story = { render: () => <div style={{ display: "grid", gap: 12, ...box }}>{(["s", "m", "l"] as const).map((s) => <MultiSelect key={s} size={s} aria-label={`Size ${s}`} options={SKILLS} />)}</div> };
