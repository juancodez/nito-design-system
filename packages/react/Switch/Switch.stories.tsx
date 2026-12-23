import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Switch } from "./Switch";

const meta: Meta<typeof Switch> = {
  title: "Primitives/Switch",
  component: Switch,
  tags: ["autodocs"],
  args: { children: "Enable notifications" },
  argTypes: {
    size:     { control: "inline-radio", options: ["s", "m", "l"] },
    variant:  { control: "inline-radio", options: ["neutral", "danger"] },
    disabled: { control: "boolean" },
    onChange: { action: "changed" },
  },
  parameters: {
    docs: {
      description: {
        component: [
          "Nito Switch — hardware-style on/off toggle. Contract: `contracts/components/Switch/Switch.contract.json`.",
          "Takes effect IMMEDIATELY — no Save button. Use Checkbox for commit-later.",
          "Track chrome at OFF; gold at ON. Thumb slides with the glass spring easing.",
        ].join("\n\n"),
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Switch>;

export const Off: Story = {};

export const On: Story = {
  args: { defaultChecked: true },
};

export const Disabled: Story = {
  args: { disabled: true, children: "Unavailable toggle" },
};

export const DisabledOn: Story = {
  args: { disabled: true, defaultChecked: true, children: "Locked ON" },
};

export const DangerOn: Story = {
  args: { variant: "danger", defaultChecked: true, children: "Allow deletion without confirmation" },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Switch size="s" defaultChecked>Small switch</Switch>
      <Switch size="m" defaultChecked>Medium switch</Switch>
      <Switch size="l" defaultChecked>Large switch</Switch>
    </div>
  ),
};

export const SettingsPanel: Story = {
  render: () => {
    const [notifs, setNotifs] = useState(true);
    const [darkMode, setDarkMode] = useState(false);
    const [analytics, setAnalytics] = useState(true);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 14, inlineSize: "min(340px, 100vw - 2rem)" }}>
        <Switch checked={notifs} onChange={setNotifs}>Push notifications</Switch>
        <Switch checked={darkMode} onChange={setDarkMode}>Dark mode</Switch>
        <Switch checked={analytics} onChange={setAnalytics}>Share anonymous analytics</Switch>
      </div>
    );
  },
  parameters: { docs: { description: { story: "Settings-panel shape — a Switch per preference. Changes take effect on toggle." } } },
};

export const OverImage: Story = {
  globals: { theme: "dark" }, // a dark image needs dark-theme ink for text outside the glass
  parameters: { backgrounds: { default: "image-backdrop" } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <Switch>Off over image</Switch>
      <Switch defaultChecked>On over image</Switch>
    </div>
  ),
};
