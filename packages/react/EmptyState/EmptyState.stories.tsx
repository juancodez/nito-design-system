import type { Meta, StoryObj } from "@storybook/react";
import { EmptyState } from "./EmptyState";
import { Button } from "../Button/Button";

const InboxIcon = () => (
  <svg viewBox="0 0 48 48" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 28h10l2 6h12l2-6h10" />
    <path d="M6 28 12 10a2 2 0 0 1 2-2h20a2 2 0 0 1 2 2l6 18v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8z" />
  </svg>
);
const SearchIcon = () => (
  <svg viewBox="0 0 48 48" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="22" cy="22" r="14" />
    <path d="m40 40-8-8" />
  </svg>
);

const meta: Meta<typeof EmptyState> = {
  title: "Primitives/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Composition of icon + title + description + action. Center-aligned, max-width 440px." }}},
};
export default meta;
type Story = StoryObj<typeof EmptyState>;

export const InboxZero: Story = {
  render: () => (
    <EmptyState
      icon={<InboxIcon />}
      title="You're all caught up"
      description="No new messages in your inbox. We'll notify you when something arrives."
      action={<Button>Compose message</Button>}
    />
  ),
};

export const NoResults: Story = {
  render: () => (
    <EmptyState
      icon={<SearchIcon />}
      title='No results for "metallic"'
      description="Try different keywords or check for typos."
      action={<Button hierarchy="secondary">Clear search</Button>}
      secondaryAction={<Button hierarchy="tertiary">View all</Button>}
    />
  ),
};

export const MinimalNoIcon: Story = {
  render: () => (
    <EmptyState
      title="Nothing here yet"
      description="This space will fill up once you add your first project."
    />
  ),
};
