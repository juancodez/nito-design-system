import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Checkbox } from "./Checkbox";

const meta: Meta<typeof Checkbox> = {
  title: "Primitives/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  args: { children: "Remember me on this device" },
  argTypes: {
    size:     { control: "inline-radio", options: ["s", "m", "l"] },
    variant:  { control: "inline-radio", options: ["neutral", "danger"] },
    disabled: { control: "boolean" },
    invalid:  { control: "boolean" },
    mixed:    { control: "boolean" },
    onChange: { action: "changed" },
  },
  parameters: {
    docs: {
      description: {
        component: [
          "Nito Checkbox — tri-state selection. Contract: `contracts/components/Checkbox/Checkbox.contract.json`.",
          "**Gold metallic rim when checked** — reinforces 'ON' (unlike Input which keeps chrome on focus).",
          "**Mixed state is visual only** — set programmatically for parent checkboxes summarizing children. Clicking a mixed checkbox resolves to checked.",
          "Native `<label>` wraps the input — clicking label or box both toggle. No htmlFor plumbing needed.",
        ].join("\n\n"),
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Unchecked: Story = {};

export const Checked: Story = {
  args: { defaultChecked: true },
};

export const Mixed: Story = {
  args: { mixed: true, children: "12 of 24 selected" },
};

export const Disabled: Story = {
  args: { disabled: true, children: "Unavailable option" },
};

export const DisabledChecked: Story = {
  args: { disabled: true, defaultChecked: true, children: "Locked in" },
};

export const Invalid: Story = {
  args: { invalid: true, children: "I agree to the terms", "aria-describedby": "tos-error" },
  render: (args) => (
    <div style={{ display: "inline-flex", flexDirection: "column", gap: 6 }}>
      <Checkbox {...args} />
      <span id="tos-error" style={{ color: "var(--nito-danger-9)", fontSize: 13, fontFamily: "Outfit, system-ui, sans-serif" }}>
        You must accept the terms to continue.
      </span>
    </div>
  ),
};

export const DangerConsent: Story = {
  args: { variant: "danger", children: "Yes, permanently delete all my data" },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <Checkbox size="s" defaultChecked>Small checkbox</Checkbox>
      <Checkbox size="m" defaultChecked>Medium checkbox</Checkbox>
      <Checkbox size="l" defaultChecked>Large checkbox</Checkbox>
    </div>
  ),
};

export const InteractiveTriState: Story = {
  render: () => {
    const [state, setState] = useState<"unchecked" | "checked" | "mixed">("mixed");
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <Checkbox
          mixed={state === "mixed"}
          checked={state === "checked"}
          onChange={(next) => setState(next ? "checked" : "unchecked")}
        >
          Parent (current state: {state})
        </Checkbox>
        <div style={{ paddingLeft: 24, display: "flex", flexDirection: "column", gap: 8 }}>
          <Checkbox defaultChecked>Child 1</Checkbox>
          <Checkbox>Child 2</Checkbox>
          <Checkbox defaultChecked>Child 3</Checkbox>
        </div>
      </div>
    );
  },
  parameters: { docs: { description: { story: "Parent checkbox showing mixed (summary of children). Clicking parent resolves to all-checked." } } },
};

export const FormRow: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, inlineSize: "min(320px, 100vw - 2rem)" }}>
      <Checkbox defaultChecked>Remember me on this device</Checkbox>
      <Checkbox>Send me product updates (weekly)</Checkbox>
      <Checkbox required>I agree to the Terms and Privacy Policy</Checkbox>
    </div>
  ),
};

export const OverImage: Story = {
  globals: { theme: "dark" }, // a dark image needs dark-theme ink for text outside the glass
  parameters: { backgrounds: { default: "image-backdrop" } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <Checkbox>Unchecked over image</Checkbox>
      <Checkbox defaultChecked>Checked over image</Checkbox>
      <Checkbox mixed>Mixed over image</Checkbox>
    </div>
  ),
};

export const Uncontrolled: Story = { args: { children: "Toggles without a checked prop", checked: undefined, defaultChecked: false } };
