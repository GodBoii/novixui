import { buildStudio, ICON, pick, type StudioStyle } from "./core";

const base = `
.nxr { position: relative; display: inline-flex; gap: 10px; font-size: 13px; font-weight: 500; color: #d4d4d8; }
.nxr label { position: relative; cursor: pointer; user-select: none; -webkit-tap-highlight-color: transparent; }
.nxr input { position: absolute; opacity: 0; width: 1px; height: 1px; pointer-events: none; }
.nxr input:focus-visible + span { outline: 2px solid var(--c); outline-offset: 2px; }
`;

type Opt = { label: string; inner?: string; style?: string };
const group = (cls: string, aria: string, opts: Opt[], sel: number) => ({ vars, uid }: { vars: string; uid: string }) =>
  `<div class="nxr ${cls}" role="radiogroup" aria-label="${aria}" style="${vars}">${opts
    .map(
      (o, i) =>
        `<label><input type="radio" name="${uid}" value="${o.label}" aria-label="${o.label}"${i === sel ? " checked" : ""} /><span${o.style ? ` style="${o.style}"` : ""}>${o.inner ?? o.label}</span></label>`,
    )
    .join("")}</div>`;
const g = (cls: string, aria: string, opts: (v: number) => Opt[]) => (c: { vars: string; uid: string; v: number }) => {
  const o = opts(c.v);
  return group(cls, aria, o, c.v % o.length)(c);
};
const labels = (list: string[]) => list.map((label) => ({ label }));

const styles: StudioStyle[] = [
  {
    key: "segment",
    name: "Segmented Key",
    css: `
.nxr-segment { gap: 4px; padding: 4px; border-radius: 12px; background: #0c0c0f; box-shadow: inset 0 2px 4px rgba(0,0,0,.7); }
.nxr-segment span { display: block; padding: 8px 14px; border-radius: 9px; font-weight: 600; color: #71717a; transition: all .3s cubic-bezier(.16,1,.3,1); }
.nxr-segment label:hover span { color: #d4d4d8; }
.nxr-segment input:checked + span { color: var(--ink); background: linear-gradient(180deg, color-mix(in oklab, var(--a) 85%, #fff), var(--a)); box-shadow: 0 3px 0 color-mix(in oklab, var(--a) 45%, #000), 0 8px 14px -6px var(--a); transform: translateY(-2px); }
`,
    html: g("nxr-segment", "Billing period", (v) => labels(pick([["Daily", "Weekly", "Monthly"], ["List", "Board", "Timeline"], ["1D", "1W", "1M", "1Y"]], v))),
  },
  {
    key: "sphere",
    name: "Sphere Dots",
    css: `
.nxr-sphere { flex-direction: column; gap: 12px; }
.nxr-sphere label { display: flex; align-items: center; gap: 10px; }
.nxr-sphere span { position: relative; width: 22px; height: 22px; border-radius: 999px; background: #18181b; box-shadow: inset 0 2px 4px rgba(0,0,0,.8), 0 1px 0 rgba(255,255,255,.06); }
.nxr-sphere span::after { content: ""; position: absolute; inset: 4px; border-radius: 999px; background: radial-gradient(circle at 35% 30%, #fff, var(--a) 50%, color-mix(in oklab, var(--b) 60%, #000)); box-shadow: 0 2px 6px var(--a); transform: scale(0); transition: transform .45s cubic-bezier(.34,1.56,.64,1); }
.nxr-sphere input:checked + span::after { transform: scale(1); }
`,
    html: (c) => {
      const opts = pick([["Standard", "Express", "Overnight"], ["Free plan", "Pro plan", "Team plan"], ["Public", "Private", "Unlisted"]], c.v);
      return `<div class="nxr nxr-sphere" role="radiogroup" aria-label="Options" style="${c.vars}">${opts.map((o, i) => `<label><input type="radio" name="${c.uid}"${i === c.v % 3 ? " checked" : ""} /><span></span>${o}</label>`).join("")}</div>`;
    },
  },
  {
    key: "plan",
    name: "Plan Cards",
    css: `
.nxr-plan { gap: 8px; }
.nxr-plan span { display: flex; flex-direction: column; gap: 2px; width: 80px; padding: 10px; border-radius: 12px; border: 1px solid #27272a; background: #111114; transition: all .45s cubic-bezier(.16,1,.3,1); }
.nxr-plan b { font-size: 12px; color: #fafafa; }
.nxr-plan em { font-style: normal; font-size: 17px; font-weight: 700; color: #a1a1aa; transition: color .3s; }
.nxr-plan input:checked + span { border-color: var(--a); background: color-mix(in oklab, var(--a) 12%, #111114); transform: perspective(500px) rotateX(14deg) translateY(-5px); box-shadow: 0 16px 22px -14px var(--a); }
.nxr-plan input:checked + span em { color: var(--c); }
`,
    html: g("nxr-plan", "Plan", () => [
      { label: "Starter", inner: "<b>Starter</b><em>$0</em>" },
      { label: "Pro", inner: "<b>Pro</b><em>$19</em>" },
      { label: "Team", inner: "<b>Team</b><em>$49</em>" },
    ]),
  },
  {
    key: "pulse",
    name: "Pulse Rings",
    css: `
.nxr-pulse { gap: 18px; }
.nxr-pulse label { display: flex; align-items: center; gap: 8px; }
.nxr-pulse span { position: relative; width: 18px; height: 18px; border-radius: 999px; border: 2px solid #52525b; transition: border-color .3s; }
.nxr-pulse span::before { content: ""; position: absolute; inset: 3px; border-radius: 999px; background: var(--a); transform: scale(0); transition: transform .3s; }
.nxr-pulse span::after { content: ""; position: absolute; inset: -2px; border-radius: 999px; border: 2px solid var(--a); opacity: 0; }
.nxr-pulse input:checked + span { border-color: var(--a); }
.nxr-pulse input:checked + span::before { transform: scale(1); }
.nxr-pulse input:checked + span::after { animation: nxr-pulse 1.8s ease-out infinite; }
@keyframes nxr-pulse { 0% { transform: scale(1); opacity: .8; } 100% { transform: scale(2.3); opacity: 0; } }
`,
    html: (c) => {
      const opts = pick([["Low", "Mid", "High"], ["Off", "Auto", "On"], ["S", "M", "L"]], c.v);
      return `<div class="nxr nxr-pulse" role="radiogroup" aria-label="Level" style="${c.vars}">${opts.map((o, i) => `<label><input type="radio" name="${c.uid}"${i === c.v % 3 ? " checked" : ""} /><span></span>${o}</label>`).join("")}</div>`;
    },
  },
  {
    key: "chip",
    name: "Pill Chips",
    css: `
.nxr-chip { flex-wrap: wrap; gap: 8px; max-width: 250px; }
.nxr-chip span { display: block; padding: 7px 14px; border-radius: 999px; border: 1px solid #27272a; background: #111114; transition: all .35s cubic-bezier(.34,1.56,.64,1); }
.nxr-chip label:hover span { border-color: #3f3f46; }
.nxr-chip input:checked + span { color: #0a0a0a; font-weight: 600; border-color: transparent; background: linear-gradient(135deg, var(--c), var(--a)); transform: scale(1.06) translateY(-1px); box-shadow: 0 8px 16px -8px var(--a); }
`,
    html: g("nxr-chip", "Topic", (v) => labels(pick([["Design", "Code", "Marketing", "Sales"], ["Remote", "Hybrid", "On-site"], ["Beginner", "Intermediate", "Expert"]], v))),
  },
  {
    key: "list",
    name: "Check List",
    css: `
.nxr-list { flex-direction: column; gap: 6px; width: 220px; }
.nxr-list span { display: flex; align-items: center; justify-content: space-between; padding: 10px 12px; border-radius: 10px; border: 1px solid #1f1f23; background: #0f0f12; transition: all .35s cubic-bezier(.16,1,.3,1); }
.nxr-list svg { width: 16px; height: 16px; color: var(--a); opacity: 0; transform: scale(.5) rotate(-20deg); transition: all .35s cubic-bezier(.34,1.56,.64,1); }
.nxr-list input:checked + span { color: #fff; border-color: color-mix(in oklab, var(--a) 50%, transparent); background: color-mix(in oklab, var(--a) 9%, #0f0f12); transform: translateX(4px); box-shadow: -4px 0 0 var(--a); }
.nxr-list input:checked + span svg { opacity: 1; transform: none; }
`,
    html: g("nxr-list", "Delivery", (v) =>
      pick([["Standard delivery", "Express", "Store pickup"], ["Card", "Apple Pay", "Bank transfer"], ["English", "Español", "Deutsch"]], v).map((label) => ({ label, inner: `${label}${ICON.check}` })),
    ),
  },
  {
    key: "neu",
    name: "Neu Keys",
    css: `
.nxr-neu { gap: 12px; }
.nxr-neu span { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 14px; font-weight: 700; color: #71717a; background: linear-gradient(145deg, #212127, #141418); box-shadow: 5px 5px 10px rgba(0,0,0,.6), -3px -3px 8px rgba(255,255,255,.04); transition: all .25s; }
.nxr-neu input:checked + span { color: var(--c); text-shadow: 0 0 10px var(--a); box-shadow: inset 4px 4px 8px rgba(0,0,0,.7), inset -3px -3px 6px rgba(255,255,255,.04), 0 0 0 1px color-mix(in oklab, var(--a) 50%, transparent); }
`,
    html: g("nxr-neu", "Speed", (v) => labels(pick([["1×", "2×", "4×"], ["A", "B", "C"], ["HD", "2K", "4K"]], v))),
  },
  {
    key: "swatch",
    name: "Colour Swatches",
    css: `
.nxr-swatch { gap: 12px; }
.nxr-swatch span { display: block; width: 30px; height: 30px; border-radius: 999px; box-shadow: inset 0 -3px 6px rgba(0,0,0,.35), 0 4px 10px -4px #000; transition: transform .4s cubic-bezier(.34,1.56,.64,1), box-shadow .4s; }
.nxr-swatch input:checked + span { transform: translateY(-4px) scale(1.12); box-shadow: inset 0 -3px 6px rgba(0,0,0,.35), 0 0 0 3px #0b0b0e, 0 0 0 5px currentColor, 0 12px 16px -6px currentColor; }
`,
    html: (c) =>
      group(
        "nxr-swatch",
        "Colour",
        [
          { label: "Primary", inner: "", style: `color:${c.h.a};background:radial-gradient(circle at 35% 30%,#ffffff88,${c.h.a} 55%)` },
          { label: "Secondary", inner: "", style: `color:${c.h.b};background:radial-gradient(circle at 35% 30%,#ffffff88,${c.h.b} 55%)` },
          { label: "Accent", inner: "", style: `color:${c.h.c};background:radial-gradient(circle at 35% 30%,#ffffff88,${c.h.c} 55%)` },
          { label: "Graphite", inner: "", style: `color:#71717a;background:radial-gradient(circle at 35% 30%,#ffffff55,#3f3f46 55%)` },
        ],
        c.v % 4,
      )(c),
  },
  {
    key: "rating",
    name: "Star Rating",
    css: `
.nxr-rating { flex-direction: row-reverse; gap: 4px; }
.nxr-rating span { display: block; width: 28px; height: 28px; color: #3f3f46; transition: transform .3s cubic-bezier(.34,1.56,.64,1), color .2s, filter .2s; }
.nxr-rating svg { width: 100%; height: 100%; fill: currentColor; }
.nxr-rating input:checked + span, .nxr-rating label:has(input:checked) ~ label span { color: var(--a); filter: drop-shadow(0 3px 6px color-mix(in oklab, var(--a) 70%, transparent)); }
.nxr-rating label:hover span, .nxr-rating label:hover ~ label span { color: var(--c); transform: translateY(-2px) scale(1.12); }
`,
    html: (c) => {
      const sel = 3 + (c.v % 3);
      const stars = [5, 4, 3, 2, 1]
        .map((n) => `<label><input type="radio" name="${c.uid}" value="${n}" aria-label="${n} stars"${n === sel ? " checked" : ""} /><span>${ICON.star}</span></label>`)
        .join("");
      return `<div class="nxr nxr-rating" role="radiogroup" aria-label="Rating" style="${c.vars}">${stars}</div>`;
    },
  },
  {
    key: "device",
    name: "Device Tiles",
    css: `
.nxr-device { gap: 8px; }
.nxr-device span { display: flex; flex-direction: column; align-items: center; gap: 6px; width: 68px; padding: 12px 6px; border-radius: 14px; border: 1px solid #27272a; background: #111114; font-size: 11px; transition: all .5s cubic-bezier(.16,1,.3,1); }
.nxr-device svg { width: 20px; height: 20px; color: #71717a; transition: all .5s; }
.nxr-device input:checked + span { color: #fff; border-color: var(--a); background: linear-gradient(180deg, color-mix(in oklab, var(--a) 16%, #111114), #111114); transform: perspective(400px) rotateY(-12deg) rotateX(8deg) translateY(-4px); box-shadow: 0 14px 24px -12px var(--a); }
.nxr-device input:checked + span svg { color: var(--c); transform: translateY(-2px) scale(1.15); }
`,
    html: g("nxr-device", "Device", () => [
      { label: "Desktop", inner: `${ICON.monitor}Desktop` },
      { label: "Mobile", inner: `${ICON.phone}Mobile` },
      { label: "Tablet", inner: `${ICON.tablet}Tablet` },
    ]),
  },
];

export const RADIOS_STUDIO = buildStudio({ prefix: "nxr", base, styles });
