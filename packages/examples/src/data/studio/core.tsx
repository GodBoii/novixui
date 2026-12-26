import type { ReactNode } from "react";

/* =============================================================
   Novix Studio — shared engine for the 200-per-section packs.
   Every specimen is authored once as HTML + scoped CSS, so the
   live preview and the copyable snippet can never drift apart.
   Colours flow in through --a / --b / --c / --ink custom props.
   ============================================================= */

export type Hue = { key: string; name: string; a: string; b: string; c: string; ink: string };

export const HUES: Hue[] = [
  { key: "ember", name: "Ember", a: "#f97316", b: "#ef4444", c: "#fde047", ink: "#fff7ed" },
  { key: "glacier", name: "Glacier", a: "#0ea5e9", b: "#22d3ee", c: "#a5f3fc", ink: "#f0f9ff" },
  { key: "verdant", name: "Verdant", a: "#10b981", b: "#84cc16", c: "#bef264", ink: "#ecfdf5" },
  { key: "orchid", name: "Orchid", a: "#d946ef", b: "#f43f5e", c: "#fbcfe8", ink: "#fdf4ff" },
  { key: "nebula", name: "Nebula", a: "#7c3aed", b: "#c026d3", c: "#f0abfc", ink: "#faf5ff" },
  { key: "lagoon", name: "Lagoon", a: "#06b6d4", b: "#14b8a6", c: "#99f6e4", ink: "#ecfeff" },
  { key: "cobalt", name: "Cobalt", a: "#2563eb", b: "#6366f1", c: "#bfdbfe", ink: "#eff6ff" },
  { key: "rose", name: "Rose", a: "#e11d48", b: "#fb7185", c: "#fecdd3", ink: "#fff1f2" },
  { key: "citrus", name: "Citrus", a: "#eab308", b: "#84cc16", c: "#fef08a", ink: "#1c1917" },
  { key: "magma", name: "Magma", a: "#dc2626", b: "#f97316", c: "#fecaca", ink: "#fef2f2" },
  { key: "jade", name: "Jade", a: "#059669", b: "#0d9488", c: "#6ee7b7", ink: "#ecfdf5" },
  { key: "lilac", name: "Lilac", a: "#8b5cf6", b: "#c084fc", c: "#e9d5ff", ink: "#faf5ff" },
  { key: "copper", name: "Copper", a: "#c2410c", b: "#ea580c", c: "#fed7aa", ink: "#fff7ed" },
  { key: "neon", name: "Neon", a: "#22c55e", b: "#06b6d4", c: "#a3e635", ink: "#f0fdf4" },
  { key: "coral", name: "Coral", a: "#fb7185", b: "#f97316", c: "#fed7aa", ink: "#1f0a0a" },
  { key: "indigo", name: "Indigo", a: "#4f46e5", b: "#7c3aed", c: "#c7d2fe", ink: "#eef2ff" },
  { key: "mint", name: "Mint", a: "#34d399", b: "#22d3ee", c: "#a7f3d0", ink: "#022c22" },
  { key: "gold", name: "Gold", a: "#d97706", b: "#facc15", c: "#fef3c7", ink: "#1c1917" },
  { key: "arctic", name: "Arctic", a: "#38bdf8", b: "#a5b4fc", c: "#e0f2fe", ink: "#0c1a2b" },
  { key: "plasma", name: "Plasma", a: "#ec4899", b: "#8b5cf6", c: "#f9a8d4", ink: "#fdf2f8" },
];

export type Ctx = { uid: string; v: number; h: Hue; vars: string };

export type StudioStyle = {
  key: string;
  name: string;
  tagline?: string;
  css: string;
  html: (c: Ctx) => string;
};

export type StudioItem = {
  id: string;
  name: string;
  styleKey: string;
  hue: string;
  tagline: string;
  render: () => ReactNode;
  code: string;
  css: string;
};

export const pick = <T,>(list: readonly T[], v: number): T => list[v % list.length];

/** Shared inline icons (stroke = currentColor). */
export const ICON = {
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  star: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.3l-5.6 2.9 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
  power: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 3v8"/><path d="M6.3 6.8a8 8 0 1 0 11.4 0"/></svg>`,
  bell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>`,
  layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/></svg>`,
  sparkle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/></svg>`,
  cube: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="m12 2 9 5v10l-9 5-9-5V7z"/><path d="m3 7 9 5 9-5M12 12v10"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>`,
  monitor: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/></svg>`,
  tablet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M11 17h2"/></svg>`,
  play: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>`,
};

function reducedMotion(prefix: string) {
  const s = `[class*="${prefix}-"]`;
  return `@media (prefers-reduced-motion: reduce) { ${s}, ${s} *, ${s}::before, ${s}::after, ${s} *::before, ${s} *::after { animation: none !important; transition: none !important; } }`;
}

function StudioRender({ href, sheet, html, wrapClass }: { href: string; sheet: string; html: string; wrapClass?: string }) {
  return (
    <>
      <style href={href} precedence="novix-studio">
        {sheet}
      </style>
      <div
        className={wrapClass}
        style={wrapClass ? undefined : { display: "contents" }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </>
  );
}

const tidy = (css: string) =>
  css
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .join("\n");

/**
 * Expand `styles × HUES` into gallery items. With 10 styles and 20 hues
 * every section gains exactly 200 specimens.
 */
export function buildStudio(opts: {
  prefix: string;
  base: string;
  styles: StudioStyle[];
  wrapClass?: string;
}): StudioItem[] {
  const sheet = [opts.base, ...opts.styles.map((s) => s.css), reducedMotion(opts.prefix)].map(tidy).join("\n");
  const href = `novix-studio-${opts.prefix}`;
  return opts.styles.flatMap((s) =>
    HUES.map((h, v) => {
      const uid = `${opts.prefix}-${s.key}-${h.key}`;
      const vars = `--a:${h.a};--b:${h.b};--c:${h.c};--ink:${h.ink}`;
      const html = s.html({ uid, v, h, vars }).trim();
      return {
        id: `studio-${uid}`,
        name: `${s.name} · ${h.name}`,
        styleKey: `studio-${opts.prefix}-${s.key}`,
        hue: h.key,
        tagline: s.tagline ?? "",
        render: () => <StudioRender href={href} sheet={sheet} html={html} wrapClass={opts.wrapClass} />,
        code: `<!-- ${s.name} · ${h.name} — styles are in the CSS tab -->\n${html}\n`,
        css: `/* ${s.name} · ${h.name} */\n${tidy(opts.base)}\n${tidy(s.css)}\n`,
      };
    }),
  );
}
