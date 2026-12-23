import type { Meta, StoryObj } from "@storybook/react";
import { FormField } from "../FormField/FormField";
import { FileInput } from "./FileInput";

const meta: Meta<typeof FileInput> = {
  title: "Primitives/FileInput",
  component: FileInput,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Takes files from someone's device, chosen or dropped." } } },
};
export default meta;
type Story = StoryObj<typeof FileInput>;

const box = { inlineSize: "min(360px, 100vw - 2rem)" };
const files = [new File([new Uint8Array(48_000)], "offer-acme-corp.pdf", { type: "application/pdf" }), new File([new Uint8Array(1_450_000)], "signed-contract-with-a-rather-long-file-name.pdf", { type: "application/pdf" })];
export const Default: Story = { render: () => <div style={box}><FormField label="Contract"><FileInput accept=".pdf" maxSize={5e6} hint="PDF, up to 5 MB" /></FormField></div> };
export const Several: Story = { render: () => <div style={box}><FormField label="Attachments"><FileInput multiple hint="Any type" value={files} /></FormField></div> };
export const Invalid: Story = { render: () => <div style={box}><FormField label="Contract" required error="Add the signed contract."><FileInput accept=".pdf" hint="PDF, up to 5 MB" /></FormField></div> };
export const Disabled: Story = { render: () => <div style={box}><FileInput aria-label="Contract" disabled hint="PDF, up to 5 MB" /></div> };
