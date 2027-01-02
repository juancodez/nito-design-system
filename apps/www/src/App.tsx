import { useEffect, useState, type CSSProperties } from "react";
import {
  Accordion, AccordionItem, AlertDialog, AvatarGroup, Badge, Button, Card, Checkbox, CodeBlock, Combobox, CommandPalette, DatePicker,
  DateRangePicker, Divider, EmptyState, FileInput, FilterChip, FormField, IconButton, Input, Link, Menu, MenuItem, MenuSeparator, MultiSelect, Progress, Radio, RadioGroup, SegmentedControl, Select,
  Slider, Stack, Switch, Tab, Table, TabList, TabPanel, Tabs, Tag, ToastProvider, ToggleButton, Toolbar, ToolbarSeparator, Tooltip, Tree, useToast,
  type CardProps, type Command,
} from "@nito/react";
import buttonContract from "../../../contracts/components/Button/Button.contract.json";
import otherNames from "../../../contracts/other-names.json";
import { LiquidMark } from "./LiquidMark";

const REPO = "https://github.com/juancodez/nito-design-system";
const STORYBOOK = "/storybook/";
// The portal is its own app; the site build puts it next to this page.
const PORTAL = import.meta.env.DEV ? "http://localhost:5174/portal/" : "/portal/";

export function App() {
  return (
    <ToastProvider>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Tune />
        <Pieces />
        <Proof />
        <Measured />
        <Agents />
        <Start />
      </main>
      <Footer />
    </ToastProvider>
  );
}

/* ---- Shared ---- */

function Panel({ className = "", ...rest }: CardProps) {
  return <Card className={`panel ${className}`} {...rest} />;
}

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const SUN = "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4";
const MOON = "M20.9 13.5A9 9 0 1 1 10.5 3.1a7 7 0 0 0 10.4 10.4z";
const SEARCH = "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M21 21l-5-5";
const FOLDER = "M3 6h6l2 2h10v11H3z";
const EDIT = "M4 20h4L19 9l-4-4L4 16zM13 7l4 4";
const TRASH = "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13";
const GRID = "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z";
const LIST = "M4 6h16M4 12h16M4 18h16";
const INBOX = "M3 13h5l1.5 3h5L16 13h5M3 13l3-8h12l3 8v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z";

/* ---- Find: every component, one shortcut away ---- */

const go = (href: string) => () => window.location.assign(href);

function Find() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const commands: Command[] = [
    ...contracts.map((c) => ({ id: c.name, label: c.name, group: "Components", keywords: [c.intent.purpose, ...Object.entries(otherNames.components).filter(([, nito]) => nito === c.name).map(([other]) => other)].join(" "), onSelect: go(docsFor(c.name)) })),
    { id: "portal", label: "Open the client portal", group: "Elsewhere", onSelect: go(PORTAL) },
    { id: "repo", label: "Open GitHub", group: "Elsewhere", onSelect: go(REPO) },
  ];
  return (
    <>
      <IconButton size="s" hierarchy="tertiary" aria-label="Find a component" aria-keyshortcuts="Control+K Meta+K" icon={<Icon d={SEARCH} />} onPress={() => setOpen(true)} />
      <CommandPalette open={open} onOpenChange={setOpen} commands={commands} label="Find a component" placeholder="Find a component" emptyLabel="Nito has no component for that" />
    </>
  );
}

/* ---- Header ---- */

function Header() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? "dark");
  const next = theme === "dark" ? "light" : "dark";
  return (
    <header className="header">
      <a className="brand" href="#main">Nito</a>
      <nav aria-label="Main">
        <a href="#tune">Tune</a>
        <a href="#components">Components</a>
        <a href="#contrast">Contrast</a>
        <a href="#agents">Agents</a>
      </nav>
      <div className="header-end">
        <a className="header-link" href={STORYBOOK}>Storybook</a>
        <a className="header-link header-repo" href={REPO}>GitHub</a>
        <Find />
        <IconButton
          size="s"
          hierarchy="tertiary"
          aria-label={`Switch to ${next} theme`}
          icon={<Icon d={theme === "dark" ? SUN : MOON} />}
          onPress={() => {
            document.documentElement.dataset.theme = next;
            try { localStorage.setItem("nito-theme", next); } catch { /* private mode: the choice lasts for this visit */ }
            setTheme(next);
          }}
        />
      </div>
    </header>
  );
}

/* ---- Hero ---- */

function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <LiquidMark />
        <h1>The liquid-glass design system you can't accidentally break</h1>
        <p className="lede">{contracts.length} React components in glass and metal. The look is locked. The edges and spacing are yours.</p>
        <div className="actions">
          <Link hierarchy="secondary" size="l" href={STORYBOOK}>Browse components</Link>
          <Link hierarchy="primary" size="l" href="#start">Get started</Link>
        </div>
      </div>
      <div className="hero-side hero-left">
        <Panel>
          <div className="stack">
            <FormField label="Work email"><Input type="email" placeholder="ana@studio.com" /></FormField>
            <FormField label="Start date"><DatePicker /></FormField>
            <Checkbox defaultChecked>Send me the agenda</Checkbox>
          </div>
        </Panel>
      </div>
      <div className="hero-side hero-right">
        <Panel>
          <div className="stack">
            <Switch defaultChecked>Client can comment</Switch>
            <Switch>Require sign-in</Switch>
            <RadioGroup aria-label="Link access" defaultValue="team">
              <Radio value="team">Only the team</Radio>
              <Radio value="link">Anyone with the link</Radio>
            </RadioGroup>
            <Button hierarchy="secondary" fullWidth>Copy link</Button>
          </div>
        </Panel>
      </div>
    </section>
  );
}

/* ---- Tune: the promise, demonstrated ---- */

const EDGES = { sharp: [2, 3, 4], soft: [4, 8, 12], round: [12, 16, 22] } as const;
const SPACING = { compact: 0.8, standard: 1, spacious: 1.25 } as const;

function Tune() {
  const [edges, setEdges] = useState<keyof typeof EDGES>("soft");
  const [spacing, setSpacing] = useState<keyof typeof SPACING>("standard");
  const vars: Record<string, string> = { "--nito-density": String(SPACING[spacing]) };
  EDGES[edges].forEach((px, i) => (vars[`--nito-radius-${i + 1}`] = `${px}px`));
  const css = `:root {\n${Object.entries(vars).map(([k, v]) => `  ${k}: ${v};`).join("\n")}\n}`;

  return (
    <section id="tune" className="section">
      <div className="section-head">
        <h2>Change the edges. The glass stays.</h2>
        <p>Set radius and density in CSS and every component follows. Glass, metal and the 44-pixel touch target don't move.</p>
      </div>
      <div className="tune">
        <div className="tune-controls">
          <FormField label="Edges">
            <SegmentedControl value={edges} onChange={(v) => setEdges(v as keyof typeof EDGES)} options={[{ value: "sharp", label: "Sharp" }, { value: "soft", label: "Soft" }, { value: "round", label: "Round" }]} />
          </FormField>
          <FormField label="Spacing">
            <SegmentedControl value={spacing} onChange={(v) => setSpacing(v as keyof typeof SPACING)} options={[{ value: "compact", label: "Compact" }, { value: "standard", label: "Standard" }, { value: "spacious", label: "Spacious" }]} />
          </FormField>
          <CodeBlock aria-label="CSS for these settings">{css}</CodeBlock>
        </div>
        <Panel className="tune-preview" style={vars as CSSProperties} title="New project">
          <div className="stack">
            <FormField label="Name" required><Input defaultValue="Harbour rebrand" /></FormField>
            <div className="pair">
              <FormField label="Owner">
                <Select defaultValue="ines" options={[{ value: "ines", label: "Inés" }, { value: "tomas", label: "Tomás" }, { value: "yuki", label: "Yuki" }]} />
              </FormField>
              <FormField label="Kick-off"><DatePicker /></FormField>
            </div>
            <Switch defaultChecked>Notify the client</Switch>
            <div className="row-end">
              <Button hierarchy="secondary">Save draft</Button>
              <Button>Create project</Button>
            </div>
          </div>
        </Panel>
      </div>
    </section>
  );
}

/* ---- Pieces: live components, grouped by job ---- */

const INVOICES = [
  { id: "1042", client: "Harbour", due: "12 Jan", total: "€2,400", status: "Sent", variant: "neutral" },
  { id: "1041", client: "Lumen", due: "8 Jan", total: "€860", status: "Paid", variant: "success" },
  { id: "1040", client: "Ostra", due: "3 Dec", total: "€5,120", status: "Overdue", variant: "danger" },
] as const;

const CITIES = ["Barcelona", "Bogotá", "Hamburg", "København", "Lima", "Málaga", "Zürich"].map((label) => ({ value: label, label }));

const SERVICES = ["Branding", "Illustration", "Print", "Signage", "Web"].map((label) => ({ value: label.toLowerCase(), label }));

const FILES = [
  { id: "drawings", label: "Drawings", icon: <Icon d={FOLDER} />, children: [{ id: "facade", label: "Facade.pdf" }, { id: "plan", label: "Floor plan.pdf" }] },
  { id: "invoices", label: "Invoices", icon: <Icon d={FOLDER} />, children: [{ id: "inv1042", label: "1042.pdf" }] },
];

function Pieces() {
  const { toast } = useToast();
  const [asking, setAsking] = useState(false);
  const [tags, setTags] = useState(["Branding", "Print", "Signage"]);
  return (
    <section id="components" className="section">
      <div className="section-head">
        <h2>Use them right here</h2>
        <p>These are the shipped components, not screenshots. Try the arrow keys, Escape and Tab.</p>
      </div>
      <Tabs defaultValue="data">
        <TabList aria-label="Component examples">
          <Tab value="data">Data</Tab>
          <Tab value="content">Content</Tab>
          <Tab value="choices">Choices</Tab>
          <Tab value="files">Files</Tab>
          <Tab value="feedback">Feedback</Tab>
          <Tab value="actions">Actions</Tab>
          <Tab value="empty">Empty states</Tab>
        </TabList>
        <TabPanel value="data">
          <div className="piece">
            <Table
              aria-label="Invoices"
              rows={[...INVOICES]}
              rowKey={(r) => r.id}
              onRowClick={(r) => toast({ title: `Invoice ${r.id}`, description: `${r.client}, due ${r.due}` })}
              columns={[
                { key: "id", header: "Invoice", cell: (r) => r.id },
                { key: "client", header: "Client", cell: (r) => r.client },
                { key: "due", header: "Due", cell: (r) => <span className="nowrap">{r.due}</span> },
                { key: "status", header: "Status", cell: (r) => <Badge size="s" variant={r.variant}>{r.status}</Badge> },
                { key: "total", header: "Total", align: "end", cell: (r) => r.total },
              ]}
            />
          </div>
        </TabPanel>
        <TabPanel value="content">
          <div className="piece piece-content">
            <Card title="Harbour rebrand" description="Due 12 January" footer={<Button hierarchy="secondary" size="s" onPress={() => toast({ title: "Reminder sent", description: "Inés will see it in the inbox." })}>Send reminder</Button>}>
              <div className="stack">
                <Progress label="Drawings approved" value={7} max={9} valueText="7 of 9" />
                <Divider />
                <AvatarGroup aria-label="People on this project" size="s" people={["Inés Marín", "Tomás Vidal", "Yuki Mori", "Lena Vogt", "Omar Said", "Ruth Klein"].map((name) => ({ name }))} />
                <div className="tags">{tags.map((t) => <Tag key={t} onRemove={() => setTags(tags.filter((x) => x !== t))}>{t}</Tag>)}</div>
              </div>
            </Card>
            <Accordion>
              <AccordionItem title="Who can open a shared link?" defaultOpen>Anyone in your team. Turn on public access to include clients.</AccordionItem>
              <AccordionItem title="How long are old versions kept?">For 90 days, then they are deleted.</AccordionItem>
              <AccordionItem title="Can I export everything?">Yes. You get one archive with files, comments and invoices.</AccordionItem>
            </Accordion>
          </div>
        </TabPanel>
        <TabPanel value="choices">
          <div className="piece piece-content">
            <Stack gap={5}>
              <FormField label="City" hint="Accents are optional."><Combobox options={CITIES} placeholder="Type to search" /></FormField>
              <FormField label="Services" hint="As many as you need."><MultiSelect options={SERVICES} defaultValue={["branding"]} /></FormField>
              <FormField label="Budget"><Slider defaultValue={4000} min={500} max={12000} step={500} formatValue={(n) => `€${n.toLocaleString("en")}`} /></FormField>
            </Stack>
            <Stack gap={5}>
              <FormField label="View"><SegmentedControl options={[{ value: "week", label: "Week" }, { value: "month", label: "Month" }, { value: "year", label: "Year" }]} defaultValue="month" /></FormField>
              <FormField label="Away"><DateRangePicker /></FormField>
              <Stack orientation="horizontal" gap={2} wrap role="group" aria-label="Status">
                <FilterChip defaultPressed count={4}>In progress</FilterChip>
                <FilterChip count={9}>Done</FilterChip>
              </Stack>
            </Stack>
          </div>
        </TabPanel>
        <TabPanel value="files">
          <div className="piece piece-content">
            <Stack gap={4}>
              <Toolbar aria-label="Files">
                <ToggleButton aria-label="Show as grid" icon={<Icon d={GRID} />} />
                <ToggleButton aria-label="Show as list" icon={<Icon d={LIST} />} defaultPressed />
                <ToolbarSeparator />
                <IconButton aria-label="Rename" icon={<Icon d={EDIT} />} onPress={() => toast({ title: "File renamed" })} />
                <IconButton aria-label="Delete" icon={<Icon d={TRASH} />} onPress={() => toast({ title: "File deleted" })} />
              </Toolbar>
              <Tree aria-label="Project files" items={FILES} defaultExpanded={["drawings"]} defaultSelected="facade" />
            </Stack>
            <FormField label="Signed contract"><FileInput accept=".pdf" maxSize={5_000_000} hint="PDF, up to 5 MB. It stays in your browser." /></FormField>
          </div>
        </TabPanel>
        <TabPanel value="feedback">
          <div className="piece piece-row">
            <Button hierarchy="secondary" onPress={() => toast({ kind: "success", title: "Invoice sent", description: "Harbour will get it in a minute." })}>Send invoice</Button>
            <Button hierarchy="secondary" variant="danger" onPress={() => setAsking(true)}>Delete invoice</Button>
          </div>
        </TabPanel>
        <TabPanel value="actions">
          {/* nito-allow: shows every look of Button side by side */}
          <div className="piece piece-row">
            <Button hierarchy="tertiary">Cancel</Button>
            <Button hierarchy="secondary">Save draft</Button>
            <Button>Publish</Button>
            <Button loading>Publishing</Button>
            <Button variant="success">Approve</Button>
            <Button variant="danger">Delete</Button>
            <Tooltip label="Search"><IconButton aria-label="Search" icon={<Icon d={SEARCH} />} /></Tooltip>
            <Menu trigger={<Button hierarchy="secondary">More actions</Button>}>
              <MenuItem onPress={() => toast({ title: "Copy saved" })}>Make a copy</MenuItem>
              <MenuItem onPress={() => toast({ title: "Project archived" })}>Archive</MenuItem>
              <MenuSeparator />
              <MenuItem variant="danger" onPress={() => toast({ title: "Project deleted" })}>Delete project</MenuItem>
            </Menu>
          </div>
        </TabPanel>
        <TabPanel value="empty">
          <div className="piece">
            <EmptyState headingLevel={3} icon={<Icon d={INBOX} />} title="No invoices yet" description="Create one and it shows up here." action={<Button hierarchy="secondary">Create invoice</Button>} />
          </div>
        </TabPanel>
      </Tabs>
      <AlertDialog
        open={asking}
        onOpenChange={setAsking}
        title="Delete invoice 1042?"
        description="Harbour won't be able to open it any more."
        cancelLabel="Keep it"
        confirmLabel="Delete invoice"
        variant="danger"
        onConfirm={() => { setAsking(false); toast({ title: "Invoice 1042 deleted" }); }}
      />
    </section>
  );
}

/* ---- Proof: the same parts in a whole product ---- */

function Proof() {
  return (
    <section className="section proof">
      <div className="section-head">
        <h2>Then use a whole product</h2>
        <p>Marea is a made-up design studio. Its client portal is built only with Nito: sign in, approve a drawing, question an invoice, change the density.</p>
        <p><Link hierarchy="secondary" href={PORTAL}>Open the client portal</Link></p>
      </div>
      <a className="proof-shot" href={PORTAL} tabIndex={-1} aria-hidden="true">
        <img className="on-dark" src="/portal-dark.webp" width="1280" height="800" alt="" loading="lazy" />
        <img className="on-light" src="/portal-light.webp" width="1280" height="800" alt="" loading="lazy" />
      </a>
    </section>
  );
}

/* ---- Measured: numbers read from the contracts at build time ---- */

type Ratios = { text?: number; icon?: number };
interface Contract {
  name: string;
  intent: { purpose: string };
  $extensions?: { nito?: { a11y?: { measured: string; worstContrast: { dark: Ratios; light: Ratios } } } };
}
const contracts = Object.values(
  import.meta.glob<Contract>("../../../contracts/components/*/*.contract.json", { eager: true, import: "default" }),
);
const measuredOn = contracts.find((c) => c.$extensions?.nito?.a11y)?.$extensions?.nito?.a11y?.measured;

// How close to its own limit: 4.5 for text, 3 for icons.
const margin = (c: Contract) => {
  const w = c.$extensions?.nito?.a11y?.worstContrast;
  const at = (n: number | undefined, limit: number) => (n ?? Infinity) / limit;
  return Math.min(at(w?.dark.text, 4.5), at(w?.light.text, 4.5), ...(w?.dark.text ? [] : [at(w?.dark.icon, 3), at(w?.light.icon, 3)]));
};
// Closest to the limit first: those are the numbers worth checking.
const byRisk = [...contracts].sort((a, b) => margin(a) - margin(b) || a.name.localeCompare(b.name));
const FIRST = 8;

const ratio = (c: Contract, theme: "dark" | "light") => {
  const r = c.$extensions?.nito?.a11y?.worstContrast[theme];
  if (!r) return c.name === "Radio" ? "In RadioGroup" : "No text or icon";
  return r.text ? `${r.text.toFixed(2)}:1` : `${r.icon!.toFixed(2)}:1 icon`;
};
// Radio has no stories of its own; it is documented with its group.
const docsFor = (name: string) => `${STORYBOOK}?path=/docs/primitives-${name === "Radio" ? "radiogroup" : name.toLowerCase()}--docs`;

function Measured() {
  const [all, setAll] = useState(false);
  return (
    <section id="contrast" className="section measured">
      <div className="section-head">
        <h2>Contrast measured on the glass</h2>
        <p>Automated checkers can't judge text on a blurred, moving surface. Nito renders every story, reads the pixels and records the worst one it finds.</p>
        <p>WCAG AA asks for 4.5:1 on text and 3:1 on icons. Every component passes in both themes.</p>
        {measuredOn && <p className="note">Lowest ratio per component, measured {new Date(measuredOn).toLocaleDateString("en", { dateStyle: "long", timeZone: "UTC" })}. Hover states and screen readers aren't covered yet.</p>}
      </div>
      <div className="stack">
      <Table
        aria-label="Lowest contrast per component"
        size="s"
        rows={all ? byRisk : byRisk.slice(0, FIRST)}
        rowKey={(c) => c.name}
        columns={[
          { key: "name", header: "Component", cell: (c) => <Link href={docsFor(c.name)}>{c.name}</Link> },
          { key: "dark", header: "Dark", align: "end", cell: (c) => ratio(c, "dark") },
          { key: "light", header: "Light", align: "end", cell: (c) => ratio(c, "light") },
        ]}
      />
      <div className="actions">
        <Button hierarchy="tertiary" aria-expanded={all} onPress={() => setAll(!all)}>{all ? `Show the ${FIRST} closest to the limit` : `Show all ${byRisk.length}`}</Button>
      </div>
      </div>
    </section>
  );
}

/* ---- Agents ---- */

const excerpt = JSON.stringify(
  {
    name: buttonContract.name,
    axes: { hierarchy: { values: buttonContract.axes.hierarchy.values, default: buttonContract.axes.hierarchy.default } },
    guidance: { donts: buttonContract.guidance.donts.slice(0, 3).map(({ case: when, useInstead }) => ({ case: when, useInstead })) },
  },
  null,
  2,
).replace(/\[\s+("[^\]{]*")\s+\]/g, (_, list: string) => `[${list.replace(/\s+/g, " ")}]`) // short lists on one line
  .replace(/\{\s+("case"[^}]*?)\s+\}/g, (_, pair: string) => `{ ${pair.replace(/\s+/g, " ")} }`);

function Agents() {
  return (
    <section id="agents" className="section agents">
      <div className="section-head">
        <h2>Your agent reads the contract first</h2>
        <p>Each component has a JSON contract: what it's for, when to use something else, which values exist and which tokens it paints with.</p>
        <p>A check compares contract and code, so the instructions your agent follows match what ships.</p>
        <p>The repository also has an MCP server, four agent skills and an llms.txt, so an agent can look up a component instead of guessing one.</p>
        <p><Link href={`${REPO}/tree/main/contracts`}>Read the contracts</Link></p>
      </div>
      <CodeBlock aria-label="Excerpt from Button.contract.json">{excerpt}</CodeBlock>
    </section>
  );
}

/* ---- Start ---- */

const INSTALL = `git clone ${REPO}.git\ncd nito-design-system\nnpm install\nnpm run storybook`;

function Start() {
  return (
    <section id="start" className="section start">
      <Panel>
        <div className="start-body">
          <div className="stack">
            <h2>Run it locally</h2>
            <p>Nito isn't on npm yet. Clone the repository and Storybook opens with every component.</p>
          </div>
          <div className="stack">
            <CodeBlock aria-label="Setup commands">{INSTALL}</CodeBlock>
            <div className="actions">
              <Link href={REPO}>View on GitHub</Link>
            </div>
          </div>
        </div>
      </Panel>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>Nito Design System. MIT licensed. Built by <Link href="https://github.com/juancodez">Juan Gomez-Vara</Link>.</p>
      <nav aria-label="Footer">
        <a href={STORYBOOK}>Storybook</a>
        <a href={REPO}>GitHub</a>
        <a href={`${REPO}/tree/main/docs/ADR`}>Decisions</a>
        <a href={`${REPO}/blob/main/Roadmap.md`}>Roadmap</a>
      </nav>
    </footer>
  );
}
