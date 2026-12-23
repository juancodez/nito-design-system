import { useState, type AnchorHTMLAttributes, type CSSProperties, type ReactNode } from "react";
import {
  Button, Checkbox, DatePicker, Dialog, EmptyState, FormField, IconButton, Input, Radio, RadioGroup,
  Select, Switch, Tab, Table, TabList, TabPanel, Tabs, ToastProvider, useToast,
} from "@nito/react";
import buttonContract from "../../../contracts/components/Button/Button.contract.json";
import { LiquidMark } from "./LiquidMark";

const REPO = "https://github.com/juancodez/nito-design-system";
const STORYBOOK = "/storybook/";

export function App() {
  return (
    <ToastProvider>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Tune />
        <Pieces />
        <Measured />
        <Agents />
        <Start />
      </main>
      <Footer />
    </ToastProvider>
  );
}

/* ---- Shared ---- */

/** Navigation is a link, not a Button (see Button's contract, notFor). Nito has no Link yet, so the rim is drawn here from its tokens. */
function LinkButton({ hierarchy = "secondary", ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { hierarchy?: "primary" | "secondary" }) {
  return <a className="link-button" data-hierarchy={hierarchy} {...rest} />;
}

function Panel({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return <div className={`panel ${className}`} style={style}><div className="panel-body">{children}</div></div>;
}

function Code({ children, label }: { children: string; label: string }) {
  return <pre className="code" tabIndex={0} role="region" aria-label={label}><code>{children}</code></pre>;
}

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const SUN = "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4";
const MOON = "M20.9 13.5A9 9 0 1 1 10.5 3.1a7 7 0 0 0 10.4 10.4z";
const SEARCH = "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M21 21l-5-5";
const INBOX = "M3 13h5l1.5 3h5L16 13h5M3 13l3-8h12l3 8v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z";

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
        <a className="header-link" href={REPO}>GitHub</a>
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
        <p className="lede">Fifteen React components in glass and metal. The look is locked. The edges and spacing are yours.</p>
        <div className="actions">
          <LinkButton href={STORYBOOK}>Browse components</LinkButton>
          <LinkButton hierarchy="primary" href="#start">Get started</LinkButton>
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

const EDGES = { sharp: [2, 3, 4], soft: [6, 8, 12], round: [12, 16, 22] } as const;
const SPACING = { compact: 0.75, standard: 1, spacious: 1.35 } as const;
const BASE_SPACE = [4, 8, 12, 16, 20, 24];

function Tune() {
  const [edges, setEdges] = useState<keyof typeof EDGES>("soft");
  const [spacing, setSpacing] = useState<keyof typeof SPACING>("standard");
  const vars: Record<string, string> = {};
  EDGES[edges].forEach((px, i) => (vars[`--nito-radius-${i + 1}`] = `${px}px`));
  BASE_SPACE.forEach((px, i) => (vars[`--nito-space-${i + 1}`] = `${Math.round(px * SPACING[spacing])}px`));
  const css = `:root {\n${Object.entries(vars).map(([k, v]) => `  ${k}: ${v};`).join("\n")}\n}`;

  return (
    <section id="tune" className="section">
      <div className="section-head">
        <h2>Change the edges. The glass stays.</h2>
        <p>Set radius and spacing in CSS and every component follows. Glass, metal and the 44-pixel touch target don't move.</p>
      </div>
      <div className="tune">
        <div className="tune-controls">
          <FormField label="Edges">
            <RadioGroup value={edges} onChange={(v) => setEdges(v as keyof typeof EDGES)} orientation="horizontal">
              <Radio value="sharp">Sharp</Radio>
              <Radio value="soft">Soft</Radio>
              <Radio value="round">Round</Radio>
            </RadioGroup>
          </FormField>
          <FormField label="Spacing">
            <RadioGroup value={spacing} onChange={(v) => setSpacing(v as keyof typeof SPACING)} orientation="horizontal">
              <Radio value="compact">Compact</Radio>
              <Radio value="standard">Standard</Radio>
              <Radio value="spacious">Spacious</Radio>
            </RadioGroup>
          </FormField>
          <Code label="CSS for these settings">{css}</Code>
        </div>
        <Panel className="tune-preview" style={vars as CSSProperties}>
          <h3>New project</h3>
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
  { id: "1042", client: "Harbour", due: "12 Jan", total: "€2,400" },
  { id: "1041", client: "Lumen", due: "8 Jan", total: "€860" },
  { id: "1040", client: "Ostra", due: "3 Jan", total: "€5,120" },
];

function Pieces() {
  const { toast } = useToast();
  const [asking, setAsking] = useState(false);
  return (
    <section id="components" className="section">
      <div className="section-head">
        <h2>Use them right here</h2>
        <p>These are the shipped components, not screenshots. Try the arrow keys, Escape and Tab.</p>
      </div>
      <Tabs defaultValue="data">
        <TabList aria-label="Component examples">
          <Tab value="data">Data</Tab>
          <Tab value="feedback">Feedback</Tab>
          <Tab value="actions">Actions</Tab>
          <Tab value="empty">Empty states</Tab>
        </TabList>
        <TabPanel value="data">
          <div className="piece">
            <Table
              aria-label="Invoices"
              rows={INVOICES}
              rowKey={(r) => r.id}
              onRowClick={(r) => toast({ title: `Invoice ${r.id}`, description: `${r.client}, due ${r.due}` })}
              columns={[
                { key: "id", header: "Invoice", cell: (r) => r.id },
                { key: "client", header: "Client", cell: (r) => r.client },
                { key: "due", header: "Due", cell: (r) => <span className="nowrap">{r.due}</span> },
                { key: "total", header: "Total", align: "end", cell: (r) => r.total },
              ]}
            />
          </div>
        </TabPanel>
        <TabPanel value="feedback">
          <div className="piece piece-row">
            <Button hierarchy="secondary" onPress={() => toast({ kind: "success", title: "Invoice sent", description: "Harbour will get it in a minute." })}>Send invoice</Button>
            <Button hierarchy="secondary" variant="danger" onPress={() => setAsking(true)}>Delete invoice</Button>
          </div>
        </TabPanel>
        <TabPanel value="actions">
          <div className="piece piece-row">
            <Button hierarchy="tertiary">Cancel</Button>
            <Button hierarchy="secondary">Save draft</Button>
            <Button>Publish</Button>
            <Button loading>Publishing</Button>
            <Button variant="success">Approve</Button>
            <Button variant="danger">Delete</Button>
            <IconButton aria-label="Search" icon={<Icon d={SEARCH} />} />
          </div>
        </TabPanel>
        <TabPanel value="empty">
          <div className="piece">
            <EmptyState headingLevel={3} icon={<Icon d={INBOX} />} title="No invoices yet" description="Create one and it shows up here." action={<Button hierarchy="secondary">Create invoice</Button>} />
          </div>
        </TabPanel>
      </Tabs>
      <Dialog
        open={asking}
        onOpenChange={setAsking}
        title="Delete invoice 1042?"
        description="Harbour won't be able to open it any more."
        footer={
          <>
            <Button hierarchy="secondary" onPress={() => setAsking(false)}>Keep it</Button>
            <Button variant="danger" onPress={() => { setAsking(false); toast({ title: "Invoice 1042 deleted" }); }}>Delete invoice</Button>
          </>
        }
      />
    </section>
  );
}

/* ---- Measured: numbers read from the contracts at build time ---- */

type Ratios = { text?: number; icon?: number };
interface Contract {
  name: string;
  $extensions?: { nito?: { a11y?: { measured: string; worstContrast: { dark: Ratios; light: Ratios } } } };
}
const contracts = Object.values(
  import.meta.glob<Contract>("../../../contracts/components/*/*.contract.json", { eager: true, import: "default" }),
);
const measuredOn = contracts.find((c) => c.$extensions?.nito?.a11y)?.$extensions?.nito?.a11y?.measured;

const ratio = (c: Contract, theme: "dark" | "light") => {
  const r = c.$extensions?.nito?.a11y?.worstContrast[theme];
  if (!r) return "In RadioGroup";
  return r.text ? `${r.text.toFixed(2)}:1` : `${r.icon!.toFixed(2)}:1 icon`;
};
// Radio has no stories of its own; it is documented with its group.
const docsFor = (name: string) => `${STORYBOOK}?path=/docs/primitives-${name === "Radio" ? "radiogroup" : name.toLowerCase()}--docs`;

function Measured() {
  return (
    <section id="contrast" className="section measured">
      <div className="section-head">
        <h2>Contrast measured on the glass</h2>
        <p>Automated checkers can't judge text on a blurred, moving surface. Nito renders every story, reads the pixels and records the worst one it finds.</p>
        <p>WCAG AA asks for 4.5:1 on text and 3:1 on icons. Every component passes in both themes.</p>
        {measuredOn && <p className="note">Lowest ratio per component, measured {new Date(measuredOn).toLocaleDateString("en", { dateStyle: "long", timeZone: "UTC" })}. Hover states and screen readers aren't covered yet.</p>}
      </div>
      <Table
        aria-label="Lowest contrast per component"
        size="s"
        rows={contracts}
        rowKey={(c) => c.name}
        columns={[
          { key: "name", header: "Component", cell: (c) => <a href={docsFor(c.name)}>{c.name}</a> },
          { key: "dark", header: "Dark", align: "end", cell: (c) => ratio(c, "dark") },
          { key: "light", header: "Light", align: "end", cell: (c) => ratio(c, "light") },
        ]}
      />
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
);

function Agents() {
  return (
    <section id="agents" className="section agents">
      <div className="section-head">
        <h2>Your agent reads the contract first</h2>
        <p>Each component has a JSON contract: what it's for, when to use something else, which values exist and which tokens it paints with.</p>
        <p>A check compares contract and code, so the instructions your agent follows match what ships.</p>
        <p><a href={`${REPO}/tree/main/contracts`}>Read the contracts</a></p>
      </div>
      <Code label="Excerpt from Button.contract.json">{excerpt}</Code>
    </section>
  );
}

/* ---- Start ---- */

const INSTALL = `git clone ${REPO}.git\ncd nito-design-system\nnpm install\nnpm run storybook`;

function Start() {
  const { toast } = useToast();
  const copy = () =>
    navigator.clipboard.writeText(INSTALL).then(
      () => toast({ kind: "success", title: "Commands copied" }),
      () => toast({ kind: "danger", title: "Couldn't copy", description: "Select the commands and copy them by hand." }),
    );
  return (
    <section id="start" className="section start">
      <Panel>
        <h2>Run it locally</h2>
        <p>Nito isn't on npm yet. Clone the repository and Storybook opens with every component.</p>
        <Code label="Setup commands">{INSTALL}</Code>
        <div className="actions">
          <LinkButton href={REPO}>View on GitHub</LinkButton>
          <Button onPress={copy}>Copy commands</Button>
        </div>
      </Panel>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>Nito Design System. MIT licensed. Built by <a href="https://github.com/juancodez">Juan Gomez-Vara</a>.</p>
      <nav aria-label="Footer">
        <a href={STORYBOOK}>Storybook</a>
        <a href={REPO}>GitHub</a>
        <a href={`${REPO}/tree/main/docs/ADR`}>Decisions</a>
        <a href={`${REPO}/blob/main/Roadmap.md`}>Roadmap</a>
      </nav>
    </footer>
  );
}
