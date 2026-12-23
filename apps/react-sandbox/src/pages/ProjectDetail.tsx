import { useEffect, useState, type FormEvent } from "react";
import {
  Accordion, AccordionItem, Avatar, Badge, Breadcrumb, Button, Card, Dialog, EmptyState, FormField, Progress,
  Spinner, Tab, Table, TabList, TabPanel, Tabs, Tag, TextArea, useToast,
} from "@nito/react";
import { STATUS, type Project } from "../data";

export function ProjectDetail({ project: p, onApprove }: { project: Project; onApprove: () => void }) {
  const { toast } = useToast();
  const [asking, setAsking] = useState(false);
  const [tab, setTab] = useState("overview");
  const approve = () => {
    setAsking(false);
    onApprove();
    toast({ kind: "success", title: "Drawings approved", description: "The fabricator gets them today." });
  };

  return (
    <>
      <div className="stack">
        <Breadcrumb items={[{ label: "Projects", href: "#/projects" }, { label: p.name }]} />
        <div className="title-row">
          <h1 tabIndex={-1}>{p.name}</h1>
          <Badge variant={STATUS[p.status].variant}>{STATUS[p.status].label}</Badge>
        </div>
      </div>

      {p.ask && (
        <Card headingLevel={2} title={p.ask.title} description="Waiting for you since 18 December" className="ask" footer={
          <>
            <Button hierarchy="secondary" onPress={() => setTab("feedback")}>Ask for changes</Button>
            <Button onPress={() => setAsking(true)}>Approve drawings</Button>
          </>
        }>{p.ask.detail}</Card>
      )}

      <Tabs value={tab} onChange={setTab}>
        <TabList aria-label={`${p.name} sections`}>
          <Tab value="overview">Overview</Tab>
          <Tab value="files">Files</Tab>
          <Tab value="feedback">Feedback</Tab>
        </TabList>
        <TabPanel value="overview">
          <div className="split panel-top">
            <div className="stack-l">
              <p className="lede">{p.summary}</p>
              <Progress label="Steps done" value={p.done} max={p.steps} valueText={`${p.done} of ${p.steps}`} variant={p.status === "done" ? "success" : "neutral"} />
              <section className="stack">
                <h2>Questions clients ask</h2>
                <Accordion exclusive>
                  {p.questions.map((x) => <AccordionItem key={x.q} title={x.q}>{x.a}</AccordionItem>)}
                </Accordion>
              </section>
            </div>
            <dl className="facts">
              <div><dt>{p.status === "done" ? "Status" : "Due"}</dt><dd>{p.due}</dd></div>
              <div><dt>Team</dt><dd className="stack-s">{p.team.map((n) => <span key={n} className="person"><Avatar name={n} decorative size="s" />{n}{n === p.lead && ", lead"}</span>)}</dd></div>
              <div><dt>Work</dt><dd className="tags">{p.tags.map((t) => <Tag key={t} size="s">{t}</Tag>)}</dd></div>
            </dl>
          </div>
        </TabPanel>
        <TabPanel value="files">{tab === "files" && <Files project={p} />}</TabPanel>
        <TabPanel value="feedback"><Feedback project={p} /></TabPanel>
      </Tabs>

      <Dialog
        open={asking}
        onOpenChange={setAsking}
        title="Approve nine drawings?"
        description="They go to the fabricator today. Changes after that cost extra."
        footer={<><Button hierarchy="secondary" onPress={() => setAsking(false)}>Not yet</Button><Button onPress={approve}>Approve drawings</Button></>}
      />
    </>
  );
}

function Files({ project: p }: { project: Project }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 700); // stands in for a server
    return () => clearTimeout(t);
  }, []);
  if (!ready) return <div className="loading"><Spinner label="Loading files" /></div>;
  if (!p.files.length) return <EmptyState headingLevel={2} title="No files here any more" description="We archive files a month after delivery. Ask us and we send them again." />;
  return (
    <div className="panel-top">
      <Table
        aria-label={`Files in ${p.name}`}
        rows={p.files}
        rowKey={(f) => f.name}
        columns={[
          { key: "name", header: "File", cell: (f) => f.name },
          { key: "type", header: "Type", cell: (f) => f.type },
          { key: "added", header: "Added", cell: (f) => <span className="nowrap">{f.added}</span> },
          { key: "size", header: "Size", align: "end", cell: (f) => <span className="nowrap">{f.size}</span> },
        ]}
      />
    </div>
  );
}

function Feedback({ project: p }: { project: Project }) {
  const { toast } = useToast();
  const [text, setText] = useState("");
  const [topics, setTopics] = useState(p.tags);
  const [error, setError] = useState<string>();
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim()) {
      setError("Write what you'd like changed.");
      e.currentTarget.querySelector("textarea")?.focus();
      return;
    }
    setError(undefined);
    setText("");
    toast({ kind: "success", title: "Feedback sent", description: `${p.lead} answers within one working day.` });
  };
  return (
    <form className="stack narrow panel-top" noValidate onSubmit={send}>
      <FormField label="What should change?" hint="Sheet or page numbers help." error={error} required>
        <TextArea rows={6} value={text} onChange={(e) => setText(e.target.value)} />
      </FormField>
      <div className="stack-s" role="group" aria-labelledby="topics">
        <span id="topics" className="label">Topics</span>
        <div className="tags">
          {topics.map((t) => <Tag key={t} onRemove={() => setTopics(topics.filter((x) => x !== t))}>{t}</Tag>)}
          {topics.length < p.tags.length && <Button type="button" hierarchy="tertiary" size="s" onPress={() => setTopics(p.tags)}>Restore topics</Button>}
        </div>
      </div>
      <div><Button type="submit">Send feedback</Button></div>
    </form>
  );
}
