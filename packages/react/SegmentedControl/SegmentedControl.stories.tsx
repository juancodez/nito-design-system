import type { Meta, StoryObj } from "@storybook/react";
import { FormField } from "../FormField/FormField";
import * as icons from "../internal/storyIcons";
import { SegmentedControl } from "./SegmentedControl";

const meta: Meta<typeof SegmentedControl> = {
  title: "Primitives/SegmentedControl",
  component: SegmentedControl,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "One of a few options that are all in view." } } },
};
export default meta;
type Story = StoryObj<typeof SegmentedControl>;

const range = [{ value: "week", label: "Week" }, { value: "month", label: "Month" }, { value: "year", label: "Year" }];

export const Default: Story = { render: () => <SegmentedControl aria-label="Period" options={range} defaultValue="month" /> };
export const WithIcons: Story = { render: () => <SegmentedControl aria-label="View" options={[{ value: "list", label: "List", icon: icons.list }, { value: "grid", label: "Grid", icon: icons.grid }]} /> };
export const Small: Story = { render: () => <SegmentedControl size="s" aria-label="Period" options={range} /> };
export const FullWidthInForm: Story = { render: () => <div style={{ inlineSize: "min(360px, 100vw - 2rem)" }}><FormField label="Period"><SegmentedControl fullWidth options={range} /></FormField></div> };
export const Disabled: Story = { render: () => <SegmentedControl aria-label="Period" options={range} disabled /> };
