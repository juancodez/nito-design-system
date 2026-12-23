import { useState } from "react";
import { Avatar, Badge, Button, Card, EmptyState, FormField, Input, Link, Progress, Select } from "@nito/react";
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
      <h1 tabIndex={-1}>Projects</h1>
      {asks.map((p) => (
        <Card key={p.id} headingLevel={2} title={p.ask!.title} description={`${p.name}, due ${p.due}`} className="ask" footer={<Link hierarchy="primary" href={`#/projects/${p.id}`}>Review the drawings</Link>}>
          {p.ask!.detail}
        </Card>
      ))}
      <section aria-labelledby="all-projects" className="stack-l">
        <div className="toolbar">
          <h2 id="all-projects">All projects</h2>
          <div className="filters">
            <FormField label="Search"><Input type="search" value={text} onChange={(e) => setText(e.target.value)} iconStart={<Icon name="search" />} /></FormField>
            <FormField label="Status">
              <Select value={status} onChange={(v) => setStatus(v as Status | "all")} options={[{ value: "all", label: "All" }, ...Object.entries(STATUS).map(([value, s]) => ({ value, label: s.label }))]} />
            </FormField>
          </div>
        </div>
        <p className="sr" role="status">{shown.length} {shown.length === 1 ? "project" : "projects"} shown</p>
        {shown.length === 0 ? (
          <EmptyState icon={<Icon name="folder" />} title="No project matches" description="Try another word, or look at every status." action={<Button hierarchy="secondary" onPress={clear}>Clear filters</Button>} />
        ) : (
          <ul className="grid">
            {shown.map((p) => (
              <li key={p.id}>
                <Card title={p.name} description={`${p.kind}, ${p.status === "done" ? p.due.replace("Delivered", "delivered") : `due ${p.due}`}`} href={`#/projects/${p.id}`}>
                  <div className="stack">
                    <Progress label="Steps done" value={p.done} max={p.steps} valueText={`${p.done} of ${p.steps}`} variant={p.status === "done" ? "success" : "neutral"} />
                    <div className="between">
                      <div className="person"><Avatar name={p.lead} decorative size="xs" />{p.lead}</div>
                      <Badge size="s" variant={STATUS[p.status].variant}>{STATUS[p.status].label}</Badge>
                    </div>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
