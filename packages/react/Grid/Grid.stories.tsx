import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "../Card/Card";
import { Grid } from "./Grid";

const meta: Meta<typeof Grid> = {
  title: "Primitives/Grid",
  component: Grid,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "As many equal columns as fit." } } },
};
export default meta;
type Story = StoryObj<typeof Grid>;

const cards = ["Lumen", "Norte", "Casa Abierta", "Puerto"].map((t) => <li key={t}><Card title={t} description="Signage and print" /></li>);
export const Default: Story = { render: () => <div style={{ inlineSize: "min(900px, 100vw - 2rem)" }}><Grid as="ul">{cards}</Grid></div> };
export const SmallColumns: Story = { render: () => <div style={{ inlineSize: "min(900px, 100vw - 2rem)" }}><Grid as="ul" size="s" gap={3}>{cards}</Grid></div> };
