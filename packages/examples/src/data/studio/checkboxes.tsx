import { buildStudio, ICON, pick, type StudioStyle } from "./core";

const TEXTS = ["Remember me", "Accept terms", "Enable sync", "Notify me", "Dark mode", "Auto-save", "Beta features", "Share usage", "2FA enabled", "Weekly digest"];
const checked = (v: number) => (v % 2 === 0 ? " checked" : "");

const base = `
.nxc { position: relative; display: inline-flex; align-items: center; gap: 12px; cursor: pointer; font-size: 14px; font-weight: 500; color: #e4e4e7; user-select: none; -webkit-tap-highlight-color: transparent; }
.nxc input { position: absolute; opacity: 0; width: 1px; height: 1px; pointer-events: none; }
.nxc input:focus-visible ~ .nxc-box { outline: 2px solid var(--c); outline-offset: 3px; }
.nxc svg { display: block; }
`;

const simple = (cls: string, text: string) => ({ vars, v, uid }: { vars: string; v: number; uid: string }) =>
  `<label class="nxc ${cls}" style="${vars}" for="${uid}"><input id="${uid}" type="checkbox"${checked(v)} /><span class="nxc-box">${ICON.check}</span><span class="nxc-t">${text || pick(TEXTS, v)}</span></label>`;

const styles: StudioStyle[] = [
  {
    key: "flip",
    name: "Flip Cube",
    css: `
.nxc-flip .nxc-box { position: relative; width: 26px; height: 26px; perspective: 200px; }
.nxc-flip .nxc-box i { position: absolute; inset: 0; display: grid; place-items: center; border-radius: 8px; backface-visibility: hidden; transition: transform .55s cubic-bezier(.34,1.56,.64,1); }
.nxc-flip .nxc-front { border: 2px solid color-mix(in oklab, var(--a) 55%, #52525b); background: rgba(255,255,255,.03); }
.nxc-flip .nxc-back { color: var(--ink); background: linear-gradient(135deg, var(--a), var(--b)); box-shadow: 0 6px 14px -4px var(--a); transform: rotateY(180deg); }
.nxc-flip .nxc-back svg { width: 15px; height: 15px; }
.nxc-flip input:checked ~ .nxc-box .nxc-front { transform: rotateY(-180deg); }
.nxc-flip input:checked ~ .nxc-box .nxc-back { transform: rotateY(0deg); }
`,
    html: ({ vars, v, uid }) => `<label class="nxc nxc-flip" style="${vars}" for="${uid}"><input id="${uid}" type="checkbox"${checked(v)} /><span class="nxc-box"><i class="nxc-front"></i><i class="nxc-back">${ICON.check}</i></span><span>${pick(TEXTS, v)}</span></label>`,
  },
  {
    key: "draw",
    name: "Spring Draw",
    css: `
.nxc-draw .nxc-box { display: grid; place-items: center; width: 26px; height: 26px; border-radius: 8px; border: 2px solid #3f3f46; background: #18181b; color: var(--ink); transition: all .35s cubic-bezier(.34,1.56,.64,1); }
.nxc-draw svg { width: 16px; height: 16px; stroke-dasharray: 24; stroke-dashoffset: 24; transition: stroke-dashoffset .35s .1s ease; }
.nxc-draw input:checked ~ .nxc-box { border-color: transparent; background: linear-gradient(135deg, var(--a), var(--b)); transform: scale(1.1) rotate(-6deg); box-shadow: 0 8px 18px -6px var(--a); }
.nxc-draw input:checked ~ .nxc-box svg { stroke-dashoffset: 0; }
.nxc-draw:active .nxc-box { transform: scale(.85); }
`,
    html: (c) => simple("nxc-draw", pick(TEXTS, c.v + 1))(c),
  },
  {
    key: "key",
    name: "Pressed Key",
    css: `
.nxc-key .nxc-box { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 9px; color: transparent; background: linear-gradient(180deg, #3f3f46, #27272a); box-shadow: 0 5px 0 #111113, 0 9px 14px -4px rgba(0,0,0,.7), inset 0 1px 0 rgba(255,255,255,.1); transform: translateY(-3px); transition: all .18s; }
.nxc-key svg { width: 16px; height: 16px; }
.nxc-key input:checked ~ .nxc-box { color: var(--ink); background: linear-gradient(180deg, color-mix(in oklab, var(--a) 85%, #fff), var(--a)); box-shadow: 0 1px 0 color-mix(in oklab, var(--a) 45%, #000), 0 0 18px -2px var(--a), inset 0 1px 0 rgba(255,255,255,.3); transform: translateY(1px); }
`,
    html: (c) => simple("nxc-key", pick(TEXTS, c.v + 2))(c),
  },
  {
    key: "burst",
    name: "Ring Burst",
    css: `
.nxc-burst .nxc-box { position: relative; display: grid; place-items: center; width: 26px; height: 26px; border-radius: 999px; border: 2px solid #52525b; color: transparent; transition: all .3s; }
.nxc-burst .nxc-box::after { content: ""; position: absolute; inset: -2px; border-radius: inherit; border: 2px solid var(--a); opacity: 0; }
.nxc-burst svg { width: 14px; height: 14px; }
.nxc-burst input:checked ~ .nxc-box { border-color: var(--a); background: radial-gradient(circle at 35% 30%, var(--c), var(--a) 60%); color: var(--ink); box-shadow: 0 6px 14px -6px var(--a); }
.nxc-burst input:checked ~ .nxc-box::after { animation: nxc-burst .6s ease-out; }
@keyframes nxc-burst { from { opacity: .9; transform: scale(1); } to { opacity: 0; transform: scale(2.3); } }
`,
    html: (c) => simple("nxc-burst", pick(TEXTS, c.v + 3))(c),
  },
  {
    key: "orb",
    name: "Liquid Orb",
    css: `
.nxc-orb .nxc-box { position: relative; overflow: hidden; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 999px; border: 1px solid rgba(255,255,255,.15); background: radial-gradient(circle at 30% 25%, rgba(255,255,255,.2), rgba(255,255,255,.02) 60%); box-shadow: inset 0 -4px 8px rgba(0,0,0,.4), 0 6px 16px -8px #000; color: var(--ink); }
.nxc-orb .nxc-box::before { content: ""; position: absolute; inset: -20%; border-radius: 40%; background: linear-gradient(0deg, var(--a), var(--b)); transform: translateY(100%) rotate(0deg); transition: transform .6s cubic-bezier(.2,.8,.2,1); }
.nxc-orb .nxc-box::after { content: ""; position: absolute; top: 3px; left: 7px; right: 7px; height: 8px; border-radius: 999px; background: linear-gradient(rgba(255,255,255,.55), transparent); }
.nxc-orb svg { position: relative; width: 14px; height: 14px; opacity: 0; transform: scale(.4); transition: all .3s .2s; }
.nxc-orb input:checked ~ .nxc-box::before { transform: translateY(0) rotate(160deg); }
.nxc-orb input:checked ~ .nxc-box svg { opacity: 1; transform: scale(1); }
`,
    html: (c) => simple("nxc-orb", pick(TEXTS, c.v + 4))(c),
  },
  {
    key: "chip",
    name: "Lift Chip",
    css: `
.nxc-chip { padding: 10px 16px 10px 12px; border-radius: 14px; border: 1px solid #27272a; background: #111114; transition: all .4s cubic-bezier(.16,1,.3,1); }
.nxc-chip .nxc-box { display: grid; place-items: center; width: 20px; height: 20px; border-radius: 6px; border: 1.5px solid #52525b; color: transparent; transition: all .3s; }
.nxc-chip svg { width: 13px; height: 13px; }
.nxc-chip:has(input:checked) { color: #fff; border-color: color-mix(in oklab, var(--a) 60%, transparent); background: color-mix(in oklab, var(--a) 12%, #111114); transform: perspective(400px) rotateX(10deg) translateY(-3px); box-shadow: 0 14px 24px -12px var(--a); }
.nxc-chip input:checked ~ .nxc-box { border-color: var(--a); background: var(--a); color: var(--ink); }
`,
    html: (c) => simple("nxc-chip", pick(TEXTS, c.v + 5))(c),
  },
  {
    key: "neon",
    name: "Neon Square",
    css: `
.nxc-neon .nxc-box { display: grid; place-items: center; width: 24px; height: 24px; border-radius: 4px; border: 2px solid color-mix(in oklab, var(--a) 45%, #27272a); color: var(--c); transition: all .3s; }
.nxc-neon svg { width: 15px; height: 15px; opacity: 0; filter: drop-shadow(0 0 4px var(--a)); transition: opacity .2s; }
.nxc-neon .nxc-t { transition: color .3s, text-shadow .3s; }
.nxc-neon input:checked ~ .nxc-box { border-color: var(--a); box-shadow: 0 0 10px var(--a), inset 0 0 8px color-mix(in oklab, var(--a) 50%, transparent); animation: nxc-flicker 2.6s infinite; }
.nxc-neon input:checked ~ .nxc-box svg { opacity: 1; }
.nxc-neon input:checked ~ .nxc-t { color: var(--c); text-shadow: 0 0 10px var(--a); }
@keyframes nxc-flicker { 0%, 90%, 100% { opacity: 1; } 92% { opacity: .55; } 94% { opacity: 1; } 96% { opacity: .7; } }
`,
    html: (c) => simple("nxc-neon", pick(TEXTS, c.v + 6))(c),
  },
  {
    key: "star",
    name: "Star Favourite",
    css: `
.nxc-star .nxc-box { width: 28px; height: 28px; color: #52525b; transition: transform .5s cubic-bezier(.34,1.56,.64,1), color .3s, filter .3s; }
.nxc-star svg { width: 100%; height: 100%; fill: transparent; stroke: currentColor; stroke-width: 1.8; stroke-linejoin: round; transition: fill .3s; }
.nxc-star:hover .nxc-box { transform: scale(1.1); }
.nxc-star input:checked ~ .nxc-box { color: var(--a); transform: rotate(72deg) scale(1.15); filter: drop-shadow(0 4px 10px var(--a)); }
.nxc-star input:checked ~ .nxc-box svg { fill: var(--a); }
`,
    html: ({ vars, v, uid }) => `<label class="nxc nxc-star" style="${vars}" for="${uid}"><input id="${uid}" type="checkbox"${checked(v)} /><span class="nxc-box">${ICON.star}</span><span>${pick(["Add to favourites", "Star repository", "Pin project", "Save for later"], v)}</span></label>`,
  },
  {
    key: "task",
    name: "Task Strike",
    css: `
.nxc-task .nxc-box { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 999px; border: 2px solid var(--a); color: var(--ink); transition: all .3s; }
.nxc-task svg { width: 12px; height: 12px; transform: scale(0); transition: transform .3s cubic-bezier(.34,1.56,.64,1); }
.nxc-task .nxc-t { position: relative; transition: color .3s; }
.nxc-task .nxc-t::after { content: ""; position: absolute; left: -2px; right: -2px; top: 52%; height: 2px; border-radius: 2px; background: var(--a); transform: scaleX(0); transform-origin: left; transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.nxc-task input:checked ~ .nxc-box { background: var(--a); box-shadow: 0 0 12px -2px var(--a); }
.nxc-task input:checked ~ .nxc-box svg { transform: scale(1); }
.nxc-task input:checked ~ .nxc-t { color: #71717a; }
.nxc-task input:checked ~ .nxc-t::after { transform: scaleX(1); }
`,
    html: (c) => simple("nxc-task", pick(["Ship the release", "Review PR #128", "Update tokens", "Write changelog", "Book the demo"], c.v))(c),
  },
  {
    key: "card",
    name: "Tilt Option",
    css: `
.nxc-card { flex-direction: column; align-items: flex-start; gap: 4px; width: 172px; padding: 14px; border-radius: 16px; border: 1px solid #27272a; background: linear-gradient(160deg, #16161a, #0c0c0f); transition: all .5s cubic-bezier(.16,1,.3,1); }
.nxc-card .nxc-box { position: absolute; top: 12px; right: 12px; display: grid; place-items: center; width: 20px; height: 20px; border-radius: 999px; border: 1.5px solid #3f3f46; color: transparent; transition: all .3s; }
.nxc-card svg { width: 12px; height: 12px; }
.nxc-card .nxc-ic { width: 30px; height: 30px; margin-bottom: 6px; border-radius: 9px; background: linear-gradient(135deg, var(--a), var(--b)); box-shadow: 0 8px 16px -6px var(--a); }
.nxc-card b { font-weight: 600; }
.nxc-card small { font-size: 11px; color: #71717a; }
.nxc-card:has(input:checked) { border-color: var(--a); transform: perspective(600px) rotateX(10deg) rotateY(-8deg) translateY(-2px); box-shadow: 0 20px 30px -16px var(--a); }
.nxc-card input:checked ~ .nxc-box { border-color: var(--a); background: var(--a); color: var(--ink); }
`,
    html: ({ vars, v, uid }) => {
      const [t, s] = pick([["Analytics", "Track product usage"], ["Backups", "Nightly snapshots"], ["Alerts", "Ping on incidents"], ["Edge cache", "Serve from 300 cities"], ["AI assist", "Smart suggestions"]], v);
      return `<label class="nxc nxc-card" style="${vars}" for="${uid}"><input id="${uid}" type="checkbox"${checked(v + 1)} /><span class="nxc-box">${ICON.check}</span><span class="nxc-ic"></span><b>${t}</b><small>${s}</small></label>`;
    },
  },
];

export const CHECKBOXES_STUDIO = buildStudio({ prefix: "nxc", base, styles });
