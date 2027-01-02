/* A whole screen made only of Nito: find an invoice, see it, or see why nothing is there. Type-checked with the client portal. */
import { useState } from "react";
import { Badge, Button, EmptyState, FormField, Heading, SearchField, Select, Stack, Table, Text } from "@nito/react";

const INVOICES = [
  { id: "2031", client: "Harbour Authority", total: "€4,200", paid: true },
  { id: "2032", client: "North Library", total: "€1,850", paid: false },
];

export function Invoices() {
  const [text, setText] = useState("");
  const [state, setState] = useState("all");
  const shown = INVOICES.filter((i) => i.client.toLowerCase().includes(text.toLowerCase()) && (state === "all" || i.paid === (state === "paid")));

  return (
    <Stack as="section" gap={6}>
      <Stack gap={2}>
        <Heading level={1}>Invoices</Heading>
        <Text dim>Everything sent to clients this year.</Text>
      </Stack>

      <Stack orientation="horizontal" gap={4} align="end">
        <FormField label="Search"><SearchField value={text} onChange={setText} /></FormField>
        <FormField label="State">
          <Select value={state} onChange={setState} options={[{ value: "all", label: "All" }, { value: "paid", label: "Paid" }, { value: "open", label: "Open" }]} />
        </FormField>
      </Stack>

      {shown.length ? (
        <Table
          caption="Invoices"
          stacked
          rows={shown}
          rowKey={(i) => i.id}
          columns={[
            { key: "id", header: "Number", cell: (i) => i.id },
            { key: "client", header: "Client", cell: (i) => i.client },
            { key: "state", header: "State", cell: (i) => <Badge variant={i.paid ? "success" : "warning"}>{i.paid ? "Paid" : "Open"}</Badge> },
            { key: "total", header: "Total", align: "end", cell: (i) => i.total },
          ]}
        />
      ) : (
        <EmptyState title="No invoice matches" description="Try another word, or look at every state." action={<Button hierarchy="secondary" onPress={() => { setText(""); setState("all"); }}>Clear filters</Button>} />
      )}
    </Stack>
  );
}
