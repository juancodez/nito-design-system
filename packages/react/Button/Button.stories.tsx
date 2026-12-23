import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Primitives/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    children: "Save changes",
  },
  argTypes: {
    size:      { control: "inline-radio", options: ["s", "m", "l"] },
    hierarchy: { control: "inline-radio", options: ["primary", "secondary", "tertiary"] },
    variant:   { control: "select", options: ["neutral", "brand", "success", "warning", "danger"] },
    disabled:  { control: "boolean" },
    loading:   { control: "boolean" },
    fullWidth: { control: "boolean" },
    onPress:   { action: "pressed" },
  },
  parameters: {
    docs: {
      description: {
        component: [
          "Nito Button — the first primitive. Contract: `contracts/components/Button/Button.contract.json`.",
          "**Hierarchy carries emphasis, not color.** primary = gold edge, secondary = chrome edge, tertiary = no glass.",
          "One `hierarchy='primary'` per view — enforced by lint in CI (not yet).",
          "`loading` swaps iconStart to Spinner at the same size — width does not change.",
        ].join("\n\n"),
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// --- happy path ----------------------------------------------------------

export const Primary: Story = {};

export const Secondary: Story = {
  args: { hierarchy: "secondary" },
};

export const Tertiary: Story = {
  args: { hierarchy: "tertiary", children: "Back" },
};

// --- size ladder ---------------------------------------------------------

export const SizeSmall: Story = {
  args: { size: "s", children: "Small" },
};

export const SizeLarge: Story = {
  args: { size: "l", children: "Large" },
};

// --- variant × hierarchy -------------------------------------------------

export const DangerSecondary: Story = {
  args: { variant: "danger", hierarchy: "secondary", children: "Delete account" },
  parameters: {
    docs: { description: { story: "Destructive confirmation — `variant='danger'` + `hierarchy='secondary'`. Never a 'danger-quiet' hack." } },
  },
};

export const SuccessPrimary: Story = {
  args: { variant: "success", children: "Confirm order" },
};

// --- states --------------------------------------------------------------

export const Disabled: Story = {
  args: { disabled: true },
};

export const Loading: Story = {
  args: { loading: true, children: "Saving..." },
  parameters: {
    docs: { description: { story: "Spinner replaces iconStart at the same size. Button stays focusable, aria-busy=true, clicks blocked." } },
  },
};

// --- layout --------------------------------------------------------------

export const FullWidth: Story = {
  args: { fullWidth: true },
  decorators: [(Story) => <div style={{ width: "min(400px, 100vw - 2rem)" }}><Story /></div>],
};

// --- matrix for visual audit ---------------------------------------------

export const AllHierarchies: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
      <Button hierarchy="tertiary">Back</Button>
      <Button hierarchy="secondary">Cancel</Button>
      <Button hierarchy="primary">Save changes</Button>
    </div>
  ),
  parameters: {
    docs: { description: { story: "Reading order: tertiary (back out) → secondary → primary (last in LTR). visual-hierarchy.md DR6." } },
  },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
      <Button size="s">Small</Button>
      <Button size="m">Medium</Button>
      <Button size="l">Large</Button>
    </div>
  ),
};

export const OverImage: Story = {
  globals: { theme: "dark" }, // a dark image needs dark-theme ink for text outside the glass
  parameters: {
    backgrounds: { default: "image-backdrop" },
    docs: { description: { story: "Glass surfaces must hold identity over image backdrops — check the metallic edge is still readable." } },
  },
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      <Button hierarchy="tertiary">Back</Button>
      <Button hierarchy="secondary">Cancel</Button>
      <Button hierarchy="primary">Save changes</Button>
    </div>
  ),
};

export const VariantMatrix: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, max-content)", gap: 12, maxInlineSize: "calc(100vw - 2rem)", overflowX: "auto" }}>
      {(["success", "warning", "danger"] as const).flatMap((variant) =>
        (["primary", "secondary", "tertiary"] as const).map((hierarchy) => (
          <Button key={variant + hierarchy} variant={variant} hierarchy={hierarchy}>{`${variant} ${hierarchy}`}</Button>
        )),
      )}
    </div>
  ),
};
