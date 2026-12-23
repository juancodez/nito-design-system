import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Pagination, type PaginationProps } from "./Pagination";

const meta: Meta<typeof Pagination> = {
  title: "Primitives/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Moves through a long list one page at a time." } } },
};
export default meta;
type Story = StoryObj<typeof Pagination>;

function Example({ start, pageCount, ...props }: Partial<PaginationProps> & { start: number; pageCount: number }) {
  const [page, setPage] = useState(start);
  return <div style={{ inlineSize: "min(560px, 100vw - 2rem)" }}><Pagination {...props} page={page} pageCount={pageCount} onChange={setPage} /></div>;
}
export const Middle: Story = { render: () => <Example start={6} pageCount={12} /> };
export const FirstPage: Story = { render: () => <Example start={1} pageCount={12} /> };
export const NearTheEnd: Story = { render: () => <Example start={11} pageCount={12} /> };
export const FewPages: Story = { render: () => <Example start={2} pageCount={3} aria-label="Invoices" /> };
export const Narrow: Story = { render: () => <div style={{ inlineSize: 280 }}><Pagination page={3} pageCount={12} onChange={() => {}} /></div> };
