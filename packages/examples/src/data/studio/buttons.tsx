import { buildStudio, ICON, pick, type StudioStyle } from "./core";

const LABELS = ["Get started", "Deploy", "Continue", "Launch app", "Download", "Explore", "Confirm", "Send", "Save", "Submit"];

const base = `
.nxb { position: relative; font-family: inherit; font-size: 14px; font-weight: 600; line-height: 1; cursor: pointer; outline: none; -webkit-tap-highlight-color: transparent; }
.nxb:focus-visible { outline: 2px solid var(--c); outline-offset: 4px; }
`;

const styles: StudioStyle[] = [
  {
    key: "keycap",
    name: "Keycap 3D",
    css: `
.nxb-keycap { --d: color-mix(in oklab, var(--a) 45%, #000); border: 0; border-radius: 14px; padding: 14px 28px; color: var(--ink); background: linear-gradient(180deg, color-mix(in oklab, var(--a) 85%, #fff), var(--a) 45%, color-mix(in oklab, var(--a) 70%, var(--b))); box-shadow: 0 6px 0 var(--d), 0 14px 24px -8px color-mix(in oklab, var(--a) 60%, transparent), inset 0 1px 0 rgba(255,255,255,.35); transition: transform .15s cubic-bezier(.3,.7,.4,1), box-shadow .15s; }
.nxb-keycap:hover { transform: translateY(-2px); box-shadow: 0 8px 0 var(--d), 0 20px 30px -8px color-mix(in oklab, var(--a) 70%, transparent), inset 0 1px 0 rgba(255,255,255,.35); }
.nxb-keycap:active { transform: translateY(5px); box-shadow: 0 1px 0 var(--d), 0 6px 12px -6px color-mix(in oklab, var(--a) 60%, transparent), inset 0 1px 0 rgba(255,255,255,.2); }
`,
    html: ({ vars, v }) => `<button type="button" class="nxb nxb-keycap" style="${vars}">${pick(LABELS, v)}</button>`,
  },
  {
    key: "glass",
    name: "Glass Tilt",
    css: `
.nxb-glass { overflow: hidden; border-radius: 16px; padding: 14px 28px; color: var(--ink); border: 1px solid color-mix(in oklab, var(--a) 50%, transparent); background: linear-gradient(135deg, color-mix(in oklab, var(--a) 30%, transparent), color-mix(in oklab, var(--b) 12%, transparent)); backdrop-filter: blur(10px); box-shadow: inset 0 1px 0 rgba(255,255,255,.25), 0 12px 30px -12px var(--a); transform: perspective(600px) rotateX(0deg); transition: transform .5s cubic-bezier(.16,1,.3,1), box-shadow .5s; }
.nxb-glass::after { content: ""; position: absolute; top: -50%; bottom: -50%; left: -60%; width: 40%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.45), transparent); transform: skewX(-20deg); transition: left .8s cubic-bezier(.16,1,.3,1); }
.nxb-glass:hover { transform: perspective(600px) rotateX(16deg) translateY(-3px); box-shadow: inset 0 1px 0 rgba(255,255,255,.35), 0 24px 40px -14px var(--a); }
.nxb-glass:hover::after { left: 130%; }
.nxb-glass:active { transform: perspective(600px) rotateX(4deg) scale(.97); }
`,
    html: ({ vars, v }) => `<button type="button" class="nxb nxb-glass" style="${vars}">${pick(LABELS, v + 1)}</button>`,
  },
  {
    key: "stack",
    name: "Layer Stack",
    css: `
.nxb-stack { border: 0; padding: 0; background: none; font-weight: 700; }
.nxb-stack span { position: relative; z-index: 2; display: block; padding: 14px 28px; border-radius: 12px; color: var(--ink); background: linear-gradient(135deg, var(--a), var(--b)); transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.nxb-stack::before, .nxb-stack::after { content: ""; position: absolute; inset: 0; border-radius: 12px; transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.nxb-stack::before { z-index: 1; background: color-mix(in oklab, var(--a) 50%, transparent); border: 1px solid color-mix(in oklab, var(--c) 40%, transparent); }
.nxb-stack::after { z-index: 0; background: color-mix(in oklab, var(--c) 25%, transparent); border: 1px solid color-mix(in oklab, var(--c) 30%, transparent); }
.nxb-stack:hover span { transform: translate(-6px, -6px); }
.nxb-stack:hover::after { transform: translate(6px, 6px); }
.nxb-stack:active span { transform: translate(0, 0); }
.nxb-stack:active::after { transform: translate(0, 0); }
`,
    html: ({ vars, v }) => `<button type="button" class="nxb nxb-stack" style="${vars}"><span>${pick(LABELS, v + 2)}</span></button>`,
  },
  {
    key: "orb",
    name: "Glow Orb",
    css: `
.nxb-orb { border: 0; border-radius: 999px; padding: 14px 30px; color: var(--ink); text-shadow: 0 1px 2px rgba(0,0,0,.25); background: radial-gradient(120% 140% at 30% 0%, color-mix(in oklab, var(--c) 70%, #fff) 0%, var(--a) 40%, color-mix(in oklab, var(--b) 70%, #000) 100%); box-shadow: inset 0 -6px 12px rgba(0,0,0,.35), inset 0 2px 2px rgba(255,255,255,.45), 0 10px 30px -8px var(--a); transition: transform .4s cubic-bezier(.34,1.56,.64,1), box-shadow .4s; }
.nxb-orb:hover { transform: translateY(-3px) scale(1.04); box-shadow: inset 0 -6px 12px rgba(0,0,0,.3), inset 0 2px 2px rgba(255,255,255,.5), 0 18px 44px -8px var(--a); animation: nxb-orb-glow 1.6s ease-in-out infinite; }
.nxb-orb:active { transform: translateY(1px) scale(.97); }
@keyframes nxb-orb-glow { 50% { filter: brightness(1.12) saturate(1.15); } }
`,
    html: ({ vars, v }) => `<button type="button" class="nxb nxb-orb" style="${vars}">${pick(LABELS, v + 3)}</button>`,
  },
  {
    key: "cube",
    name: "Flip Cube",
    css: `
.nxb-cube { width: 168px; height: 48px; border: 0; padding: 0; background: none; font-weight: 700; perspective: 500px; }
.nxb-cube .nxb-cube-in { position: absolute; inset: 0; transform-style: preserve-3d; transform: translateZ(-24px); transition: transform .6s cubic-bezier(.2,.8,.2,1); }
.nxb-cube .nxb-face { position: absolute; inset: 0; display: grid; place-items: center; border-radius: 12px; backface-visibility: hidden; }
.nxb-cube .nxb-f1 { color: var(--ink); background: linear-gradient(135deg, var(--a), var(--b)); box-shadow: inset 0 1px 0 rgba(255,255,255,.3); transform: translateZ(24px); }
.nxb-cube .nxb-f2 { color: #0b0b10; background: linear-gradient(135deg, #fff, var(--c)); transform: rotateX(90deg) translateZ(24px); }
.nxb-cube:hover .nxb-cube-in, .nxb-cube:focus-visible .nxb-cube-in { transform: translateZ(-24px) rotateX(-90deg); }
`,
    html: ({ vars, v }) => `<button type="button" class="nxb nxb-cube" style="${vars}"><span class="nxb-cube-in"><span class="nxb-face nxb-f1">${pick(LABELS, v + 4)}</span><span class="nxb-face nxb-f2">Let’s go →</span></span></button>`,
  },
  {
    key: "chrome",
    name: "Chrome Bevel",
    css: `
.nxb-chrome { border: 0; border-radius: 13px; padding: 2px; background: linear-gradient(135deg, #fff, var(--c) 25%, #3f3f46 50%, var(--a) 75%, #fff); background-size: 300% 300%; box-shadow: 0 12px 26px -12px var(--a); animation: nxb-chrome 5s linear infinite; }
.nxb-chrome span { display: block; padding: 12px 28px; border-radius: 11px; letter-spacing: .02em; color: var(--c); background: linear-gradient(180deg, #1f1f23, #0a0a0c); box-shadow: inset 0 1px 0 rgba(255,255,255,.12), inset 0 -3px 6px rgba(0,0,0,.6); text-shadow: 0 0 12px color-mix(in oklab, var(--a) 70%, transparent); transition: transform .3s; }
.nxb-chrome:hover { animation-duration: 1.6s; }
.nxb-chrome:hover span { transform: translateY(-1px); }
.nxb-chrome:active span { transform: translateY(1px); box-shadow: inset 0 3px 8px rgba(0,0,0,.8); }
@keyframes nxb-chrome { to { background-position: 300% 0; } }
`,
    html: ({ vars, v }) => `<button type="button" class="nxb nxb-chrome" style="${vars}"><span>${pick(LABELS, v + 5)}</span></button>`,
  },
  {
    key: "lift",
    name: "Icon Lift",
    css: `
.nxb-lift { display: inline-flex; align-items: center; gap: 12px; border: 1px solid color-mix(in oklab, var(--a) 40%, transparent); border-radius: 999px; padding: 6px 22px 6px 6px; color: #fafafa; background: rgba(255,255,255,.04); transition: border-color .3s, background .3s; }
.nxb-lift i { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 999px; color: var(--ink); background: linear-gradient(135deg, var(--a), var(--b)); box-shadow: 0 6px 14px -4px var(--a); transition: transform .45s cubic-bezier(.34,1.56,.64,1), box-shadow .45s; }
.nxb-lift i svg { width: 16px; height: 16px; }
.nxb-lift:hover { border-color: var(--a); background: color-mix(in oklab, var(--a) 12%, transparent); }
.nxb-lift:hover i { transform: translateY(-4px) rotate(-45deg) scale(1.08); box-shadow: 0 12px 20px -6px var(--a); }
.nxb-lift:active i { transform: scale(.9); }
`,
    html: ({ vars, v }) => `<button type="button" class="nxb nxb-lift" style="${vars}"><i>${ICON.arrow}</i>${pick(LABELS, v + 6)}</button>`,
  },
  {
    key: "block",
    name: "Offset Block",
    css: `
.nxb-block { border: 2px solid var(--c); border-radius: 10px; padding: 13px 26px; font-weight: 800; text-transform: uppercase; letter-spacing: .06em; font-size: 13px; color: #0a0a0a; background: var(--c); box-shadow: 6px 6px 0 var(--a), 12px 12px 0 color-mix(in oklab, var(--b) 45%, transparent); transition: transform .2s, box-shadow .2s; }
.nxb-block:hover { transform: translate(-2px, -2px); box-shadow: 8px 8px 0 var(--a), 15px 15px 0 color-mix(in oklab, var(--b) 45%, transparent); }
.nxb-block:active { transform: translate(6px, 6px); box-shadow: 0 0 0 var(--a), 0 0 0 transparent; }
`,
    html: ({ vars, v }) => `<button type="button" class="nxb nxb-block" style="${vars}">${pick(LABELS, v + 7)}</button>`,
  },
  {
    key: "aurora",
    name: "Aurora Flow",
    css: `
.nxb-aurora { isolation: isolate; border: 0; border-radius: 14px; padding: 14px 30px; font-weight: 700; color: var(--ink); text-shadow: 0 1px 2px rgba(0,0,0,.3); background: linear-gradient(110deg, var(--a), var(--b), var(--c), var(--a)); background-size: 300% 100%; animation: nxb-aurora 6s ease-in-out infinite; transition: transform .45s cubic-bezier(.16,1,.3,1); }
.nxb-aurora::before { content: ""; position: absolute; inset: 6px 10% -10px; z-index: -1; border-radius: inherit; background: inherit; filter: blur(16px); opacity: .7; }
.nxb-aurora:hover { transform: perspective(500px) rotateX(12deg) translateY(-3px); }
.nxb-aurora:active { transform: perspective(500px) rotateX(0deg) scale(.97); }
@keyframes nxb-aurora { 50% { background-position: 100% 0; } }
`,
    html: ({ vars, v }) => `<button type="button" class="nxb nxb-aurora" style="${vars}">${pick(LABELS, v + 8)}</button>`,
  },
  {
    key: "dome",
    name: "Neu Dome",
    css: `
.nxb-dome { display: inline-flex; align-items: center; gap: 10px; border: 0; border-radius: 18px; padding: 14px 26px; color: var(--c); background: linear-gradient(145deg, #202027, #131318); box-shadow: 8px 8px 18px rgba(0,0,0,.6), -6px -6px 14px rgba(255,255,255,.04), inset 0 1px 0 rgba(255,255,255,.06); transition: box-shadow .3s, transform .3s; }
.nxb-dome b { width: 10px; height: 10px; border-radius: 999px; background: var(--a); box-shadow: 0 0 0 3px color-mix(in oklab, var(--a) 25%, transparent), 0 0 14px var(--a); animation: nxb-dome 2s ease-in-out infinite; }
.nxb-dome:hover { transform: translateY(-2px); }
.nxb-dome:active { transform: translateY(1px); box-shadow: inset 6px 6px 12px rgba(0,0,0,.6), inset -4px -4px 10px rgba(255,255,255,.04); }
@keyframes nxb-dome { 50% { transform: scale(.7); opacity: .6; } }
`,
    html: ({ vars, v }) => `<button type="button" class="nxb nxb-dome" style="${vars}"><b></b>${pick(LABELS, v + 9)}</button>`,
  },
];

export const BUTTONS_STUDIO = buildStudio({ prefix: "nxb", base, styles });
