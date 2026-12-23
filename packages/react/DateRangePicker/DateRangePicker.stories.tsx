import type { Meta, StoryObj } from "@storybook/react";
import { FormField } from "../FormField/FormField";
import { DateRangePicker } from "./DateRangePicker";

const meta: Meta<typeof DateRangePicker> = {
  title: "Primitives/DateRangePicker",
  component: DateRangePicker,
  tags: ["autodocs"],
  args: { "aria-label": "Dates" },
  parameters: { docs: { description: { component: "Pick a first and a last day." } } },
};
export default meta;
type Story = StoryObj<typeof DateRangePicker>;

const box = { inlineSize: "min(280px, 100vw - 2rem)" };
const holidays = { start: new Date(2026, 11, 21), end: new Date(2026, 11, 29) };
export const Default: Story = { args: {} };
export const Chosen: Story = { args: { defaultValue: holidays, locale: "en" } };
export const German: Story = { args: { defaultValue: holidays, locale: "de-DE" } };
export const Limited: Story = { args: { defaultValue: holidays, minDate: new Date(2026, 11, 10), maxDate: new Date(2027, 0, 15), locale: "en" } };
export const InFormField: Story = { render: () => <div style={box}><FormField label="Time off" required error="Choose when you are away."><DateRangePicker /></FormField></div> };
export const Disabled: Story = { args: { disabled: true, defaultValue: holidays } };
export const Sizes: Story = { render: () => <div style={{ display: "grid", gap: 12, ...box }}>{(["s", "m", "l"] as const).map((s) => <DateRangePicker key={s} size={s} aria-label={`Size ${s}`} defaultValue={holidays} />)}</div> };
