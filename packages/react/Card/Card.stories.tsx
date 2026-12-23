import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "../Badge/Badge";
import { Button } from "../Button/Button";
import { Card } from "./Card";

const meta: Meta<typeof Card> = {
  title: "Primitives/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Groups one thing and its actions on still glass." } } },
};
export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <Card style={{ inlineSize: "min(340px, 100vw - 2rem)" }} title="Harbour rebrand" description="Due 12 January" footer={<><Button hierarchy="tertiary">Archive</Button><Button hierarchy="secondary">Open</Button></>}>
      Logo and type are signed off. The signage drawings still need a measured survey.
    </Card>
  ),
};
export const Linked: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, 280px)", inlineSize: "min(580px, 100vw - 2rem)", gap: 20 }}>
      <Card href="#lumen" title="Lumen" description="Website, 3 people"><Badge variant="success">On track</Badge></Card>
      <Card href="#ostra" title="Ostra" description="Packaging, 5 people"><Badge variant="warning">Waiting on client</Badge></Card>
    </div>
  ),
};
export const WithMedia: Story = {
  render: () => (
    <Card style={{ inlineSize: "min(300px, 100vw - 2rem)" }} media={<div style={{ blockSize: 130, background: "var(--nito-locked-metal-gold-gradient)" }} />} title="Gold rim study" description="Nine stops, 105 degrees" />
  ),
};
