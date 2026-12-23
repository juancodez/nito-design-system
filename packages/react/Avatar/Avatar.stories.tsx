import type { Meta, StoryObj } from "@storybook/react";
import { Avatar } from "./Avatar";

const meta: Meta<typeof Avatar> = {
  title: "Primitives/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "A person as picture or initials." } } },
};
export default meta;
type Story = StoryObj<typeof Avatar>;

export const Sizes: Story = {
  render: () => <div style={{ display: "flex", gap: 12, alignItems: "center" }}>{(["xs", "s", "m", "l", "xl"] as const).map((size) => <Avatar key={size} size={size} name="Inés Marín" />)}</div>,
};
const PHOTO = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#7c5f1e"/><circle cx="32" cy="25" r="11" fill="#f4dc9a"/><path d="M10 64a22 22 0 0 1 44 0z" fill="#f4dc9a"/></svg>')}`;
export const WithImage: Story = { render: () => <Avatar size="l" name="Tomás Vidal" src={PHOTO} /> };
export const BrokenImage: Story = { render: () => <Avatar size="l" name="Yuki" src="data:image/png;base64,broken" /> };
export const NextToName: Story = {
  render: () => <div style={{ display: "flex", gap: 10, alignItems: "center" }}><Avatar decorative name="Inés Marín" />Inés Marín</div>,
};
