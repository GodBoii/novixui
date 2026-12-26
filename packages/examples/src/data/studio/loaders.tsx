import { buildStudio, type StudioStyle } from "./core";

const base = `
.nxl { position: relative; display: grid; place-items: center; }
.nxl i, .nxl b, .nxl span { display: block; }
`;

const n = (count: number, tag = "i") => Array.from({ length: count }, () => `<${tag}></${tag}>`).join("");
const wrap = (cls: string, inner: string) => ({ vars }: { vars: string }) =>
  `<div class="nxl ${cls}" role="status" aria-label="Loading" style="${vars}">${inner}</div>`;

const styles: StudioStyle[] = [
  {
    key: "cube",
    name: "Spinning Cube",
    css: `
.nxl-cube { width: 46px; height: 46px; perspective: 320px; }
.nxl-cube .nxl-in { position: relative; width: 100%; height: 100%; transform-style: preserve-3d; animation: nxl-cube 3.2s cubic-bezier(.6,.1,.3,.9) infinite; }
.nxl-cube .nxl-in i { position: absolute; inset: 0; border: 2px solid var(--a); background: color-mix(in oklab, var(--a) 16%, transparent); box-shadow: inset 0 0 14px color-mix(in oklab, var(--b) 55%, transparent); }
.nxl-cube .nxl-in i:nth-child(1) { transform: translateZ(23px); }
.nxl-cube .nxl-in i:nth-child(2) { transform: rotateY(180deg) translateZ(23px); }
.nxl-cube .nxl-in i:nth-child(3) { transform: rotateY(90deg) translateZ(23px); }
.nxl-cube .nxl-in i:nth-child(4) { transform: rotateY(-90deg) translateZ(23px); }
.nxl-cube .nxl-in i:nth-child(5) { transform: rotateX(90deg) translateZ(23px); }
.nxl-cube .nxl-in i:nth-child(6) { transform: rotateX(-90deg) translateZ(23px); }
@keyframes nxl-cube { 0% { transform: rotateX(-25deg) rotateY(0deg); } 50% { transform: rotateX(-25deg) rotateY(180deg); } 100% { transform: rotateX(-25deg) rotateY(360deg); } }
`,
    html: wrap("nxl-cube", `<div class="nxl-in">${n(6)}</div>`),
  },
  {
    key: "gyro",
    name: "Gyro Rings",
    css: `
.nxl-gyro { width: 66px; height: 66px; }
.nxl-gyro i { position: absolute; inset: 0; border-radius: 999px; border: 3px solid transparent; }
.nxl-gyro i:nth-child(1) { border-top-color: var(--a); border-bottom-color: var(--a); filter: drop-shadow(0 0 4px var(--a)); animation: nxl-g1 2s linear infinite; }
.nxl-gyro i:nth-child(2) { border-left-color: var(--b); border-right-color: var(--b); animation: nxl-g2 2s linear infinite; }
.nxl-gyro i:nth-child(3) { inset: 18px; border-top-color: var(--c); animation: nxl-g3 1.1s linear infinite; }
@keyframes nxl-g1 { from { transform: rotateX(65deg) rotateZ(0deg); } to { transform: rotateX(65deg) rotateZ(360deg); } }
@keyframes nxl-g2 { from { transform: rotateY(65deg) rotateZ(0deg); } to { transform: rotateY(65deg) rotateZ(360deg); } }
@keyframes nxl-g3 { to { transform: rotate(360deg); } }
`,
    html: wrap("nxl-gyro", n(3)),
  },
  {
    key: "eq",
    name: "3D Equalizer",
    css: `
.nxl-eq { display: flex; align-items: flex-end; gap: 5px; height: 50px; transform: perspective(300px) rotateX(26deg); }
.nxl-eq i { width: 8px; height: 100%; border-radius: 3px; background: linear-gradient(0deg, var(--a), var(--c)); box-shadow: 0 0 12px -2px var(--a); transform-origin: bottom; animation: nxl-eq 1s ease-in-out infinite; }
.nxl-eq i:nth-child(2) { animation-delay: -.2s; }
.nxl-eq i:nth-child(3) { animation-delay: -.4s; }
.nxl-eq i:nth-child(4) { animation-delay: -.6s; }
.nxl-eq i:nth-child(5) { animation-delay: -.8s; }
@keyframes nxl-eq { 0%, 100% { transform: scaleY(.25); } 50% { transform: scaleY(1); } }
`,
    html: wrap("nxl-eq", n(5)),
  },
  {
    key: "bounce",
    name: "Bouncing Spheres",
    css: `
.nxl-bounce { display: flex; gap: 10px; }
.nxl-bounce span { position: relative; width: 14px; height: 50px; }
.nxl-bounce span::before { content: ""; position: absolute; left: 0; top: 0; width: 14px; height: 14px; border-radius: 999px; background: radial-gradient(circle at 35% 30%, #fff, var(--a) 45%, color-mix(in oklab, var(--b) 60%, #000)); animation: nxl-bounce .9s cubic-bezier(.5,0,.5,1) infinite alternate; }
.nxl-bounce span::after { content: ""; position: absolute; left: 1px; bottom: 0; width: 12px; height: 4px; border-radius: 999px; background: rgba(0,0,0,.7); filter: blur(1px); animation: nxl-shadow .9s cubic-bezier(.5,0,.5,1) infinite alternate; }
.nxl-bounce span:nth-child(2)::before, .nxl-bounce span:nth-child(2)::after { animation-delay: -.3s; }
.nxl-bounce span:nth-child(3)::before, .nxl-bounce span:nth-child(3)::after { animation-delay: -.6s; }
@keyframes nxl-bounce { to { transform: translateY(32px); } }
@keyframes nxl-shadow { from { transform: scale(.5); opacity: .3; } to { transform: scale(1.1); opacity: .9; } }
`,
    html: wrap("nxl-bounce", n(3, "span")),
  },
  {
    key: "halo",
    name: "Halo Ring",
    css: `
.nxl-halo { width: 60px; height: 60px; }
.nxl-halo i { position: absolute; inset: 0; border-radius: 999px; background: conic-gradient(from 0deg, transparent 0 15%, var(--a), var(--b), var(--c)); -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 6px), #000 calc(100% - 5px)); mask: radial-gradient(farthest-side, transparent calc(100% - 6px), #000 calc(100% - 5px)); filter: drop-shadow(0 0 8px color-mix(in oklab, var(--a) 70%, transparent)); animation: nxl-halo 1.1s linear infinite; }
.nxl-halo b { width: 10px; height: 10px; border-radius: 999px; background: var(--c); box-shadow: 0 0 14px var(--a); animation: nxl-dot 1.1s ease-in-out infinite; }
@keyframes nxl-halo { from { transform: rotateX(55deg) rotate(0deg); } to { transform: rotateX(55deg) rotate(360deg); } }
@keyframes nxl-dot { 50% { transform: translateY(-8px) scale(.8); } }
`,
    html: wrap("nxl-halo", `<i></i><b></b>`),
  },
  {
    key: "pulse",
    name: "Pulse Core",
    css: `
.nxl-pulse { width: 66px; height: 66px; }
.nxl-pulse b { position: absolute; inset: 21px; border-radius: 999px; background: radial-gradient(circle at 35% 30%, #fff, var(--a) 50%, var(--b)); box-shadow: 0 0 20px var(--a); animation: nxl-core 1.6s ease-in-out infinite; }
.nxl-pulse i { position: absolute; inset: 0; border-radius: 999px; border: 2px solid var(--a); opacity: 0; animation: nxl-ripple 1.6s ease-out infinite; }
.nxl-pulse i:nth-child(2) { animation-delay: .8s; border-color: var(--c); }
@keyframes nxl-core { 50% { transform: scale(.8); } }
@keyframes nxl-ripple { 0% { transform: scale(.35); opacity: .9; } 100% { transform: scale(1); opacity: 0; } }
`,
    html: wrap("nxl-pulse", `<i></i><i></i><b></b>`),
  },
  {
    key: "flip",
    name: "Flip Tile",
    css: `
.nxl-flip { width: 42px; height: 42px; perspective: 200px; }
.nxl-flip i { width: 100%; height: 100%; border-radius: 9px; background: linear-gradient(135deg, var(--a), var(--b)); box-shadow: 0 10px 22px -8px var(--a), inset 0 1px 0 rgba(255,255,255,.3); animation: nxl-flip 1.4s cubic-bezier(.7,0,.3,1) infinite; }
@keyframes nxl-flip { 0% { transform: rotateX(0deg) rotateY(0deg); } 50% { transform: rotateX(-180deg) rotateY(0deg); } 100% { transform: rotateX(-180deg) rotateY(-180deg); } }
`,
    html: wrap("nxl-flip", `<i></i>`),
  },
  {
    key: "track",
    name: "Shimmer Track",
    css: `
.nxl-track { gap: 10px; }
.nxl-track span { width: 176px; height: 10px; overflow: hidden; border-radius: 999px; background: #1c1c21; box-shadow: inset 0 2px 4px rgba(0,0,0,.6); transform: perspective(300px) rotateX(32deg); }
.nxl-track span i { height: 100%; width: 45%; border-radius: inherit; background: linear-gradient(90deg, var(--a), var(--b), var(--c)); box-shadow: 0 0 12px var(--a); animation: nxl-track 1.4s cubic-bezier(.65,0,.35,1) infinite; }
.nxl-track small { font-size: 10px; font-weight: 600; letter-spacing: .3em; text-transform: uppercase; color: var(--c); opacity: .8; animation: nxl-fade 1.4s ease-in-out infinite; }
@keyframes nxl-track { from { transform: translateX(-110%); } to { transform: translateX(240%); } }
@keyframes nxl-fade { 50% { opacity: .35; } }
`,
    html: wrap("nxl-track", `<span><i></i></span><small>Loading</small>`),
  },
  {
    key: "helix",
    name: "DNA Helix",
    css: `
.nxl-helix { display: flex; gap: 6px; }
.nxl-helix span { position: relative; width: 6px; height: 48px; }
.nxl-helix span::before, .nxl-helix span::after { content: ""; position: absolute; left: 0; width: 6px; height: 6px; border-radius: 999px; }
.nxl-helix span::before { background: var(--a); box-shadow: 0 0 8px var(--a); animation: nxl-hx-a 1.6s ease-in-out infinite; }
.nxl-helix span::after { background: var(--c); animation: nxl-hx-b 1.6s ease-in-out infinite; }
.nxl-helix span:nth-child(2)::before, .nxl-helix span:nth-child(2)::after { animation-delay: -.1s; }
.nxl-helix span:nth-child(3)::before, .nxl-helix span:nth-child(3)::after { animation-delay: -.2s; }
.nxl-helix span:nth-child(4)::before, .nxl-helix span:nth-child(4)::after { animation-delay: -.3s; }
.nxl-helix span:nth-child(5)::before, .nxl-helix span:nth-child(5)::after { animation-delay: -.4s; }
.nxl-helix span:nth-child(6)::before, .nxl-helix span:nth-child(6)::after { animation-delay: -.5s; }
.nxl-helix span:nth-child(7)::before, .nxl-helix span:nth-child(7)::after { animation-delay: -.6s; }
.nxl-helix span:nth-child(8)::before, .nxl-helix span:nth-child(8)::after { animation-delay: -.7s; }
@keyframes nxl-hx-a { 0%, 100% { top: 0; transform: scale(1); opacity: 1; } 50% { top: 42px; transform: scale(.5); opacity: .45; } }
@keyframes nxl-hx-b { 0%, 100% { top: 42px; transform: scale(.5); opacity: .45; } 50% { top: 0; transform: scale(1); opacity: 1; } }
`,
    html: wrap("nxl-helix", n(8, "span")),
  },
  {
    key: "tiles",
    name: "Isometric Tiles",
    css: `
.nxl-tiles { grid-template-columns: repeat(3, 13px); gap: 4px; transform: perspective(300px) rotateX(50deg) rotateZ(-40deg); transform-style: preserve-3d; }
.nxl-tiles i { width: 13px; height: 13px; border-radius: 3px; background: var(--b); opacity: .35; animation: nxl-tile 1.3s ease-in-out infinite; }
.nxl-tiles i:nth-child(2), .nxl-tiles i:nth-child(4) { animation-delay: .1s; }
.nxl-tiles i:nth-child(3), .nxl-tiles i:nth-child(5), .nxl-tiles i:nth-child(7) { animation-delay: .2s; }
.nxl-tiles i:nth-child(6), .nxl-tiles i:nth-child(8) { animation-delay: .3s; }
.nxl-tiles i:nth-child(9) { animation-delay: .4s; }
@keyframes nxl-tile { 0%, 100% { transform: translateZ(0); opacity: .35; background: var(--b); } 50% { transform: translateZ(16px); opacity: 1; background: var(--c); box-shadow: 0 0 14px var(--a); } }
`,
    html: wrap("nxl-tiles", n(9)),
  },
];

export const LOADERS_STUDIO = buildStudio({ prefix: "nxl", base, styles });
