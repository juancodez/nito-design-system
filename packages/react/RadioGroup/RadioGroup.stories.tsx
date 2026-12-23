import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { RadioGroup } from "./RadioGroup";
import { Radio } from "../Radio/Radio";

const meta: Meta<typeof RadioGroup> = {
  title: "Primitives/RadioGroup",
  component: RadioGroup,
  tags: ["autodocs"],
  args: { "aria-label": "Plan", defaultValue: "monthly" },
  argTypes: {
    size:        { control: "inline-radio", options: ["s", "m", "l"] },
    orientation: { control: "inline-radio", options: ["vertical", "horizontal"] },
    disabled:    { control: "boolean" },
    onChange:    { action: "changed" },
  },
  parameters: {
    docs: {
      description: {
        component: [
          "Nito RadioGroup + Radio — mutually exclusive selection. Contracts: `RadioGroup.contract.json` + `Radio.contract.json`.",
          "RadioGroup OWNS the name + value + change handler. Radios read from context.",
          "Visual: circular metallic (chrome rest / gold selected) with inner dot. Shares recipe with Checkbox; circular not rounded-square.",
        ].join("\n\n"),
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof RadioGroup>;

export const Default: Story = {
  render: (args) => (
    <RadioGroup {...args}>
      <Radio value="monthly">Monthly — $9/mo</Radio>
      <Radio value="yearly">Yearly — $90/yr (save 17%)</Radio>
      <Radio value="lifetime">Lifetime — $299 once</Radio>
    </RadioGroup>
  ),
};

export const Horizontal: Story = {
  args: { orientation: "horizontal", defaultValue: "m", "aria-label": "Size" },
  render: (args) => (
    <RadioGroup {...args}>
      <Radio value="s">Small</Radio>
      <Radio value="m">Medium</Radio>
      <Radio value="l">Large</Radio>
      <Radio value="xl">Extra large</Radio>
    </RadioGroup>
  ),
};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState("card");
    return (
      <RadioGroup aria-label="Payment" value={value} onChange={setValue}>
        <Radio value="card">Credit card (current: {value})</Radio>
        <Radio value="paypal">PayPal</Radio>
        <Radio value="bank">Bank transfer</Radio>
      </RadioGroup>
    );
  },
};

export const WithDisabled: Story = {
  args: { defaultValue: "two", "aria-label": "Option" },
  render: (args) => (
    <RadioGroup {...args}>
      <Radio value="one">Available</Radio>
      <Radio value="two">Selected</Radio>
      <Radio value="three" disabled>Unavailable</Radio>
    </RadioGroup>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <RadioGroup aria-label="Small" defaultValue="a" size="s">
        <Radio value="a">Small option A</Radio>
        <Radio value="b">Small option B</Radio>
      </RadioGroup>
      <RadioGroup aria-label="Medium" defaultValue="a" size="m">
        <Radio value="a">Medium option A</Radio>
        <Radio value="b">Medium option B</Radio>
      </RadioGroup>
      <RadioGroup aria-label="Large" defaultValue="a" size="l">
        <Radio value="a">Large option A</Radio>
        <Radio value="b">Large option B</Radio>
      </RadioGroup>
    </div>
  ),
};

export const OverImage: Story = {
  globals: { theme: "dark" }, // a dark image needs dark-theme ink for text outside the glass
  parameters: { backgrounds: { default: "image-backdrop" } },
  render: () => (
    <RadioGroup aria-label="Theme" defaultValue="auto">
      <Radio value="light">Light</Radio>
      <Radio value="dark">Dark</Radio>
      <Radio value="auto">Match system</Radio>
    </RadioGroup>
  ),
};
