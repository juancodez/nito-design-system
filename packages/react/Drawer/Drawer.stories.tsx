import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Button } from "../Button/Button";
import { FormField } from "../FormField/FormField";
import { Input } from "../Input/Input";
import { TextArea } from "../TextArea/TextArea";
import { Drawer, type DrawerProps } from "./Drawer";

const meta: Meta<typeof Drawer> = {
  title: "Primitives/Drawer",
  component: Drawer,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen", docs: { description: { component: "A panel from the edge for details or a longer form, without leaving the page." } } },
};
export default meta;
type Story = StoryObj<typeof Drawer>;

function Example({ label, footer = true, ...props }: Partial<DrawerProps> & { label: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ padding: 24 }}>
      <Button hierarchy="secondary" onPress={() => setOpen(true)}>{label}</Button>
      <Drawer
        title="Edit client"
        {...props}
        open={open}
        onOpenChange={setOpen}
        footer={footer && <><Button hierarchy="secondary" onPress={() => setOpen(false)}>Cancel</Button><Button onPress={() => setOpen(false)}>Save client</Button></>}
      >
        {props.children ?? <div style={{ display: "grid", gap: 16 }}><FormField label="Name"><Input defaultValue="Marea Studio" /></FormField><FormField label="Notes" optional><TextArea /></FormField></div>}
      </Drawer>
    </div>
  );
}
export const End: Story = { render: () => <Example label="Edit client" description="Changes apply to new invoices only." /> };
export const Start: Story = { render: () => <Example label="Edit from the start" placement="start" /> };
export const Bottom: Story = { render: () => <Example label="Edit from the bottom" placement="bottom" /> };
export const TextOnly: Story = { render: () => <Example label="Read the terms" title="Terms" footer={false}>Two rounds of changes are included. Files stay available for a year after the last invoice.</Example> };
