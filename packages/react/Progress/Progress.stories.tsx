import type { Meta, StoryObj } from "@storybook/react";
import { Progress } from "./Progress";

const meta: Meta<typeof Progress> = {
  title: "Primitives/Progress",
  component: Progress,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "How much of a known piece of work is done." } } },
};
export default meta;
type Story = StoryObj<typeof Progress>;

export const Default: Story = { render: () => <div style={{ inlineSize: "min(320px, 100vw - 2rem)" }}><Progress label="Uploading drawings" value={64} /></div> };
export const Outcomes: Story = {
  render: () => (
    <div style={{ inlineSize: "min(320px, 100vw - 2rem)", display: "grid", gap: 24 }}>
      <Progress label="Files checked" value={2} max={5} valueText="2 of 5 files" />
      <Progress label="Backup" value={100} variant="success" valueText="Finished" />
      <Progress label="Storage" value={91} variant="warning" />
      <Progress label="Export" value={38} variant="danger" valueText="Stopped at 38%" />
    </div>
  ),
};
export const Indeterminate: Story = { render: () => <div style={{ inlineSize: "min(320px, 100vw - 2rem)" }}><Progress label="Preparing export" /></div> };
