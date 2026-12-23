import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../Button/Button";
import { Divider } from "./Divider";

const meta: Meta<typeof Divider> = {
  title: "Primitives/Divider",
  component: Divider,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "A hairline between subjects, with words when they help." } } },
};
export default meta;
type Story = StoryObj<typeof Divider>;

export const Horizontal: Story = { render: () => <div style={{ inlineSize: "min(320px, 100vw - 2rem)", display: "grid", gap: 16 }}><span>Billing address</span><Divider /><span>Delivery address</span></div> };
export const WithLabel: Story = {
  render: () => <div style={{ inlineSize: "min(320px, 100vw - 2rem)", display: "grid", gap: 16 }}><Button fullWidth>Continue with email</Button><Divider label="or" /><Button hierarchy="secondary" fullWidth>Use a passkey</Button></div>,
};
export const Vertical: Story = { render: () => <div style={{ display: "flex", gap: 16 }}><span>12 files</span><Divider orientation="vertical" /><span>48 MB</span></div> };
