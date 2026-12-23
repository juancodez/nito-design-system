import { useState } from "react";
import { Avatar, Badge, Button, Card, EmptyState, FormField, Grid, Heading, Input, Link, Progress, Select, Stack, VisuallyHidden } from "@nito/react";
import { STATUS, type Project, type Status } from "../data";
import { Icon } from "../Icon";

export function Projects({ projects }: { projects: Project[] }) {
  const [text, setText] = useState("");
  const [status, setStatus] = useState<Status | "all">("all");
  const shown = projects.filter((p) => (status === "all" || p.status === status) && p.name.toLowerCase().includes(text.trim().toLowerCase()));
  const asks = projects.filter((p) => p.ask);
  const clear = () => { setText(""); setStatus("all"); };

  return (
    <>
      <Heading level={1} tabIndex={-1}>Projects</Heading>
      {asks.map((p) => (
        <Card key={p.id} headingLevel={2} title={p.ask!.title} description={`${p.name}, due ${p.due}`} className="ask" footer={<Link hierarchy="primary" href={`#/projects/${p.id}`}>Review the drawings</Link>}>
          {p.ask!.detail}
        </Card>
      ))}
      <Stack as="section" gap={6} aria-labelledby="all-projects">
        <div className="toolbar">
          <Heading size="m" id="all-projects">All projects</Heading>
          <div className="filters">
            <FormField label="Search"><Input type="search" value={text} onChange={(e) => setText(e.target.value)} iconStart={<Icon name="search" />} /></FormField>
            <FormField label="Status">
              <Select value={status} onChange={(v) => setStatus(v as Status | "all")} options={[{ value: "all", label: "All" }, ...Object.entries(STATUS).map(([value, s]) => ({ value, label: s.label }))]} />
            </FormField>
          </div>
        </div>
        <VisuallyHidden role="status">{shown.length} {shown.length === 1 ? "project" : "projects"} shown</VisuallyHidden>
        {shown.length === 0 ? (
          <EmptyState icon={<Icon name="folder" />} title="No project matches" description="Try another word, or look at every status." action={<Button hierarchy="secondary" onPress={clear}>Clear filters</Button>} />
        ) : (
          <Grid as="ul">
            {shown.map((p) => (
              <li key={p.id}>
                <Card title={p.name} description={`${p.kind}, ${p.status === "done" ? p.due.replace("Delivered", "delivered") : `due ${p.due}`}`} href={`#/projects/${p.id}`}>
                  <Stack>
                    <Progress label="Steps done" value={p.done} max={p.steps} valueText={`${p.done} of ${p.steps}`} variant={p.status === "done" ? "success" : "neutral"} />
                    <Stack orientation="horizontal" gap={3} align="center" justify="between">
                      <Stack orientation="horizontal" gap={2} align="center"><Avatar name={p.lead} decorative size="xs" /><span>{p.lead}</span></Stack>
                      <Badge size="s" variant={STATUS[p.status].variant}>{STATUS[p.status].label}</Badge>
                    </Stack>
                  </Stack>
                </Card>
              </li>
            ))}
          </Grid>
        )}
      </Stack>
    </>
  );
}
