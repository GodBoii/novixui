import { useEffect, type CSSProperties, type ReactNode } from "react";
import type { ButtonItem } from "./buttons";

/* =============================================================
   Buttons · Signature (12 interaction styles × 4 hues)
   Gallery specimens inspired by community favourites: shine
   sweeps, pushable 3D keys, liquid fills, spinning borders,
   glitch, ripple, send/arrow micro-interactions. Each specimen
   respects prefers-reduced-motion.
   ============================================================= */

type Hue = { key: string; a: string; b: string; c: string; ink: string };
const HUES: Hue[] = [
  { key: "Ember", a: "#f97316", b: "#ef4444", c: "#fde047", ink: "#fff7ed" },
  { key: "Glacier", a: "#0ea5e9", b: "#22d3ee", c: "#a5f3fc", ink: "#f0f9ff" },
  { key: "Verdant", a: "#10b981", b: "#84cc16", c: "#bef264", ink: "#ecfdf5" },
  { key: "Orchid", a: "#d946ef", b: "#f43f5e", c: "#fbcfe8", ink: "#fdf4ff" },
];

export const SIGNATURE_CSS = `
@property --nxs-angle { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
@keyframes nxs-spin { to { --nxs-angle: 360deg; } }
@keyframes nxs-sweep { 0% { transform: translateX(-120%) skewX(-20deg); } 60%,100% { transform: translateX(260%) skewX(-20deg); } }
@keyframes nxs-glitch-a { 0%,100% { clip-path: inset(0 0 70% 0); transform: translate(-2px,-1px); } 50% { clip-path: inset(60% 0 0 0); transform: translate(2px,1px); } }
@keyframes nxs-glitch-b { 0%,100% { clip-path: inset(65% 0 0 0); transform: translate(2px,1px); } 50% { clip-path: inset(0 0 55% 0); transform: translate(-2px,-1px); } }
@keyframes nxs-ripple { from { transform: scale(0); opacity: .55; } to { transform: scale(3.2); opacity: 0; } }
@keyframes nxs-fly { 0% { transform: translate(0,0) rotate(0); } 40% { transform: translate(4px,-4px) rotate(12deg); } 100% { transform: translate(140px,-60px) rotate(30deg); opacity: 0; } }
@keyframes nxs-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
.nxs-shine::after { content:""; position:absolute; inset:0; width:40%; background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent); transform:translateX(-120%) skewX(-20deg); }
.nxs-shine:hover::after { animation: nxs-sweep 1.1s ease-out; }
.nxs-push { transition: transform .12s ease; }
.nxs-push > .nxs-face { display:block; transform: translateY(-6px); transition: transform .2s cubic-bezier(.3,.7,.4,1); }
.nxs-push:hover > .nxs-face { transform: translateY(-8px); }
.nxs-push:active > .nxs-face { transform: translateY(-2px); transition-duration: .05s; }
.nxs-fill > .nxs-liquid { position:absolute; left:-10%; right:-10%; bottom:-215%; height:200%; border-radius:42%; transition: bottom .6s cubic-bezier(.2,.8,.2,1), transform 1.2s linear; }
.nxs-fill:hover > .nxs-liquid { bottom:-50%; transform: rotate(120deg); }
.nxs-fill > .nxs-txt { transition: color .4s; }
.nxs-fill:hover > .nxs-txt { color: var(--ink) !important; }
.nxs-ring::before { content:""; position:absolute; inset:-2px; border-radius:inherit; padding:2px; background: conic-gradient(from var(--nxs-angle), var(--a), var(--b), var(--c), var(--a)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; animation: nxs-spin 3s linear infinite; }
.nxs-ring:hover::before { animation-duration: 1.2s; filter: drop-shadow(0 0 6px var(--a)); }
.nxs-glitch > .nxs-g { position:absolute; inset:0; display:grid; place-items:center; opacity:0; }
.nxs-glitch:hover > .nxs-g1 { opacity:1; color: var(--a); animation: nxs-glitch-a .35s steps(2) infinite; }
.nxs-glitch:hover > .nxs-g2 { opacity:1; color: var(--b); animation: nxs-glitch-b .35s steps(2) infinite; }
.nxs-rip > .nxs-dot { position:absolute; left:50%; top:50%; width:40px; height:40px; margin:-20px; border-radius:9999px; background: var(--c); transform: scale(0); pointer-events:none; }
.nxs-rip:active > .nxs-dot { animation: nxs-ripple .6s ease-out; }
.nxs-send .nxs-plane { display:inline-block; transition: transform .3s; }
.nxs-send:hover .nxs-plane { transform: translateX(3px) rotate(12deg); }
.nxs-send:active .nxs-plane, .nxs-send:focus-visible .nxs-plane { animation: nxs-fly .7s ease-in forwards; }
.nxs-arrow .nxs-label { transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.nxs-arrow .nxs-circle { position:absolute; left:4px; top:4px; bottom:4px; width:36px; border-radius:9999px; transition: width .45s cubic-bezier(.2,.8,.2,1); }
.nxs-arrow:hover .nxs-circle { width: calc(100% - 8px); }
.nxs-arrow:hover .nxs-label { transform: translateX(-6px); }
.nxs-slide > .nxs-top, .nxs-slide > .nxs-bot { display:block; transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.nxs-slide > .nxs-bot { position:absolute; inset:0; display:grid; place-items:center; transform: translateY(110%); }
.nxs-slide:hover > .nxs-top { transform: translateY(-160%); }
.nxs-slide:hover > .nxs-bot { transform: translateY(0); }
.nxs-neu { transition: box-shadow .3s, transform .3s; }
.nxs-neu:hover { transform: translateY(-1px); }
.nxs-neu:active { transform: translateY(1px); box-shadow: inset 4px 4px 10px rgba(0,0,0,.45), inset -4px -4px 10px rgba(255,255,255,.06) !important; }
.nxs-cyber { clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px)); transition: filter .25s, letter-spacing .25s; }
.nxs-cyber:hover { filter: brightness(1.15) drop-shadow(0 0 10px var(--a)); letter-spacing: .14em; }
.nxs-bubble > .nxs-b { position:absolute; width:10px; height:10px; border-radius:9999px; background: var(--c); opacity:0; transition: transform .5s cubic-bezier(.2,.8,.2,1), opacity .5s; }
.nxs-bubble:hover > .nxs-b { opacity:.9; }
.nxs-bubble:hover > .nxs-b1 { transform: translate(-46px,-26px) scale(1.2); }
.nxs-bubble:hover > .nxs-b2 { transform: translate(52px,-22px) scale(.8); }
.nxs-bubble:hover > .nxs-b3 { transform: translate(-40px,24px) scale(.7); }
.nxs-bubble:hover > .nxs-b4 { transform: translate(44px,26px) scale(1); }
.nxs-hold > .nxs-bar { position:absolute; inset:0; transform-origin:left; transform: scaleX(0); transition: transform 1.2s linear; }
.nxs-hold:active > .nxs-bar { transform: scaleX(1); }
@media (prefers-reduced-motion: reduce) { [class*="nxs-"], [class*="nxs-"]::before, [class*="nxs-"]::after, [class*="nxs-"] * { animation: none !important; transition: none !important; } }
`;

const STYLE_ID = "nxs-signature-styles";
function SignatureStyles() {
  useEffect(() => {
    if (document.getElementById(STYLE_ID)) return;
    const s = document.createElement("style");
    s.id = STYLE_ID;
    s.textContent = SIGNATURE_CSS;
    document.head.appendChild(s);
  }, []);
  return null;
}

const vars = (h: Hue): CSSProperties => ({ ["--a" as string]: h.a, ["--b" as string]: h.b, ["--c" as string]: h.c });
const base = "relative inline-flex items-center justify-center overflow-hidden text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

type StyleDef = { key: string; name: string; render: (h: Hue) => ReactNode; jsx: (h: Hue) => string };

const STYLES: StyleDef[] = [
  {
    key: "shine", name: "Shine Sweep",
    render: (h) => <button className={`nxs-shine ${base} rounded-xl px-7 py-3`} style={{ color: h.ink, background: `linear-gradient(135deg, ${h.a}, ${h.b})`, boxShadow: `0 10px 26px -10px ${h.a}` }}>Upgrade now</button>,
    jsx: (h) => `<button className="nxs-shine relative overflow-hidden rounded-xl px-7 py-3 font-semibold" style={{ color: "${h.ink}", background: "linear-gradient(135deg, ${h.a}, ${h.b})" }}>Upgrade now</button>`,
  },
  {
    key: "push", name: "Pushable Key",
    render: (h) => <button className={`nxs-push relative rounded-xl border-0 p-0 text-sm font-semibold outline-none`} style={{ background: `color-mix(in oklab, ${h.b} 60%, #000)` }}><span className="nxs-face rounded-xl px-7 py-3" style={{ color: h.ink, background: `linear-gradient(180deg, ${h.a}, ${h.b})` }}>Press me</span></button>,
    jsx: (h) => `<button className="nxs-push rounded-xl p-0" style={{ background: "color-mix(in oklab, ${h.b} 60%, #000)" }}>\n  <span className="nxs-face rounded-xl px-7 py-3" style={{ color: "${h.ink}", background: "linear-gradient(180deg, ${h.a}, ${h.b})" }}>Press me</span>\n</button>`,
  },
  {
    key: "liquid", name: "Liquid Fill",
    render: (h) => <button className={`nxs-fill ${base} rounded-full border-2 px-7 py-3`} style={{ ["--ink" as string]: h.ink, borderColor: h.a, color: h.a, background: "transparent" }}><span className="nxs-liquid" style={{ background: `linear-gradient(180deg, ${h.a}, ${h.b})` }} /><span className="nxs-txt relative" style={{ color: h.a }}>Dive in</span></button>,
    jsx: (h) => `<button className="nxs-fill relative overflow-hidden rounded-full border-2 px-7 py-3" style={{ "--ink": "${h.ink}", borderColor: "${h.a}", color: "${h.a}" }}>\n  <span className="nxs-liquid" style={{ background: "linear-gradient(180deg, ${h.a}, ${h.b})" }} />\n  <span className="nxs-txt relative">Dive in</span>\n</button>`,
  },
  {
    key: "ring", name: "Orbit Border",
    render: (h) => <button className={`nxs-ring relative inline-flex items-center justify-center rounded-xl px-7 py-3 text-sm font-semibold`} style={{ ...vars(h), color: h.c, background: "#0b0b10" }}>Generate</button>,
    jsx: (h) => `<button className="nxs-ring relative rounded-xl px-7 py-3" style={{ "--a": "${h.a}", "--b": "${h.b}", "--c": "${h.c}", color: "${h.c}", background: "#0b0b10" }}>Generate</button>`,
  },
  {
    key: "glitch", name: "Glitch",
    render: (h) => <button className={`nxs-glitch ${base} rounded-md px-7 py-3 font-mono uppercase tracking-widest`} style={{ ...vars(h), color: "#f8fafc", background: "#09090b", border: `1px solid ${h.a}66` }}>Hack<span aria-hidden className="nxs-g nxs-g1">Hack</span><span aria-hidden className="nxs-g nxs-g2">Hack</span></button>,
    jsx: (h) => `<button className="nxs-glitch relative overflow-hidden rounded-md px-7 py-3 font-mono uppercase" style={{ "--a": "${h.a}", "--b": "${h.b}", background: "#09090b", color: "#f8fafc" }}>\n  Hack<span aria-hidden className="nxs-g nxs-g1">Hack</span><span aria-hidden className="nxs-g nxs-g2">Hack</span>\n</button>`,
  },
  {
    key: "ripple", name: "Tap Ripple",
    render: (h) => <button className={`nxs-rip ${base} rounded-2xl px-7 py-3`} style={{ ...vars(h), color: h.ink, background: h.a, boxShadow: `0 8px 20px -10px ${h.a}` }}><span className="nxs-dot" /><span className="relative">Tap & hold</span></button>,
    jsx: (h) => `<button className="nxs-rip relative overflow-hidden rounded-2xl px-7 py-3" style={{ "--c": "${h.c}", background: "${h.a}", color: "${h.ink}" }}>\n  <span className="nxs-dot" /><span className="relative">Tap & hold</span>\n</button>`,
  },
  {
    key: "send", name: "Paper Plane",
    render: (h) => <button className={`nxs-send ${base} gap-2 rounded-full px-6 py-3`} style={{ color: h.ink, background: `linear-gradient(90deg, ${h.a}, ${h.b})` }}><span className="nxs-plane" aria-hidden>➤</span>Send</button>,
    jsx: (h) => `<button className="nxs-send inline-flex gap-2 overflow-hidden rounded-full px-6 py-3" style={{ color: "${h.ink}", background: "linear-gradient(90deg, ${h.a}, ${h.b})" }}>\n  <span className="nxs-plane" aria-hidden>➤</span>Send\n</button>`,
  },
  {
    key: "arrow", name: "Arrow Expand",
    render: (h) => <button className={`nxs-arrow relative inline-flex h-11 items-center rounded-full pl-14 pr-6 text-sm font-semibold`} style={{ color: h.a, background: `${h.a}1a` }}><span className="nxs-circle" style={{ background: h.a }} /><span className="absolute left-[15px] z-10" style={{ color: h.ink }} aria-hidden>→</span><span className="nxs-label relative z-10 mix-blend-normal" style={{ color: "inherit" }}>Learn more</span></button>,
    jsx: (h) => `<button className="nxs-arrow relative inline-flex h-11 items-center rounded-full pl-14 pr-6" style={{ color: "${h.a}", background: "${h.a}1a" }}>\n  <span className="nxs-circle" style={{ background: "${h.a}" }} />\n  <span className="absolute left-[15px] z-10" aria-hidden>→</span>\n  <span className="nxs-label relative z-10">Learn more</span>\n</button>`,
  },
  {
    key: "slide", name: "Text Swap",
    render: (h) => <button className={`nxs-slide ${base} rounded-lg px-7 py-3`} style={{ color: h.ink, background: "#111827", border: `1px solid ${h.a}55` }}><span className="nxs-top">Hover me</span><span className="nxs-bot" style={{ background: `linear-gradient(135deg, ${h.a}, ${h.b})` }}>Let’s go ✦</span></button>,
    jsx: (h) => `<button className="nxs-slide relative overflow-hidden rounded-lg px-7 py-3" style={{ background: "#111827", color: "${h.ink}" }}>\n  <span className="nxs-top">Hover me</span>\n  <span className="nxs-bot" style={{ background: "linear-gradient(135deg, ${h.a}, ${h.b})" }}>Let’s go ✦</span>\n</button>`,
  },
  {
    key: "neu", name: "Soft Neumorph",
    render: (h) => <button className={`nxs-neu inline-flex items-center gap-2 rounded-2xl px-7 py-3 text-sm font-semibold`} style={{ color: h.c, background: "#1c1c22", boxShadow: "6px 6px 14px rgba(0,0,0,.55), -6px -6px 14px rgba(255,255,255,.05)" }}><span className="h-2 w-2 rounded-full" style={{ background: h.a, boxShadow: `0 0 10px ${h.a}`, animation: "nxs-float 2s ease-in-out infinite" }} />Online</button>,
    jsx: (h) => `<button className="nxs-neu inline-flex items-center gap-2 rounded-2xl px-7 py-3" style={{ color: "${h.c}", background: "#1c1c22", boxShadow: "6px 6px 14px rgba(0,0,0,.55), -6px -6px 14px rgba(255,255,255,.05)" }}>\n  <span className="h-2 w-2 rounded-full" style={{ background: "${h.a}" }} />Online\n</button>`,
  },
  {
    key: "cyber", name: "Cyber Cut",
    render: (h) => <button className={`nxs-cyber inline-flex items-center px-8 py-3 text-xs font-bold uppercase tracking-[.08em]`} style={{ ...vars(h), color: "#0a0a0a", background: `linear-gradient(90deg, ${h.c}, ${h.a})` }}>Engage_</button>,
    jsx: (h) => `<button className="nxs-cyber px-8 py-3 text-xs font-bold uppercase" style={{ "--a": "${h.a}", color: "#0a0a0a", background: "linear-gradient(90deg, ${h.c}, ${h.a})" }}>Engage_</button>`,
  },
  {
    key: "bubble", name: "Bubble Pop",
    render: (h) => <button className={`nxs-bubble relative inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold`} style={{ ...vars(h), color: h.ink, background: `linear-gradient(135deg, ${h.b}, ${h.a})` }}><span className="nxs-b nxs-b1" /><span className="nxs-b nxs-b2" /><span className="nxs-b nxs-b3" /><span className="nxs-b nxs-b4" />Celebrate</button>,
    jsx: (h) => `<button className="nxs-bubble relative rounded-full px-7 py-3" style={{ "--c": "${h.c}", color: "${h.ink}", background: "linear-gradient(135deg, ${h.b}, ${h.a})" }}>\n  <span className="nxs-b nxs-b1" /><span className="nxs-b nxs-b2" /><span className="nxs-b nxs-b3" /><span className="nxs-b nxs-b4" />Celebrate\n</button>`,
  },
  {
    key: "hold", name: "Hold to Confirm",
    render: (h) => <button className={`nxs-hold ${base} rounded-xl border px-7 py-3`} style={{ color: h.c, borderColor: `${h.a}88`, background: "#0f0f14" }}><span className="nxs-bar" style={{ background: `linear-gradient(90deg, ${h.a}, ${h.b})` }} /><span className="relative">Hold to delete</span></button>,
    jsx: (h) => `<button className="nxs-hold relative overflow-hidden rounded-xl border px-7 py-3" style={{ color: "${h.c}", borderColor: "${h.a}88", background: "#0f0f14" }}>\n  <span className="nxs-bar" style={{ background: "linear-gradient(90deg, ${h.a}, ${h.b})" }} />\n  <span className="relative">Hold to delete</span>\n</button>`,
  },
];

const cssFor = (key: string) =>
  SIGNATURE_CSS.split("\n").filter((l) => l.includes(`nxs-${key}`) || l.startsWith("@")).join("\n");

export const BUTTONS_SIGNATURE: ButtonItem[] = STYLES.flatMap((s) =>
  HUES.map((h) => ({
    id: `sig-${s.key}-${h.key.toLowerCase()}`,
    name: `${s.name} · ${h.key}`,
    styleKey: `sig-${s.key}`,
    hue: h.key,
    render: () => (
      <>
        <SignatureStyles />
        {s.render(h)}
      </>
    ),
    code: `/* CSS */\n${cssFor(s.key === "liquid" ? "fill" : s.key === "ripple" ? "rip" : s.key)}\n\n/* JSX */\n${s.jsx(h)}`,
  })),
);
