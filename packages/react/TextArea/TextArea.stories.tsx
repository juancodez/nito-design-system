import type { Meta, StoryObj } from "@storybook/react";
import { FormField } from "../FormField/FormField";
import { TextArea } from "./TextArea";

const meta: Meta<typeof TextArea> = {
  title: "Primitives/TextArea",
  component: TextArea,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Input for more than one line." } } },
};
export default meta;
type Story = StoryObj<typeof TextArea>;

export const Default: Story = { render: () => <TextArea aria-label="Notes" placeholder="What should the team know?" /> };
export const InFormField: Story = {
  render: () => <FormField label="Message" hint="The client reads this." required><TextArea defaultValue="The survey is booked for Tuesday." /></FormField>,
};
export const Invalid: Story = { render: () => <FormField label="Reason" error="Write a sentence or two."><TextArea defaultValue="No" /></FormField> };
export const States: Story = {
  render: () => <div style={{ display: "grid", gap: 16 }}><TextArea aria-label="Small" size="s" rows={2} defaultValue="Small" /><TextArea aria-label="Large" size="l" rows={2} defaultValue="Large" /><TextArea aria-label="Read only" readOnly rows={2} defaultValue="Read only" /><TextArea aria-label="Disabled" disabled rows={2} defaultValue="Disabled" /></div>,
};
