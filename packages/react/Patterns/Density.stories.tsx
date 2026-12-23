import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../Button/Button";
import { Card } from "../Card/Card";
import { FormField } from "../FormField/FormField";
import { Input } from "../Input/Input";
import { TextArea } from "../TextArea/TextArea";

const meta: Meta = {
  title: "Patterns/Density",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "ADR 010: `data-density` (or `--nito-density`) scales spacing on any part of a page. Glass, type and the 44px target stay." } } },
};
export default meta;

export const Presets: StoryObj = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start" }}>
      {["compact", "default", "spacious"].map((density) => (
        <div key={density} data-density={density}>
          <Card title={density[0].toUpperCase() + density.slice(1)} footer={<Button hierarchy="secondary" size="s">Send</Button>}>
            <div style={{ display: "grid", gap: "calc(var(--nito-space-4) * var(--nito-density))" }}>
            <FormField label="Subject"><Input defaultValue="Survey date" /></FormField>
            <FormField label="Message"><TextArea rows={2} defaultValue="Tuesday works." /></FormField>
            </div>
          </Card>
        </div>
      ))}
    </div>
  ),
};
