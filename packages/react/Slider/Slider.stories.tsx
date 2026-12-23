import type { Meta, StoryObj } from "@storybook/react";
import { FormField } from "../FormField/FormField";
import { Slider } from "./Slider";

const meta: Meta<typeof Slider> = {
  title: "Primitives/Slider",
  component: Slider,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Sets a number where the rough position matters more than the exact value." } } },
};
export default meta;
type Story = StoryObj<typeof Slider>;

const box = { inlineSize: "min(360px, 100vw - 2rem)" };
export const Default: Story = { render: () => <div style={box}><FormField label="Budget" hint="You can change this later."><Slider min={500} max={10000} step={500} defaultValue={4000} formatValue={(n) => `€${n.toLocaleString("en")}`} /></FormField></div> };
export const Bare: Story = { render: () => <div style={box}><Slider aria-label="Volume" defaultValue={30} /></div> };
export const Ends: Story = { render: () => <div style={{ display: "grid", ...box }}><Slider aria-label="Empty" defaultValue={0} /><Slider aria-label="Full" defaultValue={100} /></div> };
export const Invalid: Story = { render: () => <div style={box}><FormField label="Budget" error="Choose at least 2."><Slider max={10} defaultValue={1} /></FormField></div> };
export const Disabled: Story = { render: () => <div style={box}><Slider aria-label="Volume" defaultValue={60} disabled /></div> };
