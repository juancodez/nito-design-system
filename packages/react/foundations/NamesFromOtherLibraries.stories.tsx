import type { Meta, StoryObj } from "@storybook/react";
import type { ReactNode } from "react";
import { Badge } from "../Badge/Badge";
import { Button } from "../Button/Button";
import { Checkbox } from "../Checkbox/Checkbox";
import { Grid } from "../Grid/Grid";
import { IconButton } from "../IconButton/IconButton";
import { Input } from "../Input/Input";
import { Notice } from "../Notice/Notice";
import { Progress } from "../Progress/Progress";
import { Select } from "../Select/Select";
import { Stack } from "../Stack/Stack";
import { StatusDot } from "../StatusDot/StatusDot";
import { Text } from "../Text/Text";
import { TextArea } from "../TextArea/TextArea";

const meta: Meta = {
  title: "Foundations/Names from other libraries",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "People and agents bring prop names from other libraries. These work, look the same as Nito's name, and are deprecated: write Nito's name. `npm run codemod -- src` renames them. ADR 019." } } },
};
export default meta;
type Story = StoryObj;

const plus = <svg viewBox="0 0 12 12"><path d="M6 2v8M2 6h8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></svg>;
const plans = [{ value: "free", label: "Free" }];
const two = [<Badge key="a">One</Badge>, <Badge key="b">Two</Badge>];
/** What people write, what Nito calls it, and both rendered. */
const pairs: [old: string, nito: string, ReactNode, ReactNode][] = [
  ["Button color", "variant", <Button color="danger">Delete</Button>, <Button variant="danger">Delete</Button>],
  ["IconButton color", "variant", <IconButton color="danger" aria-label="Add" icon={plus} />, <IconButton variant="danger" aria-label="Add" icon={plus} />],
  ["Badge color", "variant", <Badge color="success">Paid</Badge>, <Badge variant="success">Paid</Badge>],
  ["StatusDot color", "variant", <StatusDot color="warning">Due soon</StatusDot>, <StatusDot variant="warning">Due soon</StatusDot>],
  ["Progress color", "variant", <Progress color="danger" label="Storage" value={90} />, <Progress variant="danger" label="Storage" value={90} />],
  ["Notice color", "variant", <Notice color="success" title="Approved" />, <Notice variant="success" title="Approved" />],
  ["Notice severity", "variant", <Notice severity="warning" title="Card expires" />, <Notice variant="warning" title="Card expires" />],
  ["Stack spacing, alignItems, justifyContent", "gap, align, justify", <Stack orientation="horizontal" spacing={5} alignItems="center" justifyContent="end">{two}</Stack>, <Stack orientation="horizontal" gap={5} align="center" justify="end">{two}</Stack>],
  ["Grid spacing", "gap", <Grid spacing={2}>{two}</Grid>, <Grid gap={2}>{two}</Grid>],
  ["Input isInvalid", "invalid", <Input isInvalid aria-label="Email" defaultValue="juan@" />, <Input invalid aria-label="Email" defaultValue="juan@" />],
  ["TextArea isInvalid", "invalid", <TextArea isInvalid aria-label="Note" rows={2} />, <TextArea invalid aria-label="Note" rows={2} />],
  ["Select isInvalid", "invalid", <Select isInvalid aria-label="Plan" options={plans} />, <Select invalid aria-label="Plan" options={plans} />],
  ["Checkbox isInvalid", "invalid", <Checkbox isInvalid>I agree</Checkbox>, <Checkbox invalid>I agree</Checkbox>],
];

export const SameResult: Story = {
  render: () => (
    <Stack gap={5} style={{ inlineSize: "min(720px, 100vw - 2rem)" }}>
      {pairs.map(([old, nito, before, after]) => (
        <Stack key={old} gap={2} data-pair={old}>
          <Text size="s"><Text as="span" strong>{old}</Text> is <Text as="span" strong>{nito}</Text> in Nito</Text>
          <Grid gap={3}><div data-old>{before}</div><div data-nito>{after}</div></Grid>
        </Stack>
      ))}
    </Stack>
  ),
};
