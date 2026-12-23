import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Select, type SelectOption } from "./Select";

const PLANS: SelectOption[] = [
  { value: "free", label: "Free — $0/mo" },
  { value: "pro", label: "Pro — $19/mo" },
  { value: "team", label: "Team — $49/mo" },
  { value: "enterprise", label: "Enterprise — custom" },
];

const COUNTRIES: SelectOption[] = [
  { value: "de", label: "Germany" },
  { value: "es", label: "Spain" },
  { value: "fr", label: "France" },
  { value: "it", label: "Italy" },
  { value: "pt", label: "Portugal" },
  { value: "uk", label: "United Kingdom" },
  { value: "us", label: "United States" },
  { value: "br", label: "Brazil" },
  { value: "ar", label: "Argentina" },
];

const meta: Meta<typeof Select> = {
  title: "Primitives/Select",
  component: Select,
  tags: ["autodocs"],
  args: {
    "aria-label": "Plan",
    options: PLANS,
    placeholder: "Pick a plan",
  },
  argTypes: {
    size:     { control: "inline-radio", options: ["s", "m", "l"] },
    variant:  { control: "inline-radio", options: ["neutral", "danger"] },
    disabled: { control: "boolean" },
    invalid:  { control: "boolean" },
    onChange: { action: "changed" },
  },
  parameters: {
    docs: {
      description: {
        component: [
          "Nito Select — first compound component. Contract: `contracts/components/Select/Select.contract.json`.",
          "Trigger reuses Input's metallic recipe (chrome rim + glass plate). Panel is its own floating glass card.",
          "ARIA combobox + listbox pattern with aria-activedescendant. Keyboard: Space/Enter opens; arrows highlight; Enter commits; Escape or outside-click closes.",
        ].join("\n\n"),
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Select>;

export const Default: Story = {};

export const WithDefault: Story = {
  args: { defaultValue: "pro" },
};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState("free");
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 10, fontFamily: "Outfit, system-ui, sans-serif", color: "var(--nito-text-interactive)" }}>
        <Select aria-label="Plan" options={PLANS} value={value} onChange={setValue} />
        <span style={{ fontSize: 13, color: "var(--nito-text-dim)" }}>Selected: {value}</span>
      </div>
    );
  },
};

export const Long: Story = {
  args: { options: COUNTRIES, placeholder: "Pick country", "aria-label": "Country" },
};

export const WithDisabledOption: Story = {
  args: {
    options: [
      ...PLANS.slice(0, 2),
      { value: "sold-out", label: "Legacy — no longer available", disabled: true },
      ...PLANS.slice(2),
    ],
    placeholder: "Pick plan",
  },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "pro" },
};

export const Invalid: Story = {
  args: { invalid: true, placeholder: "Required — please select", "aria-describedby": "plan-error" },
  render: (args) => (
    <div style={{ display: "inline-flex", flexDirection: "column", gap: 6 }}>
      <Select {...args} />
      <span id="plan-error" style={{ color: "var(--nito-danger-9)", fontSize: 13, fontFamily: "Outfit, system-ui, sans-serif" }}>
        Please select a plan to continue.
      </span>
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Select size="s" aria-label="Small" options={PLANS} placeholder="Small" />
      <Select size="m" aria-label="Medium" options={PLANS} placeholder="Medium" />
      <Select size="l" aria-label="Large" options={PLANS} placeholder="Large" />
    </div>
  ),
};

export const FormRow: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, inlineSize: "min(320px, 100vw - 2rem)" }}>
      <Select aria-label="Country" options={COUNTRIES} placeholder="Choose country" />
      <Select aria-label="Plan" options={PLANS} placeholder="Choose plan" />
    </div>
  ),
};

export const OverImage: Story = {
  globals: { theme: "dark" }, // a dark image needs dark-theme ink for text outside the glass
  parameters: { backgrounds: { default: "image-backdrop" } },
  args: { defaultValue: "pro" },
};
