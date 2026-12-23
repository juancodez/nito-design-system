import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Button } from "../Button/Button";
import { Text } from "../Text/Text";
import { folder, gear, list, receipt, trash } from "../internal/storyIcons";
import { CommandPalette, type Command } from "./CommandPalette";

const meta: Meta<typeof CommandPalette> = {
  title: "Primitives/CommandPalette",
  component: CommandPalette,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Finds and runs any command from the keyboard." } } },
};
export default meta;
type Story = StoryObj<typeof CommandPalette>;

const nothing = () => {};
const COMMANDS: Command[] = [
  { id: "invoice", label: "Create invoice", group: "Create", icon: receipt, keys: "Ctrl+I", keywords: "bill", onSelect: nothing },
  { id: "project", label: "Create project", group: "Create", icon: folder, keys: "Ctrl+P", onSelect: nothing },
  { id: "invoices", label: "Go to invoices", group: "Go to", icon: list, onSelect: nothing },
  { id: "settings", label: "Go to settings", group: "Go to", icon: gear, onSelect: nothing },
  { id: "archive", label: "Archive client", group: "Client", icon: folder, disabled: true, onSelect: nothing },
  { id: "delete", label: "Delete client", group: "Client", icon: trash, onSelect: nothing },
];
const Demo = ({ commands }: { commands: Command[] }) => {
  const [open, setOpen] = useState(false);
  const [ran, setRan] = useState("nothing yet");
  return (
    <div style={{ display: "grid", gap: 12, justifyItems: "start" }}>
      <Button hierarchy="secondary" onPress={() => setOpen(true)}>Search commands</Button>
      <Text dim>Last run: {ran}</Text>
      <CommandPalette open={open} onOpenChange={setOpen} commands={commands.map((c) => ({ ...c, onSelect: () => setRan(c.label) }))} emptyLabel="No command with that name" />
    </div>
  );
};
export const Default: Story = { render: () => <Demo commands={COMMANDS} /> };
export const WithoutGroups: Story = { render: () => <Demo commands={COMMANDS.map(({ group, ...c }) => c)} /> };
export const Empty: Story = { render: () => <Demo commands={[]} /> };
