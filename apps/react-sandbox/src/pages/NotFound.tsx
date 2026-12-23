import { EmptyState, Heading, Link } from "@nito/react";

export function NotFound() {
  return (
    <>
      <Heading level={1} tabIndex={-1}>Page not found</Heading>
      <EmptyState headingLevel={2} title="There's nothing at this address" description="The project may have been renamed or archived." action={<Link hierarchy="secondary" href="#/projects">Back to projects</Link>} />
    </>
  );
}
