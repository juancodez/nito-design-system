import type { Meta, StoryObj } from "@storybook/react";
import { IconButton } from "./IconButton";

// Tiny inline icons — Nito doesn't ship an icon library (ADR 005).
// These are stand-ins; consumers bring their own (Lucide, Phosphor, custom).
const GearIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);
const TrashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
  </svg>
);
const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);
const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

const meta: Meta<typeof IconButton> = {
  title: "Primitives/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  args: {
    "aria-label": "Open settings",
    icon: <GearIcon />,
  },
  argTypes: {
    size:      { control: "inline-radio", options: ["xs", "s", "m", "l"] },
    hierarchy: { control: "inline-radio", options: ["primary", "secondary", "tertiary"] },
    variant:   { control: "select", options: ["neutral", "brand", "success", "warning", "danger"] },
    disabled:  { control: "boolean" },
    loading:   { control: "boolean" },
    onPress:   { action: "pressed" },
  },
  parameters: {
    docs: {
      description: {
        component: [
          "Nito IconButton — Button's icon-only cousin. Contract: `contracts/components/IconButton/IconButton.contract.json`.",
          "**aria-label is REQUIRED** at the TypeScript type level — that's what Button couldn't enforce and why IconButton exists.",
          "Default hierarchy is **secondary** (chrome edge), not primary. An icon-only control almost never deserves the view's primary emphasis.",
          "At size='xs' the visible square shrinks to 32×32; consumers must ensure ≥6px gap around for WCAG 2.5.5 pointer target.",
        ].join("\n\n"),
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof IconButton>;

export const Default: Story = {};

export const Primary: Story = {
  args: { hierarchy: "primary", "aria-label": "Confirm" },
};

export const Tertiary: Story = {
  args: { hierarchy: "tertiary", "aria-label": "Close", icon: <CloseIcon /> },
};

export const DangerSecondary: Story = {
  args: { variant: "danger", hierarchy: "secondary", "aria-label": "Delete row", icon: <TrashIcon /> },
};

export const Loading: Story = {
  args: { loading: true, "aria-label": "Saving" },
};

export const Disabled: Story = {
  args: { disabled: true, "aria-label": "Settings (disabled)" },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <IconButton aria-label="Search (xs)" icon={<SearchIcon />} size="xs" />
      <IconButton aria-label="Search (s)" icon={<SearchIcon />} size="s" />
      <IconButton aria-label="Search (m)" icon={<SearchIcon />} size="m" />
      <IconButton aria-label="Search (l)" icon={<SearchIcon />} size="l" />
    </div>
  ),
};

export const Toolbar: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 4, padding: 4, borderRadius: 8, background: "var(--nito-overlay-subtle)" }}>
      <IconButton aria-label="Search" icon={<SearchIcon />} size="xs" hierarchy="tertiary" />
      <IconButton aria-label="Settings" icon={<GearIcon />} size="xs" hierarchy="tertiary" />
      <IconButton aria-label="Delete" icon={<TrashIcon />} size="xs" hierarchy="tertiary" variant="danger" />
      <IconButton aria-label="Close" icon={<CloseIcon />} size="xs" hierarchy="tertiary" />
    </div>
  ),
  parameters: {
    docs: { description: { story: "Dense toolbar — xs size + tertiary hierarchy. Each button needs its own aria-label." } },
  },
};

export const OverImage: Story = {
  globals: { theme: "dark" }, // a dark image needs dark-theme ink for text outside the glass
  parameters: { backgrounds: { default: "image-backdrop" } },
  render: () => (
    <div style={{ display: "flex", gap: 8 }}>
      <IconButton aria-label="Tertiary (close)" icon={<CloseIcon />} hierarchy="tertiary" />
      <IconButton aria-label="Secondary (search)" icon={<SearchIcon />} hierarchy="secondary" />
      <IconButton aria-label="Primary (confirm)" icon={<GearIcon />} hierarchy="primary" />
    </div>
  ),
};
