import type { Meta, StoryObj } from "@storybook/react";

import { CodeBlock } from "./CodeBlock";

const meta: Meta<typeof CodeBlock> = {
  title: "Primitives/CodeBlock",
  component: CodeBlock,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Code to read and copy." } } },
};
export default meta;
type Story = StoryObj<typeof CodeBlock>;

export const Default: Story = { render: () => <div style={{ inlineSize: "min(480px, 100vw - 2rem)" }}><CodeBlock aria-label="Example">{'import { Button } from "@nito/react";\n\n<Button onPress={save}>Save project</Button>'}</CodeBlock></div> };
export const LongLine: Story = { render: () => <div style={{ inlineSize: "min(360px, 100vw - 2rem)" }}><CodeBlock aria-label="Clone command">git clone https://github.com/juancodez/nito-design-system.git my-design-system</CodeBlock></div> };
