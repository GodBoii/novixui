import { useEffect, useRef, useState, type ComponentType } from "react";
import {
  AppWindow, Box, Check, ChevronLeft, ChevronRight, Code2, Copy, Github,
  Menu, Monitor, Moon, RotateCcw, Search, Smartphone, Sun, Tablet, X,
} from "lucide-react";
import { useTheme } from "@novix-ui/react";
import { filterGroups, parseRoute, reactGroups, routeFor, sections,
  type Example, type Group, type Section } from "./registry";

const demos = import.meta.glob<ComponentType>("./demos/*.tsx", { eager: true, import: "default" });
const sources = import.meta.glob<string>("./demos/*.tsx", { eager: true, query: "?raw", import: "default" });
const react = reactGroups(demos, sources);
const sizes = { Desktop: Monitor, Tablet, Phone: Smartphone };
const repo = "https://github.com/Pcmhacker-piro/novixui";

function Source({ example, section }: { example: Example; section: Section }) {
  const [css, setCss] = useState(false);
  const [status, setStatus] = useState("");
  const code = css ? example.css! : example.code;
  const filename = section === "React" ? example.name + ".tsx" :
    section === "Catalog" || example.css ? "HTML" : "Snippet";
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 2000);
    return () => clearTimeout(timer);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("Copied");
    } catch {
      setStatus("Select code to copy");
    }
  }
  return (
    <section className="pg-source" aria-label="Example source">
      <div className="pg-bar">
        <Code2 size={17} />
        {example.css ? (
          <>
            <button aria-pressed={!css} onClick={() => setCss(false)}>HTML</button>
            <button aria-pressed={css} onClick={() => setCss(true)}>CSS</button>
          </>
        ) : <strong>{filename}</strong>}
        <button className="pg-copy" onClick={copy} aria-live="polite">
          {status === "Copied" ? <Check size={15} /> : <Copy size={15} />}
          {status || "Copy"}
        </button>
      </div>
      <pre tabIndex={0}><code>{code}</code></pre>
    </section>
  );
}

function Canvas({ example }: { example: Example }) {
  const { resolvedTheme } = useTheme();
  if (example.html !== undefined) {
    return (
      <iframe
        title={example.name}
        sandbox=""
        srcDoc={`<!doctype html><html class="${resolvedTheme}"><head>
          <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:">
          <style>${document.getElementById("pg-library")!.textContent}</style>
          <style>body{margin:0;min-height:100vh;display:grid;align-items:center;background:transparent}
          main{container-type:inline-size;padding:1rem;min-width:0}
          ${example.full ? "" : "main{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:1rem}"}</style>
          </head><body><main>${example.html}</main></body></html>`}
      />
    );
  }
  return (
    <div className="pg-example" onSubmit={(event) => event.preventDefault()}
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a")) event.preventDefault();
      }}>
      {example.render?.()}
    </div>
  );
}

function Workspace({ section, group, example }: { section: Section; group: Group; example: Example }) {
  const [size, setSize] = useState<keyof typeof sizes>("Desktop");
  const [reset, remount] = useState(0);
  const index = group.examples.indexOf(example);
  const path = section === "React" ? "playground/demos/" + group.title + ".tsx"
    : "packages/examples/src/data/" + (section === "Catalog" ? "catalog" : "elements-all.ts");
  return (
    <main className="pg-main">
      <div className="pg-heading">
        <div>
          <h1>{group.title}</h1>
          <a href={repo + (path.endsWith("catalog") ? "/tree/main/" : "/blob/main/") + path} target="_blank" rel="noreferrer">{path} ↗</a>
        </div>
        {group.examples.length > 1 && (
          <div className="pg-variants">
            <button aria-label="Previous example" disabled={index === 0}
              onClick={() => location.hash = routeFor(section, group, group.examples[index - 1])}>
              <ChevronLeft size={16}/>
            </button>
            <select value={example.id} aria-label="Example" onChange={(event) => {
              location.hash = routeFor(section, group, group.examples[event.target.selectedIndex]);
            }}>
              {group.examples.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
            <button aria-label="Next example" disabled={index === group.examples.length - 1}
              onClick={() => location.hash = routeFor(section, group, group.examples[index + 1])}>
              <ChevronRight size={16}/>
            </button>
          </div>
        )}
      </div>
      <section className="pg-preview" aria-label="Preview">
        <div className="pg-bar">
          <span className="pg-live" /><strong>Preview</strong>
          <div className="pg-devices">
            {(Object.keys(sizes) as (keyof typeof sizes)[]).map((key) => {
              const Icon = sizes[key];
              return <button key={key} title={key} aria-label={key} aria-pressed={size === key}
                onClick={() => setSize(key)}><Icon size={16} /></button>;
            })}
          </div>
          <button aria-label="Reset example" title="Reset example" onClick={() => remount(reset + 1)}>
            <RotateCcw size={15} />
          </button>
        </div>
        <div className="pg-stage">
          <div className="pg-frame" data-size={size}>
            <Canvas key={example.id + ":" + reset} example={example} />
          </div>
        </div>
      </section>
      <Source key={example.id} example={example} section={section} />
    </main>
  );
}

export function Playground() {
  const [route, setRoute] = useState(() => parseRoute(location.hash));
  const { section } = route;
  const [query, setQuery] = useState("");
  const [menu, setMenu] = useState(false);
  const [gallery, setGallery] = useState<typeof import("./gallery")>();
  const [error, setError] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const { resolvedTheme, toggle } = useTheme();

  useEffect(() => {
    if (section !== "React" && !gallery) {
      import("./gallery").then(setGallery).catch(() => setError(true));
    }
  }, [section, gallery]);

  useEffect(() => {
    function navigate() {
      const next = parseRoute(location.hash);
      setRoute(next);
      if (next.section !== section) setQuery("");
      if (next.group) setMenu(false);
    }
    function keys(event: KeyboardEvent) {
      if (event.key === "Escape") setMenu(false);
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey
        || (event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable]"))) return;
      event.preventDefault();
      if (matchMedia("(max-width: 760px)").matches) setMenu(true);
      requestAnimationFrame(() => input.current?.focus());
    }
    window.addEventListener("hashchange", navigate);
    document.addEventListener("keydown", keys);
    return () => {
      window.removeEventListener("hashchange", navigate);
      document.removeEventListener("keydown", keys);
    };
  }, [section]);

  const groups = section === "React" ? react : gallery?.[section];
  const matches = filterGroups(groups ?? [], query);
  const selected = groups?.find((group) => group.id === route.group) ?? groups?.[0];
  const example = selected?.examples.find((item) => item.id === route.item) ?? selected?.examples[0];
  const dark = resolvedTheme === "dark";

  return (
    <div className="pg-shell">
      <header className="pg-header">
        <button className="pg-menu" aria-expanded={menu} aria-label="Browse components" onClick={() => setMenu(!menu)}>
          {menu ? <X size={20}/> : <Menu size={20}/>}
        </button>
        <a className="pg-brand" href="#React/Button/Button">
          <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="9" fill="#7054eb"/>
            <path d="M8 23V9L23 23V9" stroke="white" strokeWidth="3.2" fill="none" strokeLinejoin="round" strokeLinecap="round"/>
          </svg>Novix UI
        </a>
        <span className="pg-crumb">/</span> Playground
        <button className="pg-theme" aria-label={dark ? "Light mode" : "Dark mode"} onClick={toggle}>
          {dark ? <Sun size={18}/> : <Moon size={18}/>}
        </button>
        <a href={repo} className="pg-git" aria-label="GitHub repository"><Github size={18}/><span>GitHub</span></a>
      </header>
      {menu && <button className="pg-backdrop" aria-label="Close navigation" onClick={() => setMenu(false)} />}
      <aside className="pg-sidebar" data-open={menu}>
        <div className="pg-sections">
          {sections.map((key) => <button key={key} aria-pressed={key === section}
            onClick={() => {
              setQuery("");
              if (key !== section) {
                location.hash = "#" + key;
              }
            }}>{key}</button>)}
        </div>
        <label className="pg-search">
          <Search size={16} />
          <input ref={input} type="search" aria-label="Filter examples" placeholder="Search…" value={query}
            onChange={(event) => setQuery(event.target.value)} />
          <kbd>/</kbd>
        </label>
        <div className="pg-caption">{section === "React" ? "Components" : section === "Catalog" ? "Catalog" : "Categories"}
          <span>{matches.length}</span>
        </div>
        <nav aria-label="Examples" key={section}>
          {matches.map((group) => (
            <a key={group.id} href={routeFor(section, group, group.examples[0])}
              aria-current={selected?.id === group.id ? "page" : undefined} onClick={() => setMenu(false)}>
              {section === "React" ? <Box size={16} /> : <AppWindow size={16} />}
              {group.title}
              {section !== "React" && <small>{group.examples.length}</small>}
            </a>
          ))}
          {!!groups && !matches.length && <p>No matches. <button onClick={() => setQuery("")}>Clear search</button></p>}
        </nav>
      </aside>
      {selected && example
        ? <Workspace key={section + "/" + selected.id} {...{section, group: selected, example}} />
        : <p className="pg-main" role="status">{error ? "Could not load examples. Refresh to retry." : "Loading examples…"}</p>}
    </div>
  );
}
