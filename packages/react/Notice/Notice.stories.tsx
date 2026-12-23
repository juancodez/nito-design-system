import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Button } from "../Button/Button";
import { Link } from "../Link/Link";
import { Notice } from "./Notice";

const meta: Meta<typeof Notice> = {
  title: "Primitives/Notice",
  component: Notice,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "A message that belongs to this page and stays until it is solved or dismissed." } } },
};
export default meta;
type Story = StoryObj<typeof Notice>;

const box = { display: "grid", gap: 12, inlineSize: "min(560px, 100vw - 2rem)" };
export const Variants: Story = {
  render: () => (
    <div style={box}>
      <Notice title="The studio is closed until 4 January">Replies may take a little longer.</Notice>
      <Notice variant="success" title="All files are approved" />
      <Notice variant="warning" title="Your card expires this month" action={<Link href="#card">Update the card</Link>} />
      <Notice variant="danger" title="We could not charge your card">Check the number, or pay by transfer.</Notice>
    </div>
  ),
};
export const WithAction: Story = { render: () => <div style={box}><Notice variant="warning" title="Two invoices are overdue" action={<Button size="s" hierarchy="secondary">Pay invoices</Button>}>They were due on 1 December.</Notice></div> };
export const Dismissible: Story = {
  render: function Dismissible() {
    const [shown, setShown] = useState(true);
    return <div style={box}>{shown ? <Notice title="You can now approve files from your phone" onDismiss={() => setShown(false)} /> : <Button hierarchy="secondary" onPress={() => setShown(true)}>Show again</Button>}</div>;
  },
};
