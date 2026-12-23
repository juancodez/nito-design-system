/** Everything here is made up. Nothing leaves the browser and nothing is saved. */

export type Status = "review" | "active" | "done";
export const STATUS = {
  review: { label: "Needs you", variant: "warning" },
  active: { label: "In progress", variant: "neutral" },
  done: { label: "Finished", variant: "success" },
} as const;

export interface Project {
  id: string;
  name: string;
  kind: string;
  due: string;
  status: Status;
  done: number;
  steps: number;
  lead: string;
  team: string[];
  tags: string[];
  summary: string;
  /** What the client has to decide, if anything. */
  ask?: { title: string; detail: string };
  files: { name: string; type: string; size: string; added: string }[];
  questions: { q: string; a: string }[];
}

export const PROJECTS: Project[] = [
  {
    id: "harbour-signage", name: "Harbour signage", kind: "Wayfinding", due: "12 January", status: "review", done: 7, steps: 9,
    lead: "Tomás Vidal", team: ["Tomás Vidal", "Yuki Mori", "Lea Brandt"], tags: ["Signage", "Print", "Install"],
    summary: "Forty-two signs for the ferry terminal and the two car parks, in enamelled steel. The fabricator starts as soon as you approve the drawings.",
    ask: { title: "Approve the pier drawings", detail: "Nine sheets, measured on site on 16 December. The fabricator needs them by 5 January to keep the opening date." },
    files: [
      { name: "Pier drawings, sheets 1 to 9", type: "PDF", size: "18 MB", added: "18 Dec" },
      { name: "Site survey", type: "PDF", size: "6 MB", added: "16 Dec" },
      { name: "Colour samples on steel", type: "ZIP", size: "41 MB", added: "9 Dec" },
      { name: "Sign schedule", type: "XLSX", size: "120 KB", added: "2 Dec" },
    ],
    questions: [
      { q: "What happens after I approve?", a: "The drawings go to the fabricator the same day. Changes after that point cost extra, so take the time you need." },
      { q: "Can I approve only some sheets?", a: "Yes. Send feedback with the sheet numbers you want changed and we split the order." },
      { q: "Who installs the signs?", a: "Our partner in the harbour, over two nights in January, when no ferries run." },
    ],
  },
  {
    id: "annual-report", name: "Annual report", kind: "Editorial", due: "28 February", status: "active", done: 3, steps: 8,
    lead: "Lea Brandt", team: ["Lea Brandt", "Inés Marín"], tags: ["Print", "Web"],
    summary: "Sixty-four pages and a web version. Layout is under way with last year's figures as placeholders.",
    files: [{ name: "Layout, first round", type: "PDF", size: "22 MB", added: "11 Dec" }, { name: "Paper stock quote", type: "PDF", size: "300 KB", added: "4 Dec" }],
    questions: [{ q: "When do you need our figures?", a: "By 20 January. We can typeset late corrections until 10 February." }],
  },
  {
    id: "ticket-app-icons", name: "Ticket app icons", kind: "Digital", due: "30 January", status: "active", done: 5, steps: 6,
    lead: "Yuki Mori", team: ["Yuki Mori"], tags: ["Icons", "Web"],
    summary: "Twenty-eight icons for the ticket app, drawn on one grid and tested at arm's length on the quay.",
    files: [{ name: "Icon set, second round", type: "ZIP", size: "2 MB", added: "15 Dec" }],
    questions: [{ q: "Which formats do we get?", a: "SVG for the app and PDF for print." }],
  },
  {
    id: "crew-uniforms", name: "Crew uniforms", kind: "Identity", due: "Delivered 3 November", status: "done", done: 6, steps: 6,
    lead: "Tomás Vidal", team: ["Tomás Vidal", "Lea Brandt"], tags: ["Textile"],
    summary: "Jackets, caps and badges for eighty crew members, delivered in November.",
    files: [],
    questions: [{ q: "Can we reorder?", a: "Yes, from ten pieces. The supplier keeps the patterns for two years." }],
  },
];

export type InvoiceStatus = "open" | "overdue" | "paid";
export const INVOICE_STATUS = {
  open: { label: "Open", variant: "neutral" },
  overdue: { label: "Overdue", variant: "danger" },
  paid: { label: "Paid", variant: "success" },
} as const;

export interface Invoice { id: string; project: string; issued: Date; due: Date; total: number; status: InvoiceStatus }
const day = (m: number, d: number, y = 2026) => new Date(y, m - 1, d);
export const INVOICES: Invoice[] = [
  { id: "1042", project: "Harbour signage", issued: day(12, 18), due: day(1, 17, 2027), total: 8400, status: "open" },
  { id: "1038", project: "Annual report", issued: day(12, 1), due: day(12, 31), total: 3150, status: "open" },
  { id: "1031", project: "Ticket app icons", issued: day(11, 12), due: day(12, 12), total: 1980, status: "overdue" },
  { id: "1027", project: "Crew uniforms", issued: day(11, 3), due: day(12, 3), total: 6720, status: "paid" },
  { id: "1019", project: "Harbour signage", issued: day(10, 5), due: day(11, 4), total: 4200, status: "paid" },
];
export const money = (n: number) => n.toLocaleString("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
export const shortDate = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
