import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { DatePicker } from "./DatePicker";

const meta: Meta<typeof DatePicker> = {
  title: "Primitives/DatePicker",
  component: DatePicker,
  tags: ["autodocs"],
  args: { "aria-label": "Date" },
  argTypes: {
    size:    { control: "inline-radio", options: ["s", "m", "l"] },
    variant: { control: "inline-radio", options: ["neutral", "danger"] },
    disabled:{ control: "boolean" },
    invalid: { control: "boolean" },
  },
  parameters: {
    docs: { description: { component: "Nito DatePicker — pure React calendar, no deps. Monday-first week, selected = gold tile." }},
  },
};
export default meta;
type Story = StoryObj<typeof DatePicker>;

export const Default: Story = {};

export const WithValue: Story = {
  args: { defaultValue: new Date(2026, 11, 20) },
};

export const Controlled: Story = {
  render: () => {
    const [d, setD] = useState<Date | null>(null);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 10, fontFamily: "Outfit, system-ui, sans-serif", color: "var(--nito-text-interactive)" }}>
        <DatePicker aria-label="Travel date" value={d} onChange={setD} />
        <span style={{ fontSize: 13, color: "var(--nito-text-dim)" }}>Selected: {d ? d.toDateString() : "none"}</span>
      </div>
    );
  },
};

export const WithMinMax: Story = {
  args: { minDate: new Date(2026, 11, 1), maxDate: new Date(2027, 0, 15), placeholder: "Dec 1 – Jan 15" },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: new Date() },
};

export const Invalid: Story = {
  args: { invalid: true, placeholder: "Please select" },
};

export const OverImage: Story = {
  globals: { theme: "dark" }, // a dark image needs dark-theme ink for text outside the glass
  parameters: { backgrounds: { default: "image-backdrop" } },
  args: { defaultValue: new Date() },
};

export const SundayFirstGerman: Story = { args: { locale: "de-DE", weekStartsOn: 0, defaultValue: new Date(2026, 11, 20) } };
