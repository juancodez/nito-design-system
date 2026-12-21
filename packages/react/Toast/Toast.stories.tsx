import type { Meta, StoryObj } from "@storybook/react";
import { ToastProvider, useToast } from "./Toast";
import { Button } from "../Button/Button";

const meta: Meta = {
  title: "Primitives/Toast",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Non-blocking notification. Wrap app in <ToastProvider>; call useToast().toast({title, kind, duration}) to fire. Auto-dismisses." }}},
};
export default meta;
type Story = StoryObj;

function ToastDemoInner() {
  const { toast } = useToast();
  return (
    <div style={{ display: "flex", gap: 8, padding: 40, flexWrap: "wrap" }}>
      <Button onPress={() => toast({ kind: "info", title: "FYI", description: "Just letting you know." })}>Info</Button>
      <Button onPress={() => toast({ kind: "success", title: "Saved", description: "Your changes are safe." })}>Success</Button>
      <Button onPress={() => toast({ kind: "warning", title: "Almost out of space", description: "Upgrade your plan to avoid interruption." })}>Warning</Button>
      <Button variant="danger" onPress={() => toast({ kind: "danger", title: "Delete failed", description: "Something went wrong. Please try again." })}>Danger</Button>
      <Button hierarchy="secondary" onPress={() => toast({ kind: "info", title: "Persistent", description: "This one stays until dismissed.", duration: 0 })}>Persistent</Button>
    </div>
  );
}

export const Interactive: Story = {
  render: () => (
    <ToastProvider>
      <ToastDemoInner />
    </ToastProvider>
  ),
};
