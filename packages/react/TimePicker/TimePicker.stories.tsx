import type { Meta, StoryObj } from "@storybook/react";
import { FormField } from "../FormField/FormField";
import { TimePicker } from "./TimePicker";

const meta: Meta<typeof TimePicker> = {
  title: "Primitives/TimePicker",
  component: TimePicker,
  tags: ["autodocs"],
  args: { "aria-label": "Time" },
  parameters: { docs: { description: { component: "Pick a time of day." } } },
};
export default meta;
type Story = StoryObj<typeof TimePicker>;

const box = { inlineSize: "min(280px, 100vw - 2rem)" };
export const Default: Story = { render: () => <div style={box}><FormField label="Call us at" hint="Berlin time."><TimePicker min="09:00" max="17:00" locale="en-GB" /></FormField></div> };
export const Chosen: Story = { args: { defaultValue: "14:30", locale: "en-US" } };
export const QuarterHours: Story = { args: { step: 15, min: "08:00", max: "12:00", locale: "de-DE" } };
export const Invalid: Story = { render: () => <div style={box}><FormField label="Start" required error="Choose when it starts."><TimePicker /></FormField></div> };
export const Disabled: Story = { args: { disabled: true, defaultValue: "09:00", locale: "en-GB" } };
export const Sizes: Story = { render: () => <div style={{ display: "grid", gap: 12, ...box }}>{(["s", "m", "l"] as const).map((s) => <TimePicker key={s} size={s} aria-label={`Size ${s}`} defaultValue="09:00" locale="en-GB" />)}</div> };
