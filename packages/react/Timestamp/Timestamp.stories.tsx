import type { Meta, StoryObj } from "@storybook/react";
import { Text } from "../Text/Text";
import { Timestamp } from "./Timestamp";

const meta: Meta<typeof Timestamp> = {
  title: "Primitives/Timestamp",
  component: Timestamp,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Says when something happened, in the reader's language." } } },
};
export default meta;
type Story = StoryObj<typeof Timestamp>;

export const Date_: Story = { name: "Date", render: () => <Text>Paid on <Timestamp date="2026-12-20T14:30:00Z" locale="en" /></Text> };
export const Relative: Story = { render: () => <div style={{ display: "grid", gap: 8 }}>{[0, 5, 180, 1440, 20160].map((m) => <Text key={m}>Changed <Timestamp relative date={Date.now() - m * 60_000} locale="en" /></Text>)}</div> };
export const WithTimeInSpanish: Story = { render: () => <Text dim>Enviado el <Timestamp date="2026-12-20T14:30:00Z" locale="es" format={{ dateStyle: "long", timeStyle: "short" }} /></Text> };
