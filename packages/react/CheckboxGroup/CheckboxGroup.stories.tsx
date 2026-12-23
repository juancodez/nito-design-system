import type { Meta, StoryObj } from "@storybook/react";
import { FormField } from "../FormField/FormField";
import { CheckboxGroup } from "./CheckboxGroup";

const meta: Meta<typeof CheckboxGroup> = {
  title: "Primitives/CheckboxGroup",
  component: CheckboxGroup,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Any number of options under one question." } } },
};
export default meta;
type Story = StoryObj<typeof CheckboxGroup>;

const options = [{ value: "print", label: "Print" }, { value: "web", label: "Website" }, { value: "signage", label: "Signage" }, { value: "film", label: "Film (from March)", disabled: true }];

export const Default: Story = { render: () => <FormField label="What do you need?" hint="Choose as many as you like."><CheckboxGroup options={options} defaultValue={["web"]} /></FormField> };
export const Horizontal: Story = { render: () => <div style={{ maxInlineSize: "calc(100vw - 2rem)" }}><CheckboxGroup aria-label="Needs" orientation="horizontal" options={options} defaultValue={["print", "web"]} /></div> };
export const Invalid: Story = { render: () => <FormField label="What do you need?" required error="Choose at least one."><CheckboxGroup options={options} /></FormField> };
