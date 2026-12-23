import { useEffect, useState, type FormEvent } from "react";
import {
  Accordion, AccordionItem, Avatar, Badge, Breadcrumb, Button, Card, DescriptionList, Dialog, EmptyState, FormField, Heading, Progress,
  Spinner, Stack, Tab, Table, TabList, TabPanel, Tabs, Tag, Text, TextArea, useToast,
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
      <Stack>
        <Breadcrumb items={[{ label: "Projects", href: "#/projects" }, { label: p.name }]} />
        <Stack orientation="horizontal" gap={3} align="center" wrap>
          <Heading level={1} tabIndex={-1}>{p.name}</Heading>
          <Badge variant={STATUS[p.status].variant}>{STATUS[p.status].label}</Badge>
        </Stack>
      </Stack>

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
            <Stack gap={6}>
              <Text size="l" dim className="measure">{p.summary}</Text>
              <Progress label="Steps done" value={p.done} max={p.steps} valueText={`${p.done} of ${p.steps}`} variant={p.status === "done" ? "success" : "neutral"} />
              <Stack as="section">
                <Heading size="m">Questions clients ask</Heading>
                <Accordion exclusive>
                  {p.questions.map((x) => <AccordionItem key={x.q} title={x.q}>{x.a}</AccordionItem>)}
                </Accordion>
              </Stack>
            </Stack>
            <DescriptionList items={[
              { term: p.status === "done" ? "Status" : "Due", description: p.due },
              { term: "Team", description: <Stack as="ul" gap={2}>{p.team.map((n) => <li key={n}><Stack orientation="horizontal" gap={2} align="center"><Avatar name={n} decorative size="s" /><span>{n}{n === p.lead && ", lead"}</span></Stack></li>)}</Stack> },
              { term: "Work", description: <Stack as="ul" orientation="horizontal" gap={2} wrap>{p.tags.map((t) => <li key={t}><Tag size="s">{t}</Tag></li>)}</Stack> },
            ]} />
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
        stacked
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
    <form className="measure panel-top" noValidate onSubmit={send}>
      <Stack>
      <FormField label="What should change?" hint="Sheet or page numbers help." error={error} required>
        <TextArea rows={6} value={text} onChange={(e) => setText(e.target.value)} />
      </FormField>
      <Stack gap={2} role="group" aria-labelledby="topics">
        <Text as="span" size="s" strong id="topics">Topics</Text>
        <Stack orientation="horizontal" gap={2} align="center" wrap>
          {topics.map((t) => <Tag key={t} onRemove={() => setTopics(topics.filter((x) => x !== t))}>{t}</Tag>)}
          {topics.length < p.tags.length && <Button type="button" hierarchy="tertiary" size="s" onPress={() => setTopics(p.tags)}>Restore topics</Button>}
        </Stack>
      </Stack>
      <div><Button type="submit">Send feedback</Button></div>
      </Stack>
    </form>
  );
}
