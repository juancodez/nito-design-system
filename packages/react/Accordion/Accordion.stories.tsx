import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, AccordionItem } from "./Accordion";

const meta: Meta<typeof Accordion> = {
  title: "Primitives/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Open only the parts you need. Native details and summary." } } },
};
export default meta;
type Story = StoryObj<typeof Accordion>;

const items = (
  <>
    <AccordionItem title="Who can open a shared link?" defaultOpen>Anyone in your team. Turn on public access to include clients.</AccordionItem>
    <AccordionItem title="How long are old versions kept?">For 90 days, then they are deleted.</AccordionItem>
    <AccordionItem title="Can I export everything?">Yes. You get one archive with files, comments and invoices.</AccordionItem>
  </>
);
export const Default: Story = { render: () => <div style={{ inlineSize: "min(440px, 100vw - 2rem)" }}><Accordion>{items}</Accordion></div> };
export const Exclusive: Story = { render: () => <div style={{ inlineSize: "min(440px, 100vw - 2rem)" }}><Accordion exclusive>{items}</Accordion></div> };
