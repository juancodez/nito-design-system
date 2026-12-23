import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Button } from "../Button/Button";
import { IconButton } from "../IconButton/IconButton";
import { Input } from "../Input/Input";
import { Checkbox } from "../Checkbox/Checkbox";
import { Switch } from "../Switch/Switch";
import { Select } from "../Select/Select";
import { RadioGroup } from "../RadioGroup/RadioGroup";
import { Radio } from "../Radio/Radio";
import { DatePicker } from "../DatePicker/DatePicker";
import { Dialog } from "../Dialog/Dialog";
import { Table } from "../Table/Table";
import { Tabs, TabList, Tab, TabPanel } from "../Tabs/Tabs";
import { EmptyState } from "../EmptyState/EmptyState";
import { FormField } from "../FormField/FormField";
import { ToastProvider, useToast } from "../Toast/Toast";

const meta: Meta = {
  title: "Patterns/Fase 3",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: { description: {
      component: "Fase 3 per ADR 011: Formularios / Navegación / Estados vacíos / Confirmaciones. Composition patterns from Fase 1+2 primitives — no new components, just arrangements."
    }},
  },
};
export default meta;
type Story = StoryObj;

const CloseIcon = () => (
  <svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 4-8 8M4 4l8 8"/></svg>
);
const SearchIcon = () => (
  <svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="7" cy="7" r="5"/><path d="m14 14-3-3"/></svg>
);
const InboxIcon = () => (
  <svg viewBox="0 0 48 48" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 28h10l2 6h12l2-6h10M6 28 12 10a2 2 0 0 1 2-2h20a2 2 0 0 1 2 2l6 18v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8z"/></svg>
);

/* ============================================================
 *  FORMULARIOS — login form with full FormField wrapping
 * ============================================================ */
export const Formularios_LoginForm: Story = {
  render: () => {
    const [email, setEmail] = useState("");
    const [password, setPw] = useState("");
    const [remember, setRemember] = useState(true);
    const [submitted, setSubmitted] = useState(false);
    const emailError = submitted && !email.includes("@") ? "Please enter a valid email." : undefined;
    const pwError = submitted && password.length < 8 ? "Password must be at least 8 characters." : undefined;
    return (
      <div style={{ padding: 40, maxWidth: 400 }}>
        <h2 style={{ color: "var(--nito-text-interactive)", fontFamily: "Outfit, system-ui, sans-serif", margin: 0, marginBottom: 20 }}>Sign in</h2>
        <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <FormField label="Email" required error={emailError}>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          </FormField>
          <FormField label="Password" required error={pwError} hint="At least 8 characters.">
            <Input type="password" value={password} onChange={(e) => setPw(e.target.value)} />
          </FormField>
          <Checkbox checked={remember} onChange={setRemember}>Remember me on this device</Checkbox>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 8 }}>
            <Button hierarchy="tertiary" type="reset">Clear</Button>
            <Button type="submit">Sign in</Button>
          </div>
        </form>
      </div>
    );
  },
};

export const Formularios_SignupMulti: Story = {
  render: () => (
    <div style={{ padding: 40, maxWidth: 480 }}>
      <h2 style={{ color: "var(--nito-text-interactive)", fontFamily: "Outfit, system-ui, sans-serif", margin: 0, marginBottom: 20 }}>Create your account</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <FormField label="First name" required><Input placeholder="Juan" /></FormField>
        <FormField label="Last name" required><Input placeholder="Gomez-Vara" /></FormField>
      </div>
      <div style={{ marginTop: 16 }}>
        <FormField label="Email" required><Input type="email" placeholder="you@example.com" /></FormField>
      </div>
      <div style={{ marginTop: 16 }}>
        <FormField label="Country" required>
          <Select options={[{value:"de",label:"Germany"},{value:"es",label:"Spain"},{value:"us",label:"United States"}]} placeholder="Pick country" />
        </FormField>
      </div>
      <div style={{ marginTop: 16 }}>
        <FormField label="Plan" required>
          <RadioGroup aria-label="Plan" defaultValue="pro">
            <Radio value="free">Free — $0/mo</Radio>
            <Radio value="pro">Pro — $19/mo</Radio>
            <Radio value="team">Team — $49/mo</Radio>
          </RadioGroup>
        </FormField>
      </div>
      <div style={{ marginTop: 16 }}>
        <Checkbox required>I agree to the Terms and Privacy Policy</Checkbox>
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 20 }}>
        <Button>Create account</Button>
      </div>
    </div>
  ),
};

/* ============================================================
 *  NAVEGACIÓN — Tabs + top-bar + settings nav
 * ============================================================ */
export const Navegacion_Settings: Story = {
  render: () => (
    <div style={{ padding: 40, minHeight: "70vh" }}>
      <Tabs defaultValue="account">
        <TabList aria-label="Account settings">
          <Tab value="account">Account</Tab>
          <Tab value="notifications">Notifications</Tab>
          <Tab value="billing">Billing</Tab>
          <Tab value="team">Team</Tab>
          <Tab value="danger">Danger zone</Tab>
        </TabList>
        <TabPanel value="account">
          <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 400, marginTop: 20 }}>
            <FormField label="Display name"><Input defaultValue="Juan" /></FormField>
            <FormField label="Email"><Input type="email" defaultValue="juan@example.com" readOnly /></FormField>
            <div><Button>Save changes</Button></div>
          </div>
        </TabPanel>
        <TabPanel value="notifications">
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 20, maxWidth: 400 }}>
            <Switch defaultChecked>Push notifications</Switch>
            <Switch>Email digest (weekly)</Switch>
            <Switch defaultChecked>Share anonymous analytics</Switch>
          </div>
        </TabPanel>
        <TabPanel value="billing">
          <div style={{ marginTop: 20 }}>
            <p style={{ color: "var(--nito-text-dim)", fontFamily: "Outfit, system-ui, sans-serif" }}>Current plan: Pro — $19/mo</p>
            <div style={{ marginTop: 12 }}><Button hierarchy="secondary">Manage subscription</Button></div>
          </div>
        </TabPanel>
        <TabPanel value="team">Team members — invite, roles, permissions.</TabPanel>
        <TabPanel value="danger">
          <div style={{ marginTop: 20 }}>
            <p style={{ color: "var(--nito-text-dim)", fontFamily: "Outfit, system-ui, sans-serif" }}>Permanently delete your account and all data.</p>
            <div style={{ marginTop: 12 }}><Button variant="danger" hierarchy="secondary">Delete account</Button></div>
          </div>
        </TabPanel>
      </Tabs>
    </div>
  ),
};

/* ============================================================
 *  ESTADOS VACÍOS — EmptyState in table + list + search contexts
 * ============================================================ */
export const EstadosVacios_EmptyTable: Story = {
  render: () => (
    <div style={{ padding: 40, boxSizing: "border-box", inlineSize: "min(800px, 100vw - 2rem)" }}>
      <h2 style={{ color: "var(--nito-text-interactive)", fontFamily: "Outfit, system-ui, sans-serif", margin: 0, marginBottom: 16 }}>Invoices</h2>
      <Table
        aria-label="Invoices"
        rowKey={(r: any) => r.id}
        rows={[]}
        emptyMessage={
          <EmptyState
            icon={<InboxIcon />}
            title="No invoices yet"
            description="Your first invoice will appear here after your first customer pays."
            action={<Button>Create invoice</Button>}
          />
        }
        columns={[
          { key: "id", header: "Invoice", cell: (r: any) => r.id },
          { key: "customer", header: "Customer", cell: (r: any) => r.customer },
          { key: "amount", header: "Amount", align: "end", cell: (r: any) => r.amount },
        ]}
      />
    </div>
  ),
};

export const EstadosVacios_SearchNoResults: Story = {
  render: () => (
    <div style={{ padding: 40, boxSizing: "border-box", inlineSize: "min(600px, 100vw - 2rem)" }}>
      <Input iconStart={<SearchIcon />} defaultValue="metallic xyz" aria-label="Search" />
      <div style={{ marginTop: 40 }}>
        <EmptyState
          icon={<InboxIcon />}
          title='No results for "metallic xyz"'
          description="Try different keywords or check for typos."
          action={<Button hierarchy="secondary">Clear search</Button>}
        />
      </div>
    </div>
  ),
};

/* ============================================================
 *  CONFIRMACIONES — Dialog + Toast feedback
 * ============================================================ */
function ConfirmationFlow() {
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  return (
    <div style={{ padding: 40 }}>
      <h2 style={{ color: "var(--nito-text-interactive)", fontFamily: "Outfit, system-ui, sans-serif", margin: 0, marginBottom: 16 }}>Account settings</h2>
      <div style={{ display: "flex", gap: 10 }}>
        <Button onPress={() => toast({ kind: "success", title: "Saved", description: "Your changes are safe." })}>Save</Button>
        <Button variant="danger" hierarchy="secondary" onPress={() => setDialogOpen(true)}>Delete account</Button>
      </div>
      <Dialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title="Delete account?"
        description="This is permanent. All your data will be removed within 30 days and cannot be recovered."
        footer={
          <>
            <Button hierarchy="secondary" onPress={() => setDialogOpen(false)}>Cancel</Button>
            <Button variant="danger" onPress={() => {
              setDialogOpen(false);
              toast({ kind: "danger", title: "Account deletion queued", description: "You can still cancel in your Account Activity log." });
            }}>Yes, delete</Button>
          </>
        }
      >
        <p>Type <strong>DELETE</strong> to confirm.</p>
        <div style={{ marginTop: 10 }}><Input aria-label="Confirm" placeholder="DELETE" /></div>
      </Dialog>
    </div>
  );
}

export const Confirmaciones_Flow: Story = {
  render: () => (
    <ToastProvider>
      <ConfirmationFlow />
    </ToastProvider>
  ),
};

/* ============================================================
 *  THE WHOLE Nito PACKAGE IN ONE SCREEN
 * ============================================================ */
export const Showcase: Story = {
  render: () => (
    <div style={{ padding: 40, minHeight: "100vh", color: "var(--nito-text-interactive)", fontFamily: "Outfit, system-ui, sans-serif" }}>
      <h1 style={{ margin: 0, marginBottom: 20 }}>Nito Design System — 15 components</h1>
      <p style={{ color: "var(--nito-text-dim)", marginBottom: 30 }}>Fase 1 primitives + Fase 2 compounds + Fase 3 patterns.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: 40 }}>
        <div>
          <h2>Form primitives</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 320 }}>
            <FormField label="Email"><Input type="email" placeholder="you@example.com" /></FormField>
            <FormField label="Plan">
              <Select options={[{value:"free",label:"Free"},{value:"pro",label:"Pro"}]} placeholder="Choose" />
            </FormField>
            <FormField label="Date"><DatePicker /></FormField>
            <Checkbox defaultChecked>Remember me</Checkbox>
            <Switch defaultChecked>Dark mode</Switch>
          </div>
        </div>
        <div>
          <h2>Actions</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
            <Button hierarchy="tertiary">Back</Button>
            <Button hierarchy="secondary">Cancel</Button>
            <Button>Save changes</Button>
            <Button variant="danger" hierarchy="secondary">Delete</Button>
            <IconButton aria-label="Close" icon={<CloseIcon />} />
          </div>
          <h2>Radio</h2>
          <RadioGroup aria-label="Size" defaultValue="m" orientation="horizontal">
            <Radio value="s">Small</Radio>
            <Radio value="m">Medium</Radio>
            <Radio value="l">Large</Radio>
          </RadioGroup>
        </div>
      </div>
    </div>
  ),
};
