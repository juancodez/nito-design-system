import type { Meta, StoryObj } from "@storybook/react";
import { FormField } from "../FormField/FormField";
import { NumberInput } from "./NumberInput";

const meta: Meta<typeof NumberInput> = {
  title: "Primitives/NumberInput",
  component: NumberInput,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Sets an exact number by typing or in steps." } } },
};
export default meta;
type Story = StoryObj<typeof NumberInput>;

const box = { inlineSize: "min(280px, 100vw - 2rem)" };
export const Default: Story = { render: () => <div style={box}><FormField label="Hours per week" hint="Between 1 and 40."><NumberInput defaultValue={8} min={1} max={40} /></FormField></div> };
export const Decimals: Story = { args: { defaultValue: 1.5, step: 0.1, min: 0, "aria-label": "Tax rate in percent" } };
export const Empty: Story = { args: { "aria-label": "Quantity", min: 1 } };
export const Invalid: Story = { render: () => <div style={box}><FormField label="Hours per week" error="Enter how many hours you need."><NumberInput min={1} max={40} /></FormField></div> };
export const Disabled: Story = { args: { "aria-label": "Quantity", defaultValue: 2, disabled: true } };
export const Sizes: Story = { render: () => <div style={{ display: "grid", gap: 12, ...box }}>{(["s", "m", "l"] as const).map((s) => <NumberInput key={s} size={s} aria-label={`Size ${s}`} defaultValue={3} />)}</div> };
