import type { Meta, StoryObj } from "@storybook/react";
import { AvatarGroup } from "./AvatarGroup";

const meta: Meta<typeof AvatarGroup> = {
  title: "Primitives/AvatarGroup",
  component: AvatarGroup,
  tags: ["autodocs"],
  args: { "aria-label": "Project team" },
  parameters: { docs: { description: { component: "Shows who is part of something, in little space." } } },
};
export default meta;
type Story = StoryObj<typeof AvatarGroup>;

const people = ["Ana Ruiz", "Ben Okafor", "Chen Wei", "Dalia Haddad", "Elif Kaya", "Finn Larsen", "Grace Kim"].map((name) => ({ name }));
export const Default: Story = { args: { people } };
export const Everyone: Story = { args: { people: people.slice(0, 3), "aria-label": "Reviewers" } };
export const Sizes: Story = { render: () => <div style={{ display: "grid", gap: 16 }}>{(["s", "m", "l"] as const).map((s) => <AvatarGroup key={s} size={s} aria-label={`Size ${s}`} people={people} />)}</div> };
