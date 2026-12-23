import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Button } from "../Button/Button";
import { AlertDialog, type AlertDialogProps } from "./AlertDialog";

const meta: Meta<typeof AlertDialog> = {
  title: "Primitives/AlertDialog",
  component: AlertDialog,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Asks someone to confirm one action before it happens." } } },
};
export default meta;
type Story = StoryObj<typeof AlertDialog>;

const Demo = (props: Partial<AlertDialogProps>) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button hierarchy="secondary" onPress={() => setOpen(true)}>{props.confirmLabel ?? "Delete client"}</Button>
      <AlertDialog title="Delete Acme Corp?" description="Its 4 projects and 12 invoices are deleted too. This cannot be undone." confirmLabel="Delete client" variant="danger" onConfirm={() => setOpen(false)} {...props} open={open} onOpenChange={setOpen} />
    </>
  );
};
export const Danger: Story = { render: () => <Demo /> };
export const Neutral: Story = { render: () => <Demo variant="neutral" title="Send the invoice to Acme Corp?" description="They get it by email straight away." confirmLabel="Send invoice" /> };
export const Loading: Story = { render: () => <Demo loading /> };
