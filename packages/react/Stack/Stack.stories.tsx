import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../Button/Button";
import { Tag } from "../Tag/Tag";
import { Text } from "../Text/Text";
import { Stack } from "./Stack";

const meta: Meta<typeof Stack> = {
  title: "Primitives/Stack",
  component: Stack,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Even spacing in a row or column that follows density." } } },
};
export default meta;
type Story = StoryObj<typeof Stack>;

export const Vertical: Story = { render: () => <Stack gap={2}><Text strong>Lumen</Text><Text dim>Signage for the new office.</Text></Stack> };
export const Horizontal: Story = { render: () => <Stack orientation="horizontal" gap={3} wrap align="center"><Button hierarchy="secondary">Cancel</Button><Button>Save project</Button></Stack> };
export const AsList: Story = { render: () => <Stack as="ul" orientation="horizontal" gap={2} wrap>{["Print", "Web", "Signage"].map((t) => <li key={t}><Tag>{t}</Tag></li>)}</Stack> };
