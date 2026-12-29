import type { Meta, StoryObj } from "@storybook/react";
import primitives from "../../../tokens/primitives.tokens.json";
import semantic from "../../../tokens/semantic.tokens.json";
import { Grid } from "../Grid/Grid";
import { Stack } from "../Stack/Stack";
import { Text } from "../Text/Text";

const meta: Meta = {
  title: "Foundations/Colors",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Raw colors live in `--nito-color-*`. Semantic tokens say what a color is for and point at a raw one, in both themes. Components and products use the semantic ones only." } } },
};
export default meta;
type Story = StoryObj;

const width = { inlineSize: "min(900px, 100vw - 2rem)" };
const names = (group: object) => Object.keys(group).filter((k) => !k.startsWith("$"));
const Swatch = ({ token, note }: { token: string; note: string }) => (
  <li><Stack gap={1}>
    <div aria-hidden="true" style={{ blockSize: "var(--nito-space-7)", borderRadius: "var(--nito-radius-2)", background: `var(${token})`, boxShadow: "0 0 0 1px var(--nito-text-dim)" }} />
    <Text size="s" strong>{token.replace("--nito-", "")}</Text>
    <Text size="xs" dim>{note}</Text>
  </Stack></li>
);

export const Raw: Story = {
  render: () => <div style={width}><Grid as="ul" size="s">{names(primitives.color).map((n) => <Swatch key={n} token={`--nito-color-${n}`} note={(primitives.color as unknown as Record<string, { $value: string }>)[n].$value} />)}</Grid></div>,
};

type Token = { $value: string; $extensions?: { nito?: { light?: string } } };
const points = (v?: string) => v?.match(/\{color\.([a-z0-9-]+)\}/)?.[1] ?? "same";
/** Switch the theme in the toolbar: the token keeps its name and points at another raw color. */
export const Semantic: Story = {
  render: () => (
    <div style={width}>
      <Grid as="ul" size="s">
        {(["text", "bg", "glass"] as const).flatMap((group) => names(semantic[group]).map((n) => {
          const t = (semantic[group] as unknown as Record<string, Token>)[n];
          return <Swatch key={group + n} token={`--nito-${group}-${n}`} note={`Dark: ${points(t.$value)}. Light: ${points(t.$extensions?.nito?.light)}.`} />;
        }))}
      </Grid>
    </div>
  ),
};
