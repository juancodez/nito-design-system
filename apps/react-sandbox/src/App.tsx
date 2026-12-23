import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Avatar, Badge, Button, Divider, IconButton, Link, ToastProvider } from "@nito/react";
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
  const main = useRef<HTMLElement>(null);
  const [section, id] = path.split("/");
  const project = projects.find((p) => p.id === id);
  const waiting = projects.filter((p) => p.ask).length;

  // A new page starts at its heading, for the screen, the keyboard and the screen reader.
  useEffect(() => {
    const heading = main.current?.querySelector<HTMLElement>("h1");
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
    <div className="shell">
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); main.current?.focus(); }}>Skip to content</a>
      <header className="bar">
        <a className="brand" href="#/projects"><span className="brand-dot" aria-hidden="true" />Marea</a>
        <nav aria-label="Main" className="nav">
          {NAV.map((n) => (
            <a key={n.path} href={`#/${n.path}`} aria-current={section === n.path ? (id ? "true" : "page") : undefined} className="nav-item">
              <Icon name={n.icon} />
              {n.label}
              {n.path === "projects" && waiting > 0 && <Badge size="s" variant="warning">{waiting}<span className="sr"> waiting for you</span></Badge>}
            </a>
          ))}
        </nav>
        <div className="account">
          <Divider className="account-line" />
          <div className="person">
            <Avatar name="Inés Marín" decorative size="s" />
            <span className="account-name">Inés Marín<small>Harbour Authority</small></span>
          </div>
          <IconButton hierarchy="tertiary" size="s" aria-label={`Switch to ${next} theme`} icon={<Icon name={next === "light" ? "sun" : "moon"} />} onPress={() => setPrefs({ ...prefs, theme: next })} />
          <Button className="sign-out" hierarchy="tertiary" size="s" onPress={onSignOut}>Sign out</Button>
        </div>
      </header>
      <main ref={main} id="main" tabIndex={-1} className="page">
        {page}
        <footer className="foot">Demo with made-up data, built with <Link href="https://nito-design-system.vercel.app/">Nito Design System</Link>. Nothing is sent or saved.</footer>
      </main>
    </div>
  );
}
