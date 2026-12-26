import { buildStudio, ICON, pick, type StudioStyle } from "./core";

const TEXTS = ["Wi-Fi", "Bluetooth", "Airplane mode", "Notifications", "Auto-sync", "Dark mode", "Location", "Do not disturb", "Hotspot", "Battery saver"];
const on = (v: number) => (v % 2 === 0 ? " checked" : "");

const base = `
.nxt { position: relative; display: inline-flex; align-items: center; gap: 12px; cursor: pointer; font-size: 13px; font-weight: 500; color: #d4d4d8; user-select: none; -webkit-tap-highlight-color: transparent; }
.nxt input { position: absolute; opacity: 0; width: 1px; height: 1px; pointer-events: none; }
.nxt input:focus-visible ~ .nxt-track { outline: 2px solid var(--c); outline-offset: 3px; }
.nxt-track { position: relative; display: inline-block; flex: none; }
.nxt-thumb { position: absolute; display: block; }
`;

const sw = (cls: string, inner = `<span class="nxt-thumb"></span>`) => ({ vars, v, uid }: { vars: string; v: number; uid: string }) =>
  `<label class="nxt ${cls}" style="${vars}" for="${uid}"><input id="${uid}" type="checkbox" role="switch"${on(v)} /><span class="nxt-track">${inner}</span><span>${pick(TEXTS, v + cls.length)}</span></label>`;

const styles: StudioStyle[] = [
  {
    key: "sphere",
    name: "Glossy Sphere",
    css: `
.nxt-sphere .nxt-track { width: 60px; height: 32px; border-radius: 999px; background: #1c1c21; box-shadow: inset 0 2px 6px rgba(0,0,0,.7), 0 1px 0 rgba(255,255,255,.05); transition: background .4s, box-shadow .4s; }
.nxt-sphere .nxt-thumb { top: 3px; left: 3px; width: 26px; height: 26px; border-radius: 999px; background: radial-gradient(circle at 32% 28%, #fff, #d4d4d8 35%, #71717a 100%); box-shadow: 0 4px 8px rgba(0,0,0,.5); transition: transform .45s cubic-bezier(.34,1.56,.64,1), background .4s; }
.nxt-sphere input:checked ~ .nxt-track { background: linear-gradient(90deg, var(--a), var(--b)); box-shadow: inset 0 2px 6px rgba(0,0,0,.35), 0 0 18px -4px var(--a); }
.nxt-sphere input:checked ~ .nxt-track .nxt-thumb { transform: translateX(28px); background: radial-gradient(circle at 32% 28%, #fff, var(--c) 40%, color-mix(in oklab, var(--a) 70%, #000)); }
`,
    html: sw("nxt-sphere"),
  },
  {
    key: "rocker",
    name: "Rocker Switch",
    css: `
.nxt-rocker .nxt-track { display: flex; width: 86px; height: 38px; padding: 3px; border-radius: 10px; background: #0c0c0f; box-shadow: inset 0 2px 4px rgba(0,0,0,.8); perspective: 300px; }
.nxt-rocker .nxt-thumb { position: relative; flex: 1; display: grid; grid-template-columns: 1fr 1fr; border-radius: 7px; font-size: 10px; font-weight: 800; letter-spacing: .08em; background: linear-gradient(90deg, #3f3f46, #27272a 50%, #1f1f23); box-shadow: 0 4px 10px rgba(0,0,0,.6); transform: rotateY(18deg); transition: transform .35s cubic-bezier(.2,.8,.2,1), background .35s; }
.nxt-rocker .nxt-thumb b { display: grid; place-items: center; color: #71717a; transition: color .3s, text-shadow .3s; }
.nxt-rocker input:not(:checked) ~ .nxt-track b:first-child { color: #e4e4e7; }
.nxt-rocker input:checked ~ .nxt-track .nxt-thumb { transform: rotateY(-18deg); background: linear-gradient(90deg, #1f1f23, color-mix(in oklab, var(--a) 45%, #27272a) 50%, var(--a)); }
.nxt-rocker input:checked ~ .nxt-track b:last-child { color: var(--ink); text-shadow: 0 0 8px var(--c); }
`,
    html: sw("nxt-rocker", `<span class="nxt-thumb"><b>OFF</b><b>ON</b></span>`),
  },
  {
    key: "sky",
    name: "Day & Night",
    css: `
.nxt-sky .nxt-track { overflow: hidden; width: 68px; height: 34px; border-radius: 999px; background: linear-gradient(180deg, #0b1026, #1e1b4b); box-shadow: inset 0 2px 6px rgba(0,0,0,.6); transition: background .5s; }
.nxt-sky .nxt-track::before { content: ""; position: absolute; inset: 0; background: radial-gradient(1.5px 1.5px at 62% 30%, #fff, transparent), radial-gradient(1px 1px at 78% 68%, #fff, transparent), radial-gradient(1.2px 1.2px at 88% 40%, #fff, transparent); transition: opacity .4s; }
.nxt-sky .nxt-thumb { top: 4px; left: 4px; width: 26px; height: 26px; border-radius: 999px; background: #e5e7eb; box-shadow: inset -6px -3px 0 #9ca3af, 0 0 12px rgba(255,255,255,.35); transition: transform .55s cubic-bezier(.34,1.56,.64,1), background .5s, box-shadow .5s; }
.nxt-sky input:checked ~ .nxt-track { background: linear-gradient(180deg, var(--b), var(--a)); }
.nxt-sky input:checked ~ .nxt-track::before { opacity: 0; }
.nxt-sky input:checked ~ .nxt-track .nxt-thumb { transform: translateX(34px) rotate(180deg); background: var(--c); box-shadow: inset 0 0 0 transparent, 0 0 18px var(--c), 0 0 0 4px color-mix(in oklab, var(--c) 30%, transparent); }
`,
    html: sw("nxt-sky"),
  },
  {
    key: "lever",
    name: "Raised Lever",
    css: `
.nxt-lever .nxt-track { width: 64px; height: 30px; border-radius: 8px; background: linear-gradient(180deg, #09090b, #18181b); box-shadow: inset 0 3px 6px rgba(0,0,0,.9), 0 1px 0 rgba(255,255,255,.06); transition: box-shadow .3s; }
.nxt-lever .nxt-thumb { top: -5px; left: 2px; width: 30px; height: 34px; border-radius: 7px; background: linear-gradient(180deg, #52525b, #3f3f46); box-shadow: 0 5px 0 #27272a, 0 8px 14px rgba(0,0,0,.6); transition: transform .3s cubic-bezier(.2,.8,.2,1), background .3s, box-shadow .3s; }
.nxt-lever .nxt-thumb::after { content: ""; position: absolute; left: 50%; top: 10px; width: 2px; height: 12px; margin-left: -1px; border-radius: 2px; background: rgba(255,255,255,.3); box-shadow: -5px 0 0 rgba(255,255,255,.15), 5px 0 0 rgba(255,255,255,.15); }
.nxt-lever input:checked ~ .nxt-track { box-shadow: inset 0 3px 6px rgba(0,0,0,.9), 0 0 16px -4px var(--a); }
.nxt-lever input:checked ~ .nxt-track .nxt-thumb { transform: translateX(30px); background: linear-gradient(180deg, var(--c), var(--a)); box-shadow: 0 5px 0 color-mix(in oklab, var(--a) 45%, #000), 0 8px 16px -4px var(--a); }
`,
    html: sw("nxt-lever"),
  },
  {
    key: "stretch",
    name: "Elastic Tilt",
    css: `
.nxt-stretch .nxt-track { width: 58px; height: 30px; border-radius: 999px; background: #27272a; transform: perspective(300px) rotateX(0deg); transition: background .35s, box-shadow .35s, transform .4s; }
.nxt-stretch:hover .nxt-track { transform: perspective(300px) rotateX(22deg); }
.nxt-stretch .nxt-thumb { top: 3px; left: 3px; width: 24px; height: 24px; border-radius: 999px; background: #fafafa; box-shadow: 0 3px 6px rgba(0,0,0,.45); transition: left .35s cubic-bezier(.65,0,.35,1), width .2s; }
.nxt-stretch:active .nxt-thumb { width: 32px; }
.nxt-stretch input:checked ~ .nxt-track { background: linear-gradient(90deg, var(--a), var(--b)); box-shadow: 0 0 16px -4px var(--a); }
.nxt-stretch input:checked ~ .nxt-track .nxt-thumb { left: calc(100% - 27px); }
.nxt-stretch:active input:checked ~ .nxt-track .nxt-thumb { left: calc(100% - 35px); }
`,
    html: sw("nxt-stretch"),
  },
  {
    key: "power",
    name: "Power Button",
    css: `
.nxt-power .nxt-track { display: grid; place-items: center; width: 58px; height: 58px; border-radius: 999px; color: #52525b; background: linear-gradient(145deg, #232329, #131317); box-shadow: 6px 6px 14px rgba(0,0,0,.7), -4px -4px 10px rgba(255,255,255,.04), inset 0 0 0 2px #1f1f24; transition: all .3s; }
.nxt-power svg { width: 24px; height: 24px; transition: filter .3s; }
.nxt-power:active .nxt-track { transform: scale(.94); }
.nxt-power input:checked ~ .nxt-track { color: var(--c); box-shadow: inset 4px 4px 10px rgba(0,0,0,.7), inset -3px -3px 8px rgba(255,255,255,.04), 0 0 0 2px var(--a), 0 0 24px -2px var(--a); }
.nxt-power input:checked ~ .nxt-track svg { filter: drop-shadow(0 0 6px var(--a)); }
`,
    html: sw("nxt-power", ICON.power),
  },
  {
    key: "groove",
    name: "Neu Groove",
    css: `
.nxt-groove .nxt-track { width: 70px; height: 34px; border-radius: 999px; background: #141418; box-shadow: inset 4px 4px 8px rgba(0,0,0,.75), inset -3px -3px 6px rgba(255,255,255,.04); }
.nxt-groove .nxt-thumb { top: 4px; left: 4px; width: 26px; height: 26px; border-radius: 999px; background: linear-gradient(145deg, #2a2a31, #1a1a1f); box-shadow: 3px 3px 6px rgba(0,0,0,.6), -2px -2px 4px rgba(255,255,255,.05); transition: transform .45s cubic-bezier(.34,1.56,.64,1); }
.nxt-groove .nxt-thumb::after { content: ""; position: absolute; inset: 9px; border-radius: 999px; background: #3f3f46; transition: all .3s; }
.nxt-groove input:checked ~ .nxt-track .nxt-thumb { transform: translateX(36px); }
.nxt-groove input:checked ~ .nxt-track .nxt-thumb::after { background: var(--a); box-shadow: 0 0 10px var(--a); }
`,
    html: sw("nxt-groove"),
  },
  {
    key: "label",
    name: "On / Off Capsule",
    css: `
.nxt-label .nxt-track { display: flex; align-items: center; justify-content: space-between; width: 78px; height: 32px; padding: 0 11px; border-radius: 999px; font-size: 10px; font-weight: 800; letter-spacing: .08em; color: #71717a; background: #18181b; border: 1px solid #27272a; transition: all .35s; }
.nxt-label .nxt-thumb { top: 3px; left: 3px; width: 36px; height: 24px; border-radius: 999px; background: linear-gradient(180deg, #3f3f46, #27272a); box-shadow: 0 3px 8px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.1); transition: transform .4s cubic-bezier(.34,1.56,.64,1), background .35s; }
.nxt-label input:checked ~ .nxt-track { color: var(--c); border-color: var(--a); background: color-mix(in oklab, var(--a) 15%, #18181b); }
.nxt-label input:checked ~ .nxt-track .nxt-thumb { transform: translateX(34px); background: linear-gradient(180deg, var(--c), var(--a)); }
`,
    html: sw("nxt-label", `<b>ON</b><b>OFF</b><span class="nxt-thumb"></span>`),
  },
  {
    key: "cube",
    name: "Rolling Cube",
    css: `
.nxt-cube .nxt-track { width: 66px; height: 30px; border-radius: 8px; background: #141418; border: 1px solid #27272a; perspective: 200px; transition: border-color .4s; }
.nxt-cube .nxt-thumb { top: 3px; left: 3px; width: 22px; height: 22px; border-radius: 5px; background: linear-gradient(135deg, #71717a, #3f3f46); box-shadow: 0 4px 8px rgba(0,0,0,.5); transition: transform .55s cubic-bezier(.34,1.3,.64,1), background .4s, box-shadow .4s; }
.nxt-cube input:checked ~ .nxt-track { border-color: color-mix(in oklab, var(--a) 55%, transparent); }
.nxt-cube input:checked ~ .nxt-track .nxt-thumb { transform: translateX(36px) rotateX(180deg) rotateZ(90deg); background: linear-gradient(135deg, var(--c), var(--a)); box-shadow: 0 0 14px var(--a); }
`,
    html: sw("nxt-cube"),
  },
  {
    key: "vertical",
    name: "Vertical Tilt",
    css: `
.nxt-vertical .nxt-track { width: 32px; height: 60px; border-radius: 999px; background: #18181b; border: 1px solid #27272a; transform: perspective(300px) rotateX(22deg); transition: all .45s; }
.nxt-vertical .nxt-thumb { left: 3px; bottom: 3px; width: 24px; height: 24px; border-radius: 999px; background: linear-gradient(180deg, #e4e4e7, #a1a1aa); box-shadow: 0 4px 8px rgba(0,0,0,.5); transition: transform .45s cubic-bezier(.34,1.56,.64,1), background .4s; }
.nxt-vertical input:checked ~ .nxt-track { border-color: transparent; background: linear-gradient(0deg, var(--a), var(--b)); transform: perspective(300px) rotateX(-22deg); box-shadow: 0 0 18px -4px var(--a); }
.nxt-vertical input:checked ~ .nxt-track .nxt-thumb { transform: translateY(-28px); background: #fff; }
`,
    html: sw("nxt-vertical"),
  },
];

export const TOGGLES_STUDIO = buildStudio({ prefix: "nxt", base, styles });
