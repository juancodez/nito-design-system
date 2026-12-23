import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);
const AtIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4" />
    <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
  </svg>
);

const meta: Meta<typeof Input> = {
  title: "Primitives/Input",
  component: Input,
  tags: ["autodocs"],
  args: {
    "aria-label": "Email address",
    placeholder: "you@example.com",
  },
  argTypes: {
    size:     { control: "inline-radio", options: ["s", "m", "l"] },
    variant:  { control: "inline-radio", options: ["neutral", "danger", "success"] },
    invalid:  { control: "boolean" },
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
    required: { control: "boolean" },
    type:     { control: "select", options: ["text", "email", "password", "search", "url", "tel", "number"] },
    onChange: { action: "changed" },
  },
  parameters: {
    docs: {
      description: {
        component: [
          "Nito Input — the first form primitive. Contract: `contracts/components/Input/Input.contract.json`.",
          "**No visible label by design** — labeling is `FormField`'s job. Use `aria-label` for standalone inputs.",
          "**Rim stays chrome on focus** — the gold goes to the FOCUS RING, not the rim. Form controls that light up gold-on-focus read as 'pressable', which an input is not.",
          "`variant='danger'` or `invalid=true` swaps the rim to danger-metal + sets `aria-invalid=true`. Always pair with text explaining the error (color alone fails WCAG 1.4.1).",
        ].join("\n\n"),
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {};

export const Filled: Story = {
  args: { defaultValue: "juan@gomez-vara.com" },
};

export const WithIconStart: Story = {
  args: { iconStart: <SearchIcon />, placeholder: "Search", type: "search", "aria-label": "Search" },
};

export const WithIconEnd: Story = {
  args: { iconEnd: <AtIcon />, defaultValue: "juan", placeholder: "username" },
};

export const Invalid: Story = {
  args: { invalid: true, defaultValue: "not-an-email", "aria-describedby": "email-error" },
  render: (args) => (
    <div style={{ display: "inline-flex", flexDirection: "column", gap: 6 }}>
      <Input {...args} />
      <span id="email-error" style={{ color: "var(--nito-danger-9)", fontSize: 13, fontFamily: "Outfit, system-ui, sans-serif" }}>
        Please enter a valid email address.
      </span>
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "disabled" },
};

export const ReadOnly: Story = {
  args: { readOnly: true, defaultValue: "readonly value" },
};

export const Password: Story = {
  args: { type: "password", defaultValue: "secret123", "aria-label": "Password" },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Input size="s" placeholder="Small" aria-label="Small" />
      <Input size="m" placeholder="Medium" aria-label="Medium" />
      <Input size="l" placeholder="Large" aria-label="Large" />
    </div>
  ),
};

export const FormRow: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, inlineSize: "min(320px, 100vw - 2rem)" }}>
      <Input iconStart={<AtIcon />} type="email" placeholder="you@example.com" aria-label="Email" required />
      <Input type="password" placeholder="••••••••" aria-label="Password" required />
    </div>
  ),
  parameters: {
    docs: { description: { story: "Two inputs in a stack — what a login form looks like with just the Input primitive. FormField will wrap label + hint + error in Fase 3." } },
  },
};

export const OverImage: Story = {
  globals: { theme: "dark" }, // a dark image needs dark-theme ink for text outside the glass
  parameters: { backgrounds: { default: "image-backdrop" } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Input iconStart={<SearchIcon />} placeholder="Search anything" aria-label="Search" />
      <Input iconStart={<AtIcon />} type="email" placeholder="you@example.com" aria-label="Email" />
    </div>
  ),
};
