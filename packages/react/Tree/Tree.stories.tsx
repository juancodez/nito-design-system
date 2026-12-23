import type { Meta, StoryObj } from "@storybook/react";
import { folder } from "../internal/storyIcons";
import { Tree, type TreeItem } from "./Tree";

const meta: Meta<typeof Tree> = {
  title: "Primitives/Tree",
  component: Tree,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Shows things inside things: folders, categories, teams." } } },
};
export default meta;
type Story = StoryObj<typeof Tree>;

const box = { inlineSize: "min(320px, 100vw - 2rem)" };
const FILES: TreeItem[] = [
  { id: "contracts", label: "Contracts", icon: folder, children: [
    { id: "acme", label: "Acme Corp", icon: folder, children: [{ id: "offer", label: "Offer.pdf" }, { id: "signed", label: "Signed contract, final version.pdf" }] },
    { id: "blue", label: "Blue Fig.pdf" },
  ] },
  { id: "invoices", label: "Invoices", icon: folder, children: [{ id: "i1", label: "2026-001.pdf" }, { id: "i2", label: "2026-002.pdf" }] },
  { id: "readme", label: "Read me.txt" },
];
export const Default: Story = { render: () => <div style={box}><Tree aria-label="Project files" items={FILES} defaultExpanded={["contracts", "acme"]} defaultSelected="signed" /></div> };
export const Closed: Story = { render: () => <div style={box}><Tree aria-label="Project files" items={FILES} /></div> };
export const RightToLeft: Story = { render: () => <div dir="rtl" style={box}><Tree aria-label="ملفات المشروع" items={[{ id: "a", label: "العقود", icon: folder, children: [{ id: "b", label: "عرض السعر" }] }]} defaultExpanded={["a"]} /></div> };
