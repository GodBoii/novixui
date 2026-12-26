import { buildStudio, ICON, pick, type StudioStyle } from "./core";

const base = `
.nxi { position: relative; display: inline-block; font-size: 14px; color: #e4e4e7; }
.nxi input { font: inherit; color: inherit; box-sizing: border-box; }
.nxi input::placeholder { color: #71717a; }
`;

const styles: StudioStyle[] = [
  {
    key: "float",
    name: "Floating Label",
    css: `
.nxi-float { width: 230px; transform: perspective(500px) rotateX(0deg); transition: transform .45s cubic-bezier(.16,1,.3,1); }
.nxi-float input { width: 100%; padding: 21px 14px 8px; border-radius: 12px; border: 1px solid #27272a; background: #111114; outline: none; transition: border-color .3s, box-shadow .3s; }
.nxi-float label { position: absolute; left: 15px; top: 15px; color: #71717a; pointer-events: none; transition: all .25s; }
.nxi-float:focus-within { transform: perspective(500px) rotateX(10deg) translateY(-2px); }
.nxi-float input:focus { border-color: var(--a); box-shadow: 0 16px 24px -14px var(--a), 0 0 0 3px color-mix(in oklab, var(--a) 20%, transparent); }
.nxi-float input:focus + label, .nxi-float input:not(:placeholder-shown) + label { top: 7px; font-size: 10px; letter-spacing: .06em; text-transform: uppercase; color: var(--c); }
`,
    html: ({ vars, uid, v }) => `<div class="nxi nxi-float" style="${vars}"><input id="${uid}" type="text" placeholder=" " /><label for="${uid}">${pick(["Email address", "Full name", "Workspace", "Company", "Username"], v)}</label></div>`,
  },
  {
    key: "search",
    name: "Glass Search",
    css: `
.nxi-search { display: flex; align-items: center; gap: 10px; width: 250px; padding: 10px 12px; border-radius: 14px; border: 1px solid rgba(255,255,255,.1); background: linear-gradient(135deg, rgba(255,255,255,.07), rgba(255,255,255,.02)); backdrop-filter: blur(12px); box-shadow: inset 0 1px 0 rgba(255,255,255,.08); transition: all .4s cubic-bezier(.16,1,.3,1); }
.nxi-search svg { width: 16px; height: 16px; flex: none; color: #71717a; transition: color .3s, transform .4s; }
.nxi-search input { flex: 1; min-width: 0; background: none; border: 0; outline: none; }
.nxi-search kbd { font: 600 10px ui-monospace, monospace; padding: 3px 6px; border-radius: 6px; color: #a1a1aa; background: #1f1f23; box-shadow: 0 2px 0 #09090b; }
.nxi-search:focus-within { transform: translateY(-2px); border-color: color-mix(in oklab, var(--a) 60%, transparent); box-shadow: 0 0 0 4px color-mix(in oklab, var(--a) 15%, transparent), 0 16px 30px -18px var(--a); }
.nxi-search:focus-within svg { color: var(--c); transform: rotate(-12deg) scale(1.1); }
`,
    html: ({ vars, v }) => `<label class="nxi nxi-search" style="${vars}">${ICON.search}<input type="search" placeholder="${pick(["Search docs…", "Find a component…", "Search projects…", "Jump to…"], v)}" /><kbd>⌘K</kbd></label>`,
  },
  {
    key: "line",
    name: "Gradient Underline",
    css: `
.nxi-line { width: 230px; }
.nxi-line input { width: 100%; padding: 10px 2px; border: 0; border-bottom: 1px solid #3f3f46; background: none; outline: none; }
.nxi-line i { position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: linear-gradient(90deg, var(--a), var(--b), var(--c)); box-shadow: 0 0 10px var(--a); transform: scaleX(0); transition: transform .5s cubic-bezier(.2,.8,.2,1); }
.nxi-line input:focus ~ i { transform: scaleX(1); }
`,
    html: ({ vars, v }) => `<div class="nxi nxi-line" style="${vars}"><input type="text" aria-label="Your name" placeholder="${pick(["Your name", "Project title", "Display name", "Team name"], v)}" /><i></i></div>`,
  },
  {
    key: "neu",
    name: "Neu Inset",
    css: `
.nxi-neu input { width: 230px; padding: 14px 18px; border-radius: 14px; border: 0; outline: none; background: #141418; box-shadow: inset 4px 4px 8px rgba(0,0,0,.7), inset -3px -3px 6px rgba(255,255,255,.04); transition: box-shadow .3s; }
.nxi-neu input::placeholder { color: #52525b; }
.nxi-neu input:focus { box-shadow: inset 4px 4px 8px rgba(0,0,0,.7), inset -3px -3px 6px rgba(255,255,255,.04), 0 0 0 2px color-mix(in oklab, var(--a) 70%, transparent), 0 0 20px -6px var(--a); }
`,
    html: ({ vars, v }) => `<div class="nxi nxi-neu" style="${vars}"><input type="text" aria-label="Message" placeholder="${pick(["Type a message…", "Add a note…", "Write a reply…"], v)}" /></div>`,
  },
  {
    key: "orbit",
    name: "Orbit Border",
    css: `
@property --nxi-ang { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
.nxi-orbit { padding: 1.5px; border-radius: 14px; background: #27272a; transition: box-shadow .4s; }
.nxi-orbit:focus-within, .nxi-orbit:hover { background: conic-gradient(from var(--nxi-ang), var(--a), var(--b), var(--c), var(--a)); animation: nxi-ang 2.4s linear infinite; box-shadow: 0 0 24px -6px var(--a); }
.nxi-orbit input { display: block; width: 230px; padding: 12px 16px; border-radius: 12.5px; border: 0; outline: none; background: #0c0c0f; }
@keyframes nxi-ang { to { --nxi-ang: 360deg; } }
`,
    html: ({ vars, v }) => `<div class="nxi nxi-orbit" style="${vars}"><input type="text" aria-label="Prompt" placeholder="${pick(["Ask the AI anything…", "Describe your idea…", "Generate an image of…"], v)}" /></div>`,
  },
  {
    key: "pill",
    name: "Action Pill",
    css: `
.nxi-pill { display: flex; align-items: center; width: 266px; padding: 5px; border-radius: 999px; border: 1px solid #27272a; background: #111114; transition: border-color .3s, box-shadow .3s; }
.nxi-pill input { flex: 1; min-width: 0; padding: 0 12px; background: none; border: 0; outline: none; }
.nxi-pill button { border: 0; border-radius: 999px; padding: 9px 16px; font-family: inherit; font-size: 13px; font-weight: 700; color: var(--ink); background: linear-gradient(135deg, var(--a), var(--b)); box-shadow: 0 3px 0 color-mix(in oklab, var(--a) 45%, #000); cursor: pointer; transition: transform .15s, box-shadow .15s; }
.nxi-pill button:hover { transform: translateY(-1px); }
.nxi-pill button:active { transform: translateY(2px); box-shadow: 0 1px 0 color-mix(in oklab, var(--a) 45%, #000); }
.nxi-pill:focus-within { border-color: var(--a); box-shadow: 0 0 0 4px color-mix(in oklab, var(--a) 15%, transparent); }
`,
    html: ({ vars, v }) => `<div class="nxi nxi-pill" style="${vars}"><input type="email" aria-label="Email" placeholder="you@company.com" /><button type="button">${pick(["Join", "Subscribe", "Notify me", "Get access"], v)}</button></div>`,
  },
  {
    key: "tilt",
    name: "Tilted Field",
    css: `
.nxi-tilt { width: 236px; padding: 12px 14px; border-radius: 14px; border: 1px solid #27272a; background: linear-gradient(160deg, #18181c, #0d0d10); transform: perspective(600px) rotateX(20deg); box-shadow: 0 18px 20px -14px rgba(0,0,0,.9); transition: transform .5s cubic-bezier(.16,1,.3,1), box-shadow .5s, border-color .5s; }
.nxi-tilt label { display: block; margin-bottom: 6px; font-size: 10px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--c); }
.nxi-tilt input { width: 100%; padding: 0; background: none; border: 0; outline: none; font-size: 15px; }
.nxi-tilt:hover, .nxi-tilt:focus-within { transform: perspective(600px) rotateX(0deg) translateY(-3px); border-color: color-mix(in oklab, var(--a) 50%, transparent); box-shadow: 0 20px 34px -16px var(--a); }
`,
    html: ({ vars, uid, v }) => {
      const [l, p] = pick([["Card holder", "Ada Lovelace"], ["Domain", "novix.dev"], ["Invite code", "NX-2048"], ["City", "Lisbon"]], v);
      return `<div class="nxi nxi-tilt" style="${vars}"><label for="${uid}">${l}</label><input id="${uid}" type="text" placeholder="${p}" /></div>`;
    },
  },
  {
    key: "term",
    name: "Terminal Prompt",
    css: `
.nxi-term { display: flex; align-items: center; gap: 8px; width: 250px; padding: 11px 14px; border-radius: 10px; background: #050507; border: 1px solid color-mix(in oklab, var(--a) 35%, #18181b); font-family: ui-monospace, SFMono-Regular, monospace; font-size: 13px; box-shadow: inset 0 0 20px color-mix(in oklab, var(--a) 8%, transparent); transition: box-shadow .3s; }
.nxi-term span { color: var(--a); text-shadow: 0 0 8px var(--a); }
.nxi-term input { flex: 1; min-width: 0; padding: 0; background: none; border: 0; outline: none; color: var(--c); caret-color: var(--a); font-family: inherit; }
.nxi-term input::placeholder { color: #3f3f46; }
.nxi-term:focus-within { box-shadow: inset 0 0 20px color-mix(in oklab, var(--a) 14%, transparent), 0 0 0 1px var(--a), 0 0 22px -6px var(--a); }
`,
    html: ({ vars, v }) => `<label class="nxi nxi-term" style="${vars}"><span>${pick(["$", "❯", "λ", ">"], v)}</span><input type="text" aria-label="Command" placeholder="${pick(["npx novix add button", "git commit -m", "deploy --prod"], v)}" /></label>`,
  },
  {
    key: "strength",
    name: "Password Strength",
    css: `
.nxi-strength { width: 236px; }
.nxi-strength input { width: 100%; padding: 12px 14px; border-radius: 12px; border: 1px solid #27272a; background: #111114; outline: none; transition: border-color .3s; }
.nxi-strength input:focus { border-color: var(--a); }
.nxi-strength .nxi-meter { display: flex; gap: 4px; margin-top: 8px; }
.nxi-strength .nxi-meter i { flex: 1; height: 4px; border-radius: 4px; background: #27272a; transition: transform .3s; }
.nxi-strength .nxi-meter i.on { background: linear-gradient(90deg, var(--a), var(--b)); box-shadow: 0 0 8px -1px var(--a); }
.nxi-strength:focus-within .nxi-meter i.on { transform: scaleY(1.6); }
.nxi-strength small { display: block; margin-top: 6px; font-size: 11px; color: #71717a; }
`,
    html: ({ vars, v }) => {
      const lvl = (v % 4) + 1;
      const bars = [1, 2, 3, 4].map((i) => `<i${i <= lvl ? ' class="on"' : ""}></i>`).join("");
      return `<div class="nxi nxi-strength" style="${vars}"><input type="password" aria-label="Password" placeholder="Password" /><div class="nxi-meter">${bars}</div><small>${["Weak — add symbols", "Fair — almost there", "Good password", "Strong password"][lvl - 1]}</small></div>`;
    },
  },
  {
    key: "tags",
    name: "Tag Field",
    css: `
.nxi-tags { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; width: 256px; padding: 8px; border-radius: 12px; border: 1px solid #27272a; background: #111114; transition: border-color .3s, box-shadow .3s; }
.nxi-tags b { display: inline-flex; align-items: center; gap: 5px; padding: 4px 9px; border-radius: 8px; font-size: 12px; font-weight: 600; color: var(--ink); background: linear-gradient(135deg, var(--a), var(--b)); box-shadow: 0 3px 0 color-mix(in oklab, var(--a) 50%, #000); animation: nxi-pop .45s cubic-bezier(.34,1.56,.64,1) both; }
.nxi-tags b:nth-child(2) { animation-delay: .08s; }
.nxi-tags b:nth-child(3) { animation-delay: .16s; }
.nxi-tags input { flex: 1; min-width: 70px; padding: 4px; background: none; border: 0; outline: none; font-size: 13px; }
.nxi-tags:focus-within { border-color: var(--a); box-shadow: 0 0 0 3px color-mix(in oklab, var(--a) 15%, transparent); }
@keyframes nxi-pop { from { transform: scale(.6) translateY(4px); opacity: 0; } }
`,
    html: ({ vars, v }) => {
      const tags = pick([["react", "motion"], ["design", "ui", "ux"], ["ai", "llm"], ["saas", "b2b"]], v);
      return `<div class="nxi nxi-tags" style="${vars}">${tags.map((t) => `<b>${t} ×</b>`).join("")}<input type="text" aria-label="Add tag" placeholder="Add tag…" /></div>`;
    },
  },
];

export const INPUTS_STUDIO = buildStudio({ prefix: "nxi", base, styles });
