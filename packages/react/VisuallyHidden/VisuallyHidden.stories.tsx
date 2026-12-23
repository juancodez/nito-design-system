import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "../Badge/Badge";
import { VisuallyHidden } from "./VisuallyHidden";

const meta: Meta<typeof VisuallyHidden> = {
  title: "Primitives/VisuallyHidden",
  component: VisuallyHidden,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Words for screen readers only." } } },
};
export default meta;
type Story = StoryObj<typeof VisuallyHidden>;

export const Default: Story = { render: () => <Badge variant="warning">2<VisuallyHidden> waiting for you</VisuallyHidden></Badge> };
