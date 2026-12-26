import { buildStudio, ICON, pick, type StudioStyle } from "./core";

const TIPS = ["Copied to clipboard", "Saved just now", "Invite teammates", "Upgrade to Pro", "Synced 2 min ago", "Share this link", "Drag to reorder", "New feature ✨", "Double-click to edit", "Pinned to sidebar"];
const TRIGGERS = ["Hover me", "Copy link", "Share", "Details", "Publish"];

const base = `
.nxp { position: relative; display: inline-flex; font-size: 13px; }
.nxp-btn { border: 1px solid #27272a; border-radius: 10px; padding: 9px 16px; font-family: inherit; font-size: 13px; font-weight: 600; color: #e4e4e7; background: linear-gradient(180deg, #1a1a1f, #111114); box-shadow: 0 4px 10px -4px #000; cursor: pointer; transition: border-color .3s, color .3s; }
.nxp:hover .nxp-btn, .nxp:focus-within .nxp-btn { border-color: color-mix(in oklab, var(--a) 60%, transparent); color: #fff; }
.nxp-tip { position: absolute; z-index: 10; pointer-events: none; white-space: nowrap; opacity: 0; font-size: 12px; font-weight: 600; }
.nxp:hover .nxp-tip, .nxp:focus-within .nxp-tip, .group:hover .nxp-tip { opacity: 1; }
`;

const tip = (cls: string, tipHtml: string, trigger: string) => (vars: string) =>
  `<div class="nxp ${cls}" style="${vars}">${trigger}${tipHtml}</div>`;
const btn = (label: string) => `<button type="button" class="nxp-btn">${label}</button>`;

const styles: StudioStyle[] = [
  {
    key: "flip",
    name: "Flip Down",
    css: `
.nxp-flip { perspective: 500px; }
.nxp-flip .nxp-tip { bottom: calc(100% + 12px); left: 50%; padding: 8px 12px; border-radius: 10px; color: var(--ink); background: linear-gradient(135deg, var(--a), var(--b)); box-shadow: 0 12px 24px -10px var(--a); transform: translateX(-50%) rotateX(-90deg); transform-origin: bottom center; transition: transform .5s cubic-bezier(.34,1.56,.64,1), opacity .3s; }
.nxp-flip .nxp-tip::after { content: ""; position: absolute; left: 50%; top: 100%; margin-left: -6px; border: 6px solid transparent; border-top-color: color-mix(in oklab, var(--a), var(--b)); }
.nxp-flip:hover .nxp-tip, .nxp-flip:focus-within .nxp-tip, .group:hover .nxp-flip .nxp-tip { transform: translateX(-50%) rotateX(0deg); }
`,
    html: ({ vars, v }) => tip("nxp-flip", `<span class="nxp-tip tooltip" role="tooltip">${pick(TIPS, v)}</span>`, btn(pick(TRIGGERS, v)))(vars),
  },
  {
    key: "glass",
    name: "Glass Pop",
    css: `
.nxp-glass .nxp-tip { bottom: calc(100% + 12px); left: 50%; padding: 8px 12px; border-radius: 12px; color: #fafafa; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.08); backdrop-filter: blur(12px); box-shadow: 0 14px 30px -12px #000, inset 0 1px 0 rgba(255,255,255,.12); transform: translate(-50%, 8px) scale(.6); transition: transform .45s cubic-bezier(.34,1.56,.64,1), opacity .25s; }
.nxp-glass .nxp-tip::before { content: ""; display: inline-block; width: 6px; height: 6px; margin-right: 8px; border-radius: 999px; vertical-align: middle; background: var(--a); box-shadow: 0 0 8px var(--a); }
.nxp-glass:hover .nxp-tip, .nxp-glass:focus-within .nxp-tip, .group:hover .nxp-glass .nxp-tip { transform: translate(-50%, 0) scale(1); }
`,
    html: ({ vars, v }) => tip("nxp-glass", `<span class="nxp-tip tooltip" role="tooltip">${pick(TIPS, v + 1)}</span>`, btn(pick(TRIGGERS, v + 1)))(vars),
  },
  {
    key: "pill",
    name: "Floating Pill",
    css: `
.nxp-pill .nxp-tip { bottom: calc(100% + 12px); left: 50%; padding: 7px 14px; border-radius: 999px; color: #0a0a0a; background: linear-gradient(135deg, #fff, var(--c)); box-shadow: 0 10px 20px -8px var(--a), 0 0 0 1px color-mix(in oklab, var(--a) 40%, transparent); transform: translate(-50%, 6px); transition: transform .4s cubic-bezier(.16,1,.3,1), opacity .3s; }
.nxp-pill:hover .nxp-tip, .nxp-pill:focus-within .nxp-tip, .group:hover .nxp-pill .nxp-tip { transform: translate(-50%, 0); animation: nxp-float 2.2s ease-in-out .4s infinite; }
@keyframes nxp-float { 50% { transform: translate(-50%, -4px); } }
`,
    html: ({ vars, v }) => tip("nxp-pill", `<span class="nxp-tip tooltip" role="tooltip">${pick(TIPS, v + 2)}</span>`, btn(pick(TRIGGERS, v + 2)))(vars),
  },
  {
    key: "side",
    name: "Side Slide",
    css: `
.nxp-side .nxp-btn { display: grid; place-items: center; width: 42px; height: 42px; padding: 0; }
.nxp-side .nxp-btn svg { width: 18px; height: 18px; }
.nxp-side .nxp-tip { left: calc(100% + 12px); top: 50%; width: 140px; white-space: normal; padding: 9px 12px; border-radius: 4px 10px 10px 4px; color: #e4e4e7; font-weight: 500; line-height: 1.35; background: #0b0b0e; border: 1px solid #27272a; border-left: 3px solid var(--a); box-shadow: 0 12px 24px -12px var(--a); transform: translate(-10px, -50%); transition: transform .4s cubic-bezier(.16,1,.3,1), opacity .3s; }
.nxp-side:hover .nxp-tip, .nxp-side:focus-within .nxp-tip, .group:hover .nxp-side .nxp-tip { transform: translate(0, -50%); }
`,
    html: ({ vars, v }) => `<div class="nxp nxp-side" style="${vars}; margin-right: 150px"><button type="button" class="nxp-btn" aria-label="Notifications">${ICON.bell}</button><span class="nxp-tip tooltip" role="tooltip">${pick(["3 new mentions in #design", "Build finished in 42s", "Your trial ends in 5 days", "2 teammates joined"], v)}</span></div>`,
  },
  {
    key: "rich",
    name: "Rich Card",
    css: `
.nxp-rich { perspective: 600px; }
.nxp-rich .nxp-tip { bottom: calc(100% + 12px); left: 50%; width: 210px; white-space: normal; padding: 12px; border-radius: 14px; color: #a1a1aa; font-weight: 400; line-height: 1.45; background: linear-gradient(160deg, #18181c, #0c0c0f); border: 1px solid #27272a; box-shadow: 0 20px 40px -16px #000, 0 0 0 1px color-mix(in oklab, var(--a) 20%, transparent); transform: translateX(-50%) translateY(10px) rotateX(14deg) scale(.96); transform-origin: bottom center; transition: transform .5s cubic-bezier(.16,1,.3,1), opacity .3s; }
.nxp-rich .nxp-tip b { display: block; margin-bottom: 4px; color: #fafafa; font-size: 13px; }
.nxp-rich .nxp-tip kbd { display: inline-block; margin-top: 8px; padding: 2px 6px; border-radius: 5px; font: 600 10px ui-monospace, monospace; color: var(--c); background: color-mix(in oklab, var(--a) 18%, #000); }
.nxp-rich:hover .nxp-tip, .nxp-rich:focus-within .nxp-tip, .group:hover .nxp-rich .nxp-tip { transform: translateX(-50%) translateY(0) rotateX(0deg) scale(1); }
`,
    html: ({ vars, v }) => {
      const [t, d] = pick([["Smart compose", "Drafts replies from your thread history."], ["Auto layout", "Arranges cards into a balanced grid."], ["Version history", "Restore any change from the last 30 days."]], v);
      return `<div class="nxp nxp-rich" style="${vars}">${btn("What’s this?")}<span class="nxp-tip popover" role="tooltip"><b>${t}</b>${d}<br/><kbd>⌘ + J</kbd></span></div>`;
    },
  },
  {
    key: "neon",
    name: "Neon Type",
    css: `
.nxp-neon .nxp-tip { top: calc(100% + 12px); left: 50%; padding: 8px 12px; border-radius: 6px; font-family: ui-monospace, monospace; color: var(--c); text-shadow: 0 0 8px var(--a); background: #050507; border: 1px solid var(--a); box-shadow: 0 0 16px -2px var(--a), inset 0 0 10px color-mix(in oklab, var(--a) 25%, transparent); transform: translateX(-50%); clip-path: inset(0 100% 0 0); transition: clip-path .6s steps(18), opacity .1s; }
.nxp-neon:hover .nxp-tip, .nxp-neon:focus-within .nxp-tip, .group:hover .nxp-neon .nxp-tip { clip-path: inset(0 0 0 0); }
`,
    html: ({ vars, v }) => tip("nxp-neon", `<span class="nxp-tip tooltip" role="tooltip">&gt; ${pick(["access_granted", "build: passing", "sync complete", "deploying…", "cache warmed"], v)}</span>`, btn(pick(["Run", "Status", "Execute", "Ping"], v)))(vars),
  },
  {
    key: "profile",
    name: "Profile Hover",
    css: `
.nxp-profile { perspective: 600px; }
.nxp-profile .nxp-at { font-weight: 700; color: var(--c); text-decoration: underline; text-decoration-color: color-mix(in oklab, var(--a) 50%, transparent); text-underline-offset: 4px; cursor: pointer; }
.nxp-profile .nxp-tip { bottom: calc(100% + 12px); left: 50%; display: flex; gap: 10px; align-items: center; padding: 12px; border-radius: 14px; background: #111114; border: 1px solid #27272a; box-shadow: 0 20px 40px -16px #000; transform: translateX(-50%) translateY(12px) rotateX(-18deg); transform-origin: bottom center; transition: transform .5s cubic-bezier(.34,1.4,.64,1), opacity .3s; }
.nxp-profile .nxp-ava { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 999px; font-weight: 800; color: var(--ink); background: linear-gradient(135deg, var(--a), var(--b)); box-shadow: 0 0 0 2px #111114, 0 0 0 4px color-mix(in oklab, var(--a) 60%, transparent); }
.nxp-profile .nxp-tip b { display: block; color: #fafafa; font-size: 13px; }
.nxp-profile .nxp-tip small { color: #71717a; font-weight: 500; }
.nxp-profile:hover .nxp-tip, .nxp-profile:focus-within .nxp-tip, .group:hover .nxp-profile .nxp-tip { transform: translateX(-50%) translateY(0) rotateX(0deg); }
`,
    html: ({ vars, v }) => {
      const [name, handle, role] = pick([["Maya Chen", "maya", "Design lead"], ["Leo Park", "leo", "Staff engineer"], ["Ava Stone", "ava", "Product"], ["Noah Diaz", "noah", "Founder"]], v);
      return `<div class="nxp nxp-profile" style="${vars}"><span class="nxp-at" tabindex="0">@${handle}</span><span class="nxp-tip popover" role="tooltip"><span class="nxp-ava">${name[0]}</span><span><b>${name}</b><small>${role} · 2.4k followers</small></span></span></div>`;
    },
  },
  {
    key: "bounce",
    name: "Bounce Drop",
    css: `
.nxp-bounce .nxp-tip { top: calc(100% + 12px); left: 50%; padding: 8px 12px; border-radius: 10px; color: var(--ink); background: var(--a); box-shadow: 0 10px 20px -8px var(--a); transform: translateX(-50%); }
.nxp-bounce .nxp-tip::before { content: ""; position: absolute; left: 50%; bottom: 100%; margin-left: -6px; border: 6px solid transparent; border-bottom-color: var(--a); }
.nxp-bounce:hover .nxp-tip, .nxp-bounce:focus-within .nxp-tip, .group:hover .nxp-bounce .nxp-tip { animation: nxp-bounce .7s cubic-bezier(.28,.84,.42,1) both; }
@keyframes nxp-bounce { 0% { transform: translate(-50%, -14px) scale(.8); opacity: 0; } 50% { transform: translate(-50%, 4px) scale(1.04); opacity: 1; } 75% { transform: translate(-50%, -2px); } 100% { transform: translate(-50%, 0); } }
`,
    html: ({ vars, v }) => tip("nxp-bounce", `<span class="nxp-tip tooltip" role="tooltip">${pick(TIPS, v + 3)}</span>`, btn(pick(TRIGGERS, v + 3)))(vars),
  },
  {
    key: "help",
    name: "Help Ring",
    css: `
.nxp-help .nxp-q { position: relative; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 999px; border: 0; font-family: inherit; font-weight: 800; color: var(--c); background: #111114; cursor: pointer; }
.nxp-help .nxp-q::before { content: ""; position: absolute; inset: -3px; border-radius: inherit; border: 2px dashed color-mix(in oklab, var(--a) 70%, transparent); animation: nxp-spin 8s linear infinite; }
.nxp-help:hover .nxp-q::before { animation-duration: 1.6s; border-style: solid; border-color: var(--a) transparent var(--b) transparent; }
.nxp-help .nxp-tip { bottom: calc(100% + 14px); left: 50%; padding: 9px 12px; border-radius: 10px; color: #e4e4e7; background: #0f0f12; border: 1px solid #27272a; border-top: 2px solid var(--a); box-shadow: 0 16px 30px -14px var(--a); transform: translate(-50%, 6px); transition: transform .35s cubic-bezier(.16,1,.3,1), opacity .3s; }
.nxp-help:hover .nxp-tip, .nxp-help:focus-within .nxp-tip, .group:hover .nxp-help .nxp-tip { transform: translate(-50%, 0); }
@keyframes nxp-spin { to { transform: rotate(360deg); } }
`,
    html: ({ vars, v }) => `<div class="nxp nxp-help" style="${vars}"><button type="button" class="nxp-q" aria-label="Help">?</button><span class="nxp-tip tooltip" role="tooltip">${pick(["Usage resets on the 1st", "Seats are billed monthly", "Only admins can edit", "Visible to your team"], v)}</span></div>`,
  },
  {
    key: "keys",
    name: "Shortcut Keys",
    css: `
.nxp-keys .nxp-tip { bottom: calc(100% + 12px); left: 50%; display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: 12px; color: #d4d4d8; background: #111114; border: 1px solid #27272a; box-shadow: 0 14px 30px -14px #000; transform: translate(-50%, 6px); transition: transform .35s cubic-bezier(.16,1,.3,1), opacity .25s; }
.nxp-keys kbd { display: grid; place-items: center; min-width: 22px; height: 22px; padding: 0 5px; border-radius: 6px; font: 700 11px ui-monospace, monospace; color: var(--ink); background: linear-gradient(180deg, color-mix(in oklab, var(--a) 85%, #fff), var(--a)); box-shadow: 0 3px 0 color-mix(in oklab, var(--a) 45%, #000); }
.nxp-keys:hover .nxp-tip, .nxp-keys:focus-within .nxp-tip, .group:hover .nxp-keys .nxp-tip { transform: translate(-50%, 0); }
.nxp-keys:hover kbd, .group:hover .nxp-keys kbd { animation: nxp-press 1.6s ease-in-out infinite; }
.nxp-keys kbd + kbd { animation-delay: .2s !important; }
@keyframes nxp-press { 0%, 60%, 100% { transform: translateY(0); box-shadow: 0 3px 0 color-mix(in oklab, var(--a) 45%, #000); } 70% { transform: translateY(2px); box-shadow: 0 1px 0 color-mix(in oklab, var(--a) 45%, #000); } }
`,
    html: ({ vars, v }) => {
      const [label, k1, k2] = pick([["Search", "⌘", "K"], ["Command menu", "⌘", "P"], ["New file", "⌥", "N"], ["Toggle sidebar", "⌘", "B"]], v);
      return `<div class="nxp nxp-keys" style="${vars}">${btn(label)}<span class="nxp-tip popover" role="tooltip">${label}<kbd>${k1}</kbd><kbd>${k2}</kbd></span></div>`;
    },
  },
];

export const TOOLTIPS_STUDIO = buildStudio({ prefix: "nxp", base, styles });
