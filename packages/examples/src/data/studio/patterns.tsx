import { buildStudio, type StudioStyle } from "./core";

const base = `
.nxg { position: relative; box-sizing: border-box; width: 256px; height: 176px; border-radius: 18px; overflow: hidden; isolation: isolate; background: #050507; border: 1px solid #1f1f23; box-shadow: 0 24px 40px -24px #000; transform: perspective(900px) rotateX(0deg); transition: transform .7s cubic-bezier(.16,1,.3,1); }
.nxg i, .nxg b { position: absolute; display: block; }
.nxg:hover, .group:hover .nxg { transform: perspective(900px) rotateX(9deg) translateY(-4px); }
`;

const n = (count: number) => Array.from({ length: count }, () => "<i></i>").join("");
const frame = (cls: string, inner = "") => ({ vars }: { vars: string }) => `<div class="nxg ${cls}" role="img" aria-label="Animated pattern" style="${vars}">${inner}</div>`;

/* Deterministic star field (same layout for every hue) */
function stars(count: number, seed: number, size: number) {
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const pts: string[] = [];
  for (let k = 0; k < count; k++) {
    const x = Math.round(rnd() * 256);
    const y = Math.round(rnd() * 176);
    pts.push(`${x}px ${y}px 0 ${size}px var(--c)`, `${x}px ${y + 176}px 0 ${size}px var(--c)`);
  }
  return pts.join(", ");
}

/* Sine wave path spanning 512px with a 128px period */
function wave(y: number, amp: number) {
  let d = `M0 ${y} Q32 ${y - amp} 64 ${y}`;
  for (let x = 128; x <= 512; x += 64) d += ` T${x} ${y}`;
  return d;
}

const styles: StudioStyle[] = [
  {
    key: "synth",
    name: "Synthwave Floor",
    css: `
.nxg-synth { background: linear-gradient(180deg, #05010d 0%, color-mix(in oklab, var(--b) 28%, #05010d) 50%, #05010d 50.5%); }
.nxg-synth b { left: 50%; top: 18px; width: 92px; height: 92px; margin-left: -46px; border-radius: 999px; background: linear-gradient(180deg, var(--c), var(--a)); -webkit-mask: linear-gradient(180deg, #000 55%, transparent 55% 60%, #000 60% 68%, transparent 68% 72%, #000 72% 78%, transparent 78% 83%, #000 83%); mask: linear-gradient(180deg, #000 55%, transparent 55% 60%, #000 60% 68%, transparent 68% 72%, #000 72% 78%, transparent 78% 83%, #000 83%); filter: drop-shadow(0 0 18px var(--a)); }
.nxg-synth i { left: -60%; right: -60%; top: 50%; height: 130%; background-image: linear-gradient(var(--a) 1.5px, transparent 1.5px), linear-gradient(90deg, var(--a) 1.5px, transparent 1.5px); background-size: 28px 28px; transform: perspective(140px) rotateX(64deg); transform-origin: top; -webkit-mask: linear-gradient(180deg, transparent, #000 30%); mask: linear-gradient(180deg, transparent, #000 30%); animation: nxg-grid 1.1s linear infinite; }
@keyframes nxg-grid { to { background-position: 0 28px; } }
`,
    html: frame("nxg-synth", "<b></b><i></i>"),
  },
  {
    key: "matrix",
    name: "Spotlight Matrix",
    css: `
.nxg-matrix { background-image: radial-gradient(circle, color-mix(in oklab, var(--a) 35%, transparent) 1.2px, transparent 1.6px); background-size: 16px 16px; }
.nxg-matrix i { inset: 0; background-image: radial-gradient(circle, var(--c) 1.7px, transparent 2.1px); background-size: 16px 16px; -webkit-mask-image: radial-gradient(circle, #000, transparent 70%); mask-image: radial-gradient(circle, #000, transparent 70%); -webkit-mask-size: 170px 170px; mask-size: 170px 170px; -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat; animation: nxg-spot 5s ease-in-out infinite alternate; }
@keyframes nxg-spot { 0% { -webkit-mask-position: -50px -50px; mask-position: -50px -50px; } 100% { -webkit-mask-position: 140px 60px; mask-position: 140px 60px; } }
`,
    html: frame("nxg-matrix", "<i></i>"),
  },
  {
    key: "aurora",
    name: "Aurora Blobs",
    css: `
.nxg-aurora i { width: 170px; height: 170px; border-radius: 999px; filter: blur(34px); opacity: .8; mix-blend-mode: screen; animation: nxg-blob 8s ease-in-out infinite alternate; }
.nxg-aurora i:nth-child(1) { left: -30px; top: -50px; background: var(--a); }
.nxg-aurora i:nth-child(2) { right: -50px; top: 0; background: var(--b); animation-duration: 10s; animation-delay: -3s; }
.nxg-aurora i:nth-child(3) { left: 50px; bottom: -90px; background: var(--c); animation-delay: -5s; }
.nxg-aurora b { inset: 0; background-image: radial-gradient(rgba(255,255,255,.08) 1px, transparent 1px); background-size: 4px 4px; mix-blend-mode: overlay; }
@keyframes nxg-blob { 0% { transform: translate(0, 0) scale(1); } 50% { transform: translate(40px, 20px) scale(1.2); } 100% { transform: translate(-20px, 30px) scale(.9); } }
`,
    html: frame("nxg-aurora", `${n(3)}<b></b>`),
  },
  {
    key: "stripes",
    name: "Tilted Stripes",
    css: `
.nxg-stripes i { inset: -60%; background: repeating-linear-gradient(45deg, var(--a) 0 14px, color-mix(in oklab, var(--a) 18%, #050507) 14px 28px); transform: perspective(300px) rotateX(38deg); animation: nxg-stripe 1.6s linear infinite; }
.nxg-stripes b { inset: 0; background: radial-gradient(circle at 50% 50%, transparent 25%, #050507 85%); }
@keyframes nxg-stripe { to { background-position: 39.6px 0; } }
`,
    html: frame("nxg-stripes", "<i></i><b></b>"),
  },
  {
    key: "iso",
    name: "Isometric Blocks",
    css: `
.nxg-iso i { inset: -70px; --x: color-mix(in oklab, var(--a) 70%, #000); --y: color-mix(in oklab, var(--b) 40%, #050507); background-color: color-mix(in oklab, var(--c) 55%, var(--a)); background-image: linear-gradient(30deg, var(--x) 12%, transparent 12.5%, transparent 87%, var(--x) 87.5%, var(--x)), linear-gradient(150deg, var(--x) 12%, transparent 12.5%, transparent 87%, var(--x) 87.5%, var(--x)), linear-gradient(30deg, var(--x) 12%, transparent 12.5%, transparent 87%, var(--x) 87.5%, var(--x)), linear-gradient(150deg, var(--x) 12%, transparent 12.5%, transparent 87%, var(--x) 87.5%, var(--x)), linear-gradient(60deg, var(--y) 25%, transparent 25.5%, transparent 75%, var(--y) 75%, var(--y)), linear-gradient(60deg, var(--y) 25%, transparent 25.5%, transparent 75%, var(--y) 75%, var(--y)); background-size: 40px 70px; background-position: 0 0, 0 0, 20px 35px, 20px 35px, 0 0, 20px 35px; animation: nxg-iso 6s linear infinite; }
.nxg-iso b { inset: 0; background: linear-gradient(115deg, transparent 35%, rgba(255,255,255,.18) 50%, transparent 65%); background-size: 250% 100%; animation: nxg-sheen 4s ease-in-out infinite; }
@keyframes nxg-iso { to { background-position: 40px 70px, 40px 70px, 60px 105px, 60px 105px, 40px 70px, 60px 105px; } }
@keyframes nxg-sheen { 0% { background-position: 120% 0; } 100% { background-position: -120% 0; } }
`,
    html: frame("nxg-iso", "<i></i><b></b>"),
  },
  {
    key: "ripple",
    name: "Ripple Floor",
    css: `
.nxg-ripple { background: radial-gradient(80% 60% at 50% 60%, color-mix(in oklab, var(--a) 18%, #050507), #050507); }
.nxg-ripple .nxg-floor { position: absolute; inset: 0; transform: perspective(380px) rotateX(60deg); }
.nxg-ripple .nxg-floor i { left: 50%; top: 50%; width: 60px; height: 60px; margin: -30px; border-radius: 999px; border: 2px solid var(--a); box-shadow: 0 0 14px var(--a), inset 0 0 14px var(--a); opacity: 0; animation: nxg-ripple 4s linear infinite; }
.nxg-ripple .nxg-floor i:nth-child(2) { animation-delay: -1s; }
.nxg-ripple .nxg-floor i:nth-child(3) { animation-delay: -2s; }
.nxg-ripple .nxg-floor i:nth-child(4) { animation-delay: -3s; }
.nxg-ripple b { left: 50%; top: 42%; width: 16px; height: 16px; margin: -8px; border-radius: 999px; background: var(--c); box-shadow: 0 0 24px 6px var(--a); animation: nxg-bob 2s ease-in-out infinite; }
@keyframes nxg-ripple { 0% { transform: scale(.2); opacity: 1; } 100% { transform: scale(4.5); opacity: 0; } }
@keyframes nxg-bob { 50% { transform: translateY(-8px); } }
`,
    html: frame("nxg-ripple", `<div class="nxg-floor">${n(4)}</div><b></b>`),
  },
  {
    key: "checker",
    name: "Checker Runway",
    css: `
.nxg-checker { background: linear-gradient(180deg, color-mix(in oklab, var(--b) 25%, #050507), #050507 45%); }
.nxg-checker i { left: -70%; right: -70%; top: 30%; bottom: -80%; background: conic-gradient(color-mix(in oklab, var(--a) 60%, #0a0a0d) 25%, #0a0a0d 0 50%, color-mix(in oklab, var(--a) 60%, #0a0a0d) 0 75%, #0a0a0d 0) 0 0 / 36px 36px; transform: perspective(200px) rotateX(55deg); transform-origin: top; -webkit-mask: linear-gradient(180deg, transparent, #000 40%); mask: linear-gradient(180deg, transparent, #000 40%); animation: nxg-checker 1.6s linear infinite; }
@keyframes nxg-checker { to { background-position: 0 72px; } }
`,
    html: frame("nxg-checker", "<i></i>"),
  },
  {
    key: "waves",
    name: "Signal Waves",
    css: `
.nxg-waves svg { position: absolute; left: 0; top: 0; width: 512px; height: 176px; }
.nxg-waves path { fill: none; stroke-width: 2; stroke-linecap: round; }
.nxg-waves g { animation: nxg-wave 4s linear infinite; }
.nxg-waves g:nth-child(2) { animation-duration: 6s; }
.nxg-waves g:nth-child(3) { animation-duration: 3s; }
.nxg-waves b { inset: 0; background: linear-gradient(90deg, #050507, transparent 20%, transparent 80%, #050507); }
@keyframes nxg-wave { to { transform: translateX(-128px); } }
`,
    html: frame(
      "nxg-waves",
      `<svg viewBox="0 0 512 176" aria-hidden="true"><g><path d="${wave(70, 22)}" style="stroke:var(--a);filter:drop-shadow(0 0 6px var(--a))"/><path d="${wave(110, 22)}" style="stroke:var(--a);opacity:.35"/></g><g><path d="${wave(88, 30)}" style="stroke:var(--b);opacity:.8"/><path d="${wave(130, 14)}" style="stroke:var(--b);opacity:.4"/></g><g><path d="${wave(52, 12)}" style="stroke:var(--c);opacity:.6"/><path d="${wave(150, 10)}" style="stroke:var(--c);opacity:.3"/></g></svg><b></b>`,
    ),
  },
  {
    key: "stars",
    name: "Warp Starfield",
    css: `
.nxg-stars { background: radial-gradient(70% 60% at 50% 50%, color-mix(in oklab, var(--a) 22%, #050507), #020203); }
.nxg-stars i { left: 0; top: 0; width: 1px; height: 1px; border-radius: 999px; animation: nxg-warp linear infinite; }
.nxg-stars i:nth-child(1) { box-shadow: ${stars(40, 7, 0)}; opacity: .5; animation-duration: 14s; }
.nxg-stars i:nth-child(2) { box-shadow: ${stars(22, 19, 1)}; opacity: .75; animation-duration: 8s; }
.nxg-stars i:nth-child(3) { box-shadow: ${stars(10, 41, 2)}; animation-duration: 4.5s; filter: drop-shadow(0 0 3px var(--a)); }
@keyframes nxg-warp { from { transform: translateY(0); } to { transform: translateY(-176px); } }
`,
    html: frame("nxg-stars", n(3)),
  },
  {
    key: "mesh",
    name: "Conic Mesh",
    css: `
.nxg-mesh i { inset: -50%; background: conic-gradient(from 0deg, var(--a), var(--b), var(--c), var(--a)); filter: blur(38px); opacity: .85; animation: nxg-rot 10s linear infinite; }
.nxg-mesh b { inset: 0; background-image: linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px); background-size: 22px 22px; -webkit-mask: radial-gradient(circle at 50% 50%, #000, transparent 75%); mask: radial-gradient(circle at 50% 50%, #000, transparent 75%); }
@keyframes nxg-rot { to { transform: rotate(360deg); } }
`,
    html: frame("nxg-mesh", "<i></i><b></b>"),
  },
];

export const PATTERNS_STUDIO = buildStudio({ prefix: "nxg", base, styles });
