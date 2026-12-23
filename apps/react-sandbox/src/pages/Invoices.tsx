import { useState } from "react";
import { Badge, Button, DatePicker, DescriptionList, Dialog, Divider, FormField, Heading, Select, Stack, Table, Text, TextArea, useToast } from "@nito/react";
import { INVOICES, INVOICE_STATUS, money, shortDate, type Invoice, type InvoiceStatus } from "../data";

export function Invoices() {
  const { toast } = useToast();
  const [status, setStatus] = useState<InvoiceStatus | "all">("all");
  const [since, setSince] = useState<Date | null>(null);
  const [open, setOpen] = useState<Invoice | null>(null);
  const [question, setQuestion] = useState("");
  const rows = INVOICES.filter((i) => (status === "all" || i.status === status) && (!since || i.issued >= since));
  const owed = INVOICES.filter((i) => i.status !== "paid").reduce((sum, i) => sum + i.total, 0);
  const late = INVOICES.filter((i) => i.status === "overdue");
  const close = () => { setOpen(null); setQuestion(""); };

  return (
    <>
      <Stack gap={2}>
        <Heading level={1} tabIndex={-1}>Invoices</Heading>
        <Text size="l" dim className="measure">{money(owed)} open in total. Invoice {late.map((i) => i.id).join(", ")} is overdue.</Text>
      </Stack>
      <Stack gap={6}>
        <div className="filters filters-start">
          <FormField label="Status">
            <Select value={status} onChange={(v) => setStatus(v as InvoiceStatus | "all")} options={[{ value: "all", label: "All" }, ...Object.entries(INVOICE_STATUS).map(([value, s]) => ({ value, label: s.label }))]} />
          </FormField>
          <FormField label="Issued since"><DatePicker value={since} onChange={setSince} locale="en-GB" placeholder="Any date" /></FormField>
          {(since || status !== "all") && <Button hierarchy="tertiary" onPress={() => { setSince(null); setStatus("all"); }}>Clear filters</Button>}
        </div>
        <Table
          stacked
          aria-label="Invoices"
          rows={rows}
          rowKey={(i) => i.id}
          onRowClick={setOpen}
          emptyMessage="No invoice matches these filters."
          columns={[
            { key: "id", header: "Invoice", cell: (i) => i.id },
            { key: "project", header: "Project", cell: (i) => i.project },
            { key: "due", header: "Due", cell: (i) => <span className="nowrap">{shortDate(i.due)}</span> },
            { key: "status", header: "Status", cell: (i) => <Badge size="s" variant={INVOICE_STATUS[i.status].variant}>{INVOICE_STATUS[i.status].label}</Badge> },
            { key: "total", header: "Total", align: "end", cell: (i) => money(i.total) },
          ]}
        />
      </Stack>
      <Dialog
        open={!!open}
        onOpenChange={(o) => !o && close()}
        title={open ? `Invoice ${open.id}` : ""}
        description={open?.project}
        footer={
          <>
            <Button hierarchy="secondary" onPress={close}>Close</Button>
            <Button disabled={!question.trim()} onPress={() => { close(); toast({ kind: "success", title: "Question sent", description: "Accounts answers within one working day." }); }}>Send question</Button>
          </>
        }
      >
        {open && (
          <Stack>
            <DescriptionList orientation="horizontal" items={[{ term: "Issued", description: shortDate(open.issued) }, { term: "Due", description: shortDate(open.due) }, { term: "Total", description: money(open.total) }]} />
            <Divider />
            <FormField label="Something not right?" optional><TextArea rows={3} value={question} onChange={(e) => setQuestion(e.target.value)} /></FormField>
          </Stack>
        )}
      </Dialog>
    </>
  );
}
