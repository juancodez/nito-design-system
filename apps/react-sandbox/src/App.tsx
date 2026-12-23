import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { AppShell, Avatar, Badge, Button, IconButton, Link, NavItem, NavList, Stack, Text, ToastProvider, Tooltip, VisuallyHidden } from "@nito/react";
import { PROJECTS, type Project } from "./data";
import { Icon } from "./Icon";
import { Invoices } from "./pages/Invoices";
import { NotFound } from "./pages/NotFound";
import { ProjectDetail } from "./pages/ProjectDetail";
import { Projects } from "./pages/Projects";
import { Settings } from "./pages/Settings";
import { SignIn } from "./pages/SignIn";

export interface Preferences { density: "compact" | "default" | "spacious"; theme: "dark" | "light" }

/* The address after # is the route, so every page has a link and Back works on a static host. */
const subscribe = (f: () => void) => { addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); };
const usePath = () => useSyncExternalStore(subscribe, () => location.hash.replace(/^#\/?/, "") || "projects");

export function App() {
  const [signedIn, setSignedIn] = useState(false);
  const [projects, setProjects] = useState(PROJECTS);
  const [prefs, setPrefs] = useState<Preferences>(() => ({
    density: "default",
    theme: document.documentElement.dataset.theme === "light" ? "light" : "dark",
  }));

  useEffect(() => {
    document.documentElement.dataset.theme = prefs.theme;
    document.documentElement.dataset.density = prefs.density;
    try { localStorage.setItem("nito-theme", prefs.theme); } catch { /* private mode: lasts for this visit */ }
  }, [prefs]);

  const approve = (id: string) =>
    setProjects((all) => all.map((p) => (p.id === id ? { ...p, status: "active", ask: undefined, done: p.done + 1 } : p)));

  return (
    <ToastProvider>
      {signedIn
        ? <Shell projects={projects} onApprove={approve} prefs={prefs} setPrefs={setPrefs} onSignOut={() => { setSignedIn(false); location.hash = ""; }} />
        : <SignIn onSignIn={() => setSignedIn(true)} />}
    </ToastProvider>
  );
}

interface ShellProps {
  projects: Project[];
  onApprove: (id: string) => void;
  prefs: Preferences;
  setPrefs: (p: Preferences) => void;
  onSignOut: () => void;
}

const NAV = [
  { path: "projects", label: "Projects", icon: "folder" },
  { path: "invoices", label: "Invoices", icon: "receipt" },
  { path: "settings", label: "Settings", icon: "sliders" },
] as const;

function Shell({ projects, onApprove, prefs, setPrefs, onSignOut }: ShellProps) {
  const path = usePath();
  const [section, id] = path.split("/");
  const project = projects.find((p) => p.id === id);
  const waiting = projects.filter((p) => p.ask).length;

  // A new page starts at its heading, for the screen, the keyboard and the screen reader.
  useEffect(() => {
    const heading = document.querySelector<HTMLElement>("main h1");
    document.title = `${heading?.textContent ?? "Portal"} · Marea client portal`;
    heading?.focus({ preventScroll: true });
    scrollTo(0, 0);
  }, [path]);

  let page: ReactNode;
  if (section === "projects" && !id) page = <Projects projects={projects} />;
  else if (section === "projects" && project) page = <ProjectDetail key={project.id} project={project} onApprove={() => onApprove(project.id)} />;
  else if (section === "invoices" && !id) page = <Invoices />;
  else if (section === "settings" && !id) page = <Settings prefs={prefs} setPrefs={setPrefs} />;
  else page = <NotFound />;

  const next = prefs.theme === "dark" ? "light" : "dark";
  return (
    <AppShell
      brand={<a className="brand" href="#/projects"><span className="brand-dot" aria-hidden="true" />Marea</a>}
      nav={
        <NavList aria-label="Main">
          {NAV.map((n) => (
            <NavItem
              key={n.path}
              href={`#/${n.path}`}
              icon={<Icon name={n.icon} />}
              aria-current={section === n.path ? (id ? "true" : "page") : undefined}
              count={n.path === "projects" && waiting > 0 && <Badge size="s" variant="warning">{waiting}<VisuallyHidden> waiting for you</VisuallyHidden></Badge>}
            >
              {n.label}
            </NavItem>
          ))}
        </NavList>
      }
      actions={
        <>
          <div className="person">
            <Stack orientation="horizontal" gap={2} align="center">
              <Avatar name="Inés Marín" decorative size="s" />
              <div><Text size="s">Inés Marín</Text><Text size="xs" dim>Harbour Authority</Text></div>
            </Stack>
          </div>
          <Tooltip label={`Switch to ${next} theme`}>
            <IconButton hierarchy="tertiary" size="s" aria-label={`Switch to ${next} theme`} icon={<Icon name={next === "light" ? "sun" : "moon"} />} onPress={() => setPrefs({ ...prefs, theme: next })} />
          </Tooltip>
          <Button hierarchy="tertiary" size="s" onPress={onSignOut}>Sign out</Button>
        </>
      }
    >
      <div className="page">
        {page}
        <Text as="div" size="s" dim className="foot">Demo with made-up data, built with <Link href="https://nito-design-system.vercel.app/">Nito Design System</Link>. Nothing is sent or saved.</Text>
      </div>
    </AppShell>
  );
}
