import type { Meta, StoryObj } from "@storybook/react";
import { FormField } from "./FormField";
import { Input } from "../Input/Input";
import { Select } from "../Select/Select";
import { Checkbox } from "../Checkbox/Checkbox";

const meta: Meta<typeof FormField> = {
  title: "Primitives/FormField",
  component: FormField,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Wraps any form control with label + hint + error. Auto-wires id + aria-describedby + aria-invalid." }}},
};
export default meta;
type Story = StoryObj<typeof FormField>;

export const Default: Story = {
  render: () => (
    <div style={{ inlineSize: "min(320px, 100vw - 2rem)" }}>
      <FormField label="Email address" hint="We'll never share your email.">
        <Input type="email" placeholder="you@example.com" />
      </FormField>
    </div>
  ),
};

export const Required: Story = {
  render: () => (
    <div style={{ inlineSize: "min(320px, 100vw - 2rem)" }}>
      <FormField label="Full name" required>
        <Input placeholder="Juan Gomez-Vara" />
      </FormField>
    </div>
  ),
};

export const WithError: Story = {
  render: () => (
    <div style={{ inlineSize: "min(320px, 100vw - 2rem)" }}>
      <FormField label="Email" error="Please enter a valid email address.">
        <Input type="email" defaultValue="not-an-email" />
      </FormField>
    </div>
  ),
};

export const WithSelect: Story = {
  render: () => (
    <div style={{ inlineSize: "min(320px, 100vw - 2rem)" }}>
      <FormField label="Plan" hint="You can upgrade later." required>
        <Select options={[{value:"free",label:"Free"},{value:"pro",label:"Pro"},{value:"team",label:"Team"}]} placeholder="Pick plan" />
      </FormField>
    </div>
  ),
};

export const Optional: Story = {
  render: () => (
    <div style={{ inlineSize: "min(320px, 100vw - 2rem)" }}>
      <FormField label="Company" optional hint="Visible on your invoice.">
        <Input placeholder="Acme Corp" />
      </FormField>
    </div>
  ),
};
