import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Dialog } from "./Dialog";
import { Button } from "../Button/Button";
import { Input } from "../Input/Input";
import { Select } from "../Select/Select";

const meta: Meta<typeof Dialog> = {
  title: "Primitives/Dialog",
  component: Dialog,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: { description: { component: "Nito Dialog — modal. Focus trap, backdrop blur, metallic rim via mask-composite trick, Escape closes, body scroll lock, focus restoration on close." }},
  },
};
export default meta;
type Story = StoryObj<typeof Dialog>;

export const Default: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ padding: 40 }}>
        <Button onPress={() => setOpen(true)}>Open dialog</Button>
        <Dialog
          open={open}
          onOpenChange={setOpen}
          title="Delete account?"
          description="This action is permanent and cannot be undone. All your data will be removed from our servers within 30 days."
          footer={
            <>
              <Button hierarchy="secondary" onPress={() => setOpen(false)}>Cancel</Button>
              <Button variant="danger" onPress={() => setOpen(false)}>Yes, delete</Button>
            </>
          }
        >
          Type your email to confirm.
          <div style={{ marginBlockStart: 12 }}>
            <Input aria-label="Email" placeholder="you@example.com" />
          </div>
        </Dialog>
      </div>
    );
  },
};

export const Small: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ padding: 40 }}>
        <Button onPress={() => setOpen(true)}>Open small</Button>
        <Dialog
          open={open}
          onOpenChange={setOpen}
          size="s"
          title="Confirm"
          description="Are you sure?"
          footer={
            <>
              <Button hierarchy="secondary" onPress={() => setOpen(false)}>No</Button>
              <Button onPress={() => setOpen(false)}>Yes</Button>
            </>
          }
        />
      </div>
    );
  },
};

export const Large: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ padding: 40 }}>
        <Button onPress={() => setOpen(true)}>Open large</Button>
        <Dialog
          open={open}
          onOpenChange={setOpen}
          size="l"
          title="Terms of Service"
          footer={<Button onPress={() => setOpen(false)}>I agree</Button>}
        >
          <p>By using Nito, you agree to blah blah blah. This is a very long legal document that would scroll if needed. The panel respects max-block-size and uses overflow:auto.</p>
          <p style={{ marginBlockStart: 12 }}>Section 2: Something else...</p>
          <p style={{ marginBlockStart: 12 }}>Section 3: And more...</p>
        </Dialog>
      </div>
    );
  },
};

export const AlwaysOpen: Story = {
  render: () => (
    <div style={{ padding: 40, minBlockSize: "70vh" }}>
      <p style={{ color: "var(--nito-text-interactive)", fontFamily: "Outfit, system-ui, sans-serif" }}>Dialog is always open for screenshot capture.</p>
      <Dialog
        open={true}
        onOpenChange={() => {}}
        title="Welcome to Nito"
        description="The glass-liquid design system with metallic edges you can't accidentally break."
        footer={
          <>
            <Button hierarchy="secondary">Tour</Button>
            <Button>Get started</Button>
          </>
        }
      >
        Pick where to start:
      </Dialog>
    </div>
  ),
};

/** Controlled field: every keystroke re-renders the parent with a new onOpenChange. */
export const WithControlledForm: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    const [name, setName] = useState("");
    return (
      <div style={{ padding: 40 }}>
        <Button onPress={() => setOpen(true)}>Rename project</Button>
        <Dialog open={open} onOpenChange={(next) => setOpen(next)} title="Rename project" footer={<Button onPress={() => setOpen(false)}>Save name</Button>}>
          <Input aria-label="Project name" value={name} onChange={(e) => setName(e.target.value)} />
          <Select aria-label="Visibility" options={[{ value: "team", label: "Team" }, { value: "private", label: "Private" }]} />
        </Dialog>
      </div>
    );
  },
};
