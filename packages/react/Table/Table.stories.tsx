import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "../Badge/Badge";
import { Table } from "./Table";

type Invoice = { id: string; date: string; customer: string; amount: number; status: "Paid" | "Pending" | "Failed" };
const INVOICES: Invoice[] = [
  { id: "INV-001", date: "2026-12-01", customer: "Acme Corp",    amount: 1240.00, status: "Paid" },
  { id: "INV-002", date: "2026-12-05", customer: "Globex",       amount:  780.50, status: "Paid" },
  { id: "INV-003", date: "2026-12-08", customer: "Soylent",      amount:  350.00, status: "Pending" },
  { id: "INV-004", date: "2026-12-12", customer: "Initech",      amount: 2890.75, status: "Failed" },
  { id: "INV-005", date: "2026-12-18", customer: "Umbrella Co.", amount:  445.20, status: "Paid" },
];

const meta: Meta<typeof Table> = {
  title: "Primitives/Table",
  component: Table,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Nito Table — glass container, metallic rim, zebra-on-hover. Zero data deps — you pass columns + rows + rowKey." }}},
};
export default meta;
type Story = StoryObj<typeof Table>;

const STATUS = { Paid: "success", Pending: "warning", Failed: "danger" } as const;
const StatusBadge = ({ s }: { s: Invoice["status"] }) => <Badge size="s" variant={STATUS[s]}>{s}</Badge>;

export const Default: Story = {
  render: () => (
    <div style={{ padding: 20, boxSizing: "border-box", inlineSize: "min(900px, 100vw - 2rem)" }}>
      <Table
        aria-label="Invoices"
        rowKey={(r) => r.id}
        rows={INVOICES}
        columns={[
          { key: "id", header: "Invoice", cell: (r) => <code>{r.id}</code>, width: "110px" },
          { key: "date", header: "Date", cell: (r) => r.date },
          { key: "customer", header: "Customer", cell: (r) => r.customer },
          { key: "amount", header: "Amount", align: "end", cell: (r) => `€${r.amount.toFixed(2)}` },
          { key: "status", header: "Status", align: "center", cell: (r) => <StatusBadge s={r.status} /> },
        ]}
      />
    </div>
  ),
};

export const WithCaption: Story = {
  render: () => (
    <div style={{ padding: 20, boxSizing: "border-box", inlineSize: "min(900px, 100vw - 2rem)" }}>
      <Table
        aria-label="Invoices (Dec 2026)"
        caption="Invoices — December 2026 · 5 rows"
        rowKey={(r) => r.id}
        rows={INVOICES}
        columns={[
          { key: "id", header: "Invoice", cell: (r) => <code>{r.id}</code> },
          { key: "customer", header: "Customer", cell: (r) => r.customer },
          { key: "amount", header: "Amount", align: "end", cell: (r) => `€${r.amount.toFixed(2)}` },
          { key: "status", header: "Status", align: "center", cell: (r) => <StatusBadge s={r.status} /> },
        ]}
      />
    </div>
  ),
};

export const Clickable: Story = {
  render: () => (
    <div style={{ padding: 20, boxSizing: "border-box", inlineSize: "min(700px, 100vw - 2rem)" }}>
      <Table
        aria-label="Clickable rows"
        rowKey={(r) => r.id}
        rows={INVOICES}
        onRowClick={(r) => alert(`Clicked ${r.id}`)}
        columns={[
          { key: "id", header: "Invoice", cell: (r) => r.id },
          { key: "customer", header: "Customer", cell: (r) => r.customer },
          { key: "amount", header: "Amount", align: "end", cell: (r) => `€${r.amount.toFixed(2)}` },
        ]}
      />
    </div>
  ),
};

export const Small: Story = {
  render: () => (
    <div style={{ padding: 20, boxSizing: "border-box", inlineSize: "min(700px, 100vw - 2rem)" }}>
      <Table
        aria-label="Compact"
        size="s"
        rowKey={(r) => r.id}
        rows={INVOICES}
        columns={[
          { key: "id", header: "ID", cell: (r) => r.id },
          { key: "customer", header: "Customer", cell: (r) => r.customer },
          { key: "amount", header: "Amount", align: "end", cell: (r) => `€${r.amount.toFixed(2)}` },
        ]}
      />
    </div>
  ),
};

export const Empty: Story = {
  render: () => (
    <div style={{ padding: 20, boxSizing: "border-box", inlineSize: "min(700px, 100vw - 2rem)" }}>
      <Table
        aria-label="No invoices"
        rowKey={(r: any) => r.id}
        rows={[]}
        emptyMessage="No invoices yet — your first invoice will appear here."
        columns={[
          { key: "id", header: "Invoice", cell: (r: any) => r.id },
          { key: "customer", header: "Customer", cell: (r: any) => r.customer },
          { key: "amount", header: "Amount", align: "end", cell: (r: any) => `€${r.amount.toFixed(2)}` },
        ]}
      />
    </div>
  ),
};

export const OverImage: Story = {
  globals: { theme: "dark" }, // a dark image needs dark-theme ink for text outside the glass
  parameters: { backgrounds: { default: "image-backdrop" } },
  render: () => (
    <div style={{ padding: 20, boxSizing: "border-box", inlineSize: "min(700px, 100vw - 2rem)" }}>
      <Table
        aria-label="Over image"
        rowKey={(r) => r.id}
        rows={INVOICES.slice(0, 3)}
        columns={[
          { key: "id", header: "Invoice", cell: (r) => r.id },
          { key: "customer", header: "Customer", cell: (r) => r.customer },
          { key: "amount", header: "Amount", align: "end", cell: (r) => `€${r.amount.toFixed(2)}` },
        ]}
      />
    </div>
  ),
};

export const StickyScroll: Story = {
  render: () => (
    <div style={{ inlineSize: "min(420px, 100vw - 2rem)", ["--nito-table-max-block-size" as string]: "220px" }}>
      <Table
        aria-label="Log entries"
        stickyHeader
        rows={Array.from({ length: 20 }, (_, i) => i + 1)}
        rowKey={(n) => n}
        columns={[
          { key: "n", header: "Entry", cell: (n) => n },
          { key: "m", header: "Message", cell: (n) => `Event number ${n}` },
        ]}
      />
    </div>
  ),
};

/** Below 40rem of its own width, a row becomes a block with its header beside every value. */
export const Stacked: Story = {
  render: () => (
    <div style={{ inlineSize: "min(360px, 100vw - 2rem)" }}>
      <Table
        stacked
        aria-label="Invoices"
        rowKey={(r) => r.id}
        rows={INVOICES.slice(0, 3)}
        columns={[
          { key: "id", header: "Invoice", cell: (r) => r.id },
          { key: "customer", header: "Customer", cell: (r) => r.customer },
          { key: "amount", header: "Amount", align: "end", cell: (r) => `€${r.amount.toFixed(2)}` },
          { key: "status", header: "Status", cell: (r) => <StatusBadge s={r.status} /> },
        ]}
      />
    </div>
  ),
};
