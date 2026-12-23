import type { Meta, StoryObj } from "@storybook/react";
import { FormField } from "../FormField/FormField";
import { PasswordInput } from "./PasswordInput";

const meta: Meta<typeof PasswordInput> = {
  title: "Primitives/PasswordInput",
  component: PasswordInput,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Takes a password, and lets people check what they typed." } } },
};
export default meta;
type Story = StoryObj<typeof PasswordInput>;

const box = { inlineSize: "min(280px, 100vw - 2rem)" };
export const Default: Story = { render: () => <div style={box}><FormField label="Password"><PasswordInput /></FormField></div> };
export const NewPassword: Story = { render: () => <div style={box}><FormField label="New password" hint="At least 12 characters."><PasswordInput autoComplete="new-password" defaultValue="correct horse" /></FormField></div> };
export const Invalid: Story = { render: () => <div style={box}><FormField label="Password" error="That password does not match this account."><PasswordInput defaultValue="wrong" /></FormField></div> };
export const Disabled: Story = { args: { "aria-label": "Password", disabled: true, defaultValue: "secret" } };
export const Sizes: Story = { render: () => <div style={{ display: "grid", gap: 12, ...box }}>{(["s", "m", "l"] as const).map((s) => <PasswordInput key={s} size={s} aria-label={`Size ${s}`} defaultValue="secret" />)}</div> };
