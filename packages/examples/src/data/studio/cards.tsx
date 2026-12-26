import { buildStudio, ICON, pick, type StudioStyle } from "./core";

const base = `
.nxd { position: relative; box-sizing: border-box; width: 256px; height: 176px; border-radius: 18px; overflow: hidden; color: #fafafa; font-size: 12px; line-height: 1.35; transform: perspective(900px) rotateX(0deg) rotateY(0deg); transition: transform .7s cubic-bezier(.16,1,.3,1), box-shadow .7s; }
.nxd *, .nxd *::before, .nxd *::after { box-sizing: border-box; }
.nxd h3, .nxd p { margin: 0; }
.nxd:hover, .group:hover .nxd { transform: perspective(900px) rotateX(8deg) rotateY(-7deg) translateY(-4px); }
`;

const styles: StudioStyle[] = [
  {
    key: "credit",
    name: "Credit Card",
    css: `
.nxd-credit { display: flex; flex-direction: column; padding: 18px; color: var(--ink); background: linear-gradient(135deg, var(--a), var(--b) 60%, color-mix(in oklab, var(--b) 45%, #000)); box-shadow: 0 24px 40px -20px var(--a), inset 0 1px 0 rgba(255,255,255,.3); }
.nxd-credit::before { content: ""; position: absolute; inset: 0; background: linear-gradient(115deg, transparent 30%, rgba(255,255,255,.35) 45%, transparent 60%); transform: translateX(-100%); transition: transform 1s cubic-bezier(.16,1,.3,1); }
.nxd-credit::after { content: ""; position: absolute; right: -50px; top: -50px; width: 170px; height: 170px; border-radius: 999px; background: radial-gradient(circle, rgba(255,255,255,.25), transparent 70%); }
.nxd-credit:hover::before, .group:hover .nxd-credit::before { transform: translateX(100%); }
.nxd-credit .nxd-top { display: flex; align-items: center; justify-content: space-between; }
.nxd-credit .nxd-chip { width: 38px; height: 28px; border-radius: 6px; background: linear-gradient(135deg, #fde68a, #d97706); box-shadow: inset 0 0 0 1px rgba(0,0,0,.2), inset 0 -6px 0 -4px rgba(0,0,0,.2); }
.nxd-credit h3 { font-size: 11px; font-weight: 700; letter-spacing: .22em; text-transform: uppercase; opacity: .9; }
.nxd-credit .nxd-num { margin-top: auto; white-space: nowrap; font: 600 15px ui-monospace, monospace; letter-spacing: .08em; text-shadow: 0 1px 2px rgba(0,0,0,.25); }
.nxd-credit .nxd-row { display: flex; justify-content: space-between; margin-top: 10px; font-size: 10px; letter-spacing: .12em; text-transform: uppercase; opacity: .85; }
`,
    html: ({ vars, v }) => `<div class="nxd nxd-credit" style="${vars}"><div class="nxd-top"><span class="nxd-chip"></span><h3>${pick(["Novix Black", "Aurora Pay", "Orbit Card", "Prism Bank"], v)}</h3></div><div class="nxd-num">•••• •••• •••• ${4000 + v * 137}</div><div class="nxd-row"><span>${pick(["Ada Lovelace", "Alan Kay", "Grace Hopper", "Linus T."], v)}</span><span>0${(v % 9) + 1}/2${8 + (v % 2)}</span></div></div>`,
  },
  {
    key: "spark",
    name: "Revenue Sparkline",
    css: `
.nxd-spark { padding: 16px; background: linear-gradient(160deg, #16161b, #0b0b0e); border: 1px solid #232329; box-shadow: 0 24px 40px -24px #000; }
.nxd-spark .nxd-top { display: flex; align-items: center; justify-content: space-between; color: #a1a1aa; }
.nxd-spark .nxd-badge { padding: 3px 8px; border-radius: 999px; font-size: 11px; font-weight: 700; color: var(--c); background: color-mix(in oklab, var(--a) 18%, transparent); }
.nxd-spark h3 { margin-top: 6px; font-size: 26px; font-weight: 800; letter-spacing: -.02em; }
.nxd-spark svg { position: absolute; left: 0; bottom: 0; width: 100%; height: 76px; }
.nxd-spark .nxd-line { fill: none; stroke: var(--a); stroke-width: 2.5; stroke-linecap: round; stroke-dasharray: 420; filter: drop-shadow(0 4px 6px color-mix(in oklab, var(--a) 60%, transparent)); }
.nxd-spark:hover .nxd-line, .group:hover .nxd-spark .nxd-line { animation: nxd-draw 1.4s cubic-bezier(.16,1,.3,1); }
@keyframes nxd-draw { from { stroke-dashoffset: 420; } to { stroke-dashoffset: 0; } }
`,
    html: ({ vars, v, uid }) => {
      const d = pick(["M0 60 C30 55 40 30 70 36 S110 58 140 40 S190 12 256 18", "M0 64 C40 60 60 48 90 50 S150 20 180 28 S230 10 256 6", "M0 50 C25 62 55 30 85 42 S130 28 160 34 S220 4 256 14"], v);
      return `<div class="nxd nxd-spark" style="${vars}"><div class="nxd-top"><span>${pick(["Revenue", "Active users", "MRR", "Conversions"], v)}</span><span class="nxd-badge">+${(8 + v * 1.7).toFixed(1)}%</span></div><h3>${pick(["$48,920", "12,408", "$9.6k", "3,214"], v)}</h3><svg viewBox="0 0 256 76" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${uid}-g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:var(--a);stop-opacity:.45"/><stop offset="1" style="stop-color:var(--a);stop-opacity:0"/></linearGradient></defs><path d="${d} L256 76 L0 76 Z" fill="url(#${uid}-g)"/><path class="nxd-line" d="${d}"/></svg></div>`;
    },
  },
  {
    key: "profile",
    name: "Profile Orbit",
    css: `
.nxd-profile { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; background: radial-gradient(120% 80% at 50% 0%, color-mix(in oklab, var(--a) 35%, #0b0b0e), #0b0b0e 70%); border: 1px solid #232329; }
.nxd-profile .nxd-ava { position: relative; display: grid; place-items: center; width: 54px; height: 54px; margin-bottom: 6px; border-radius: 999px; font-size: 18px; font-weight: 800; color: var(--ink); background: linear-gradient(135deg, var(--a), var(--b)); box-shadow: 0 10px 24px -8px var(--a); transition: transform .7s cubic-bezier(.16,1,.3,1); }
.nxd-profile .nxd-ava::before { content: ""; position: absolute; inset: -6px; border-radius: inherit; border: 2px dashed color-mix(in oklab, var(--c) 70%, transparent); animation: nxd-spin 12s linear infinite; }
.nxd-profile:hover .nxd-ava, .group:hover .nxd-profile .nxd-ava { transform: translateY(-4px) scale(1.1); }
.nxd-profile h3 { font-size: 14px; font-weight: 700; }
.nxd-profile p { color: #a1a1aa; font-size: 11px; }
.nxd-profile .nxd-stats { display: flex; gap: 18px; margin-top: 8px; font-size: 10px; color: #71717a; text-align: center; }
.nxd-profile .nxd-stats b { display: block; font-size: 13px; color: #fafafa; }
@keyframes nxd-spin { to { transform: rotate(360deg); } }
`,
    html: ({ vars, v }) => {
      const [name, role] = pick([["Maya Chen", "Design lead · Lisbon"], ["Leo Park", "Engineer · Seoul"], ["Ava Stone", "Product · Berlin"], ["Noah Diaz", "Founder · Austin"], ["Iris Vale", "Research · Oslo"]], v);
      return `<div class="nxd nxd-profile" style="${vars}"><span class="nxd-ava">${name.split(" ").map((s) => s[0]).join("")}</span><h3>${name}</h3><p>${role}</p><div class="nxd-stats"><span><b>${120 + v * 7}</b>Posts</span><span><b>${(2 + v / 10).toFixed(1)}k</b>Followers</span><span><b>${40 + v}</b>Projects</span></div></div>`;
    },
  },
  {
    key: "tier",
    name: "Pricing Tier",
    css: `
.nxd-tier { display: flex; flex-direction: column; padding: 14px 16px; border: 1px solid transparent; background: linear-gradient(#0d0d10, #0d0d10) padding-box, linear-gradient(135deg, var(--a), transparent 45%, var(--b)) border-box; box-shadow: 0 24px 40px -24px var(--a); }
.nxd-tier .nxd-top { display: flex; align-items: center; justify-content: space-between; }
.nxd-tier h3 { font-size: 14px; font-weight: 700; }
.nxd-tier .nxd-badge { padding: 2px 8px; border-radius: 999px; font-size: 10px; font-weight: 700; color: var(--ink); background: linear-gradient(135deg, var(--a), var(--b)); }
.nxd-tier .nxd-price { margin-top: 4px; font-size: 24px; font-weight: 800; }
.nxd-tier .nxd-price small { font-size: 11px; font-weight: 500; color: #71717a; }
.nxd-tier ul { margin: 4px 0 0; padding: 0; list-style: none; color: #a1a1aa; font-size: 11px; }
.nxd-tier li { display: flex; align-items: center; gap: 6px; }
.nxd-tier li svg { width: 12px; height: 12px; color: var(--c); }
.nxd-tier button { margin-top: auto; padding: 8px; border: 0; border-radius: 10px; font-family: inherit; font-size: 12px; font-weight: 700; color: var(--ink); background: linear-gradient(135deg, var(--a), var(--b)); box-shadow: 0 3px 0 color-mix(in oklab, var(--a) 45%, #000); cursor: pointer; transition: transform .15s; }
.nxd-tier button:active { transform: translateY(2px); }
`,
    html: ({ vars, v }) => {
      const [t, p] = pick([["Pro", 24], ["Team", 49], ["Studio", 99], ["Scale", 199]], v);
      return `<div class="nxd nxd-tier" style="${vars}"><div class="nxd-top"><h3>${t}</h3><span class="nxd-badge">Popular</span></div><div class="nxd-price">$${p}<small>/mo</small></div><ul><li>${ICON.check}Unlimited projects</li><li>${ICON.check}Priority support</li></ul><button type="button">Get started</button></div>`;
    },
  },
  {
    key: "stack",
    name: "Notification Stack",
    css: `
.nxd-stack { overflow: visible; }
.nxd-stack .nxd-n { position: absolute; left: 14px; right: 14px; top: 62px; display: flex; align-items: center; gap: 10px; padding: 11px 12px; border-radius: 14px; background: #17171c; border: 1px solid #2a2a31; box-shadow: 0 14px 24px -14px #000; transition: transform .7s cubic-bezier(.16,1,.3,1), opacity .6s; }
.nxd-stack .nxd-n:nth-child(1) { z-index: 3; }
.nxd-stack .nxd-n:nth-child(2) { z-index: 2; transform: translateY(12px) scale(.93); opacity: .7; }
.nxd-stack .nxd-n:nth-child(3) { z-index: 1; transform: translateY(24px) scale(.86); opacity: .4; }
.nxd-stack:hover .nxd-n:nth-child(1), .group:hover .nxd-stack .nxd-n:nth-child(1) { transform: translateY(-50px); }
.nxd-stack:hover .nxd-n:nth-child(2), .group:hover .nxd-stack .nxd-n:nth-child(2) { transform: none; opacity: 1; }
.nxd-stack:hover .nxd-n:nth-child(3), .group:hover .nxd-stack .nxd-n:nth-child(3) { transform: translateY(50px); opacity: 1; }
.nxd-stack .nxd-ic { display: grid; place-items: center; flex: none; width: 30px; height: 30px; border-radius: 9px; color: var(--ink); background: linear-gradient(135deg, var(--a), var(--b)); }
.nxd-stack .nxd-ic svg { width: 15px; height: 15px; }
.nxd-stack b { display: block; font-size: 12px; }
.nxd-stack small { color: #71717a; font-size: 11px; }
`,
    html: ({ vars, v }) => {
      const rows = [
        [ICON.bell, "New comment", "Maya replied to your post"],
        [ICON.bolt, "Deploy succeeded", "main · 38s ago"],
        [ICON.shield, "Login detected", "Chrome on macOS"],
      ];
      const shift = v % 3;
      const ordered = [...rows.slice(shift), ...rows.slice(0, shift)];
      return `<div class="nxd nxd-stack" style="${vars}">${ordered.map(([i, t, s]) => `<div class="nxd-n"><span class="nxd-ic">${i}</span><span><b>${t}</b><small>${s}</small></span></div>`).join("")}</div>`;
    },
  },
  {
    key: "orb",
    name: "Floating Product",
    css: `
.nxd-orb { display: flex; flex-direction: column; justify-content: center; padding: 18px; background: linear-gradient(160deg, #141418, #09090b); border: 1px solid #232329; }
.nxd-orb h3 { font-size: 15px; font-weight: 700; }
.nxd-orb p { margin-top: 2px; color: #71717a; font-size: 11px; }
.nxd-orb .nxd-price { margin-top: 10px; font-size: 18px; font-weight: 800; color: var(--c); }
.nxd-orb button { align-self: flex-start; margin-top: 8px; padding: 6px 12px; border: 0; border-radius: 999px; font-family: inherit; font-size: 11px; font-weight: 700; color: #0a0a0a; background: #fafafa; cursor: pointer; }
.nxd-orb .nxd-ball { position: absolute; right: 22px; top: 34px; width: 86px; height: 86px; background: radial-gradient(circle at 30% 28%, #fff 0, var(--c) 12%, var(--a) 45%, color-mix(in oklab, var(--b) 60%, #000) 100%); box-shadow: inset -10px -14px 24px rgba(0,0,0,.45), 0 0 40px -6px var(--a); animation: nxd-float 4s ease-in-out infinite; transition: transform .7s; }
.nxd-orb .nxd-shadow { position: absolute; right: 30px; bottom: 18px; width: 70px; height: 10px; border-radius: 999px; background: rgba(0,0,0,.8); filter: blur(4px); animation: nxd-shadow 4s ease-in-out infinite; }
@keyframes nxd-float { 50% { translate: 0 -10px; rotate: 8deg; } }
@keyframes nxd-shadow { 50% { transform: scale(.8); opacity: .6; } }
`,
    html: ({ vars, v }) => {
      const shape = pick(["border-radius:999px", "border-radius:26px;transform:rotate(14deg)", "border-radius:50% 50% 46% 54% / 60% 44% 56% 40%"], v);
      return `<div class="nxd nxd-orb" style="${vars}"><h3>${pick(["Aurora Orb", "Prism Cube", "Nova Drop", "Halo Pebble"], v)}</h3><p>${pick(["Ambient desk light", "Smart speaker", "Wireless charger", "Air purifier"], v)}</p><div class="nxd-price">$${129 + v * 10}</div><button type="button">Add to cart</button><span class="nxd-shadow"></span><span class="nxd-ball" style="${shape}"></span></div>`;
    },
  },
  {
    key: "music",
    name: "Now Playing",
    css: `
.nxd-music { display: flex; flex-direction: column; justify-content: space-between; padding: 16px; background: linear-gradient(160deg, color-mix(in oklab, var(--a) 22%, #0b0b0e), #0b0b0e 70%); border: 1px solid #232329; }
.nxd-music .nxd-top { display: flex; align-items: center; gap: 12px; }
.nxd-music .nxd-art { position: relative; flex: none; width: 58px; height: 58px; border-radius: 12px; background: conic-gradient(from 45deg, var(--a), var(--b), var(--c), var(--a)); box-shadow: 0 12px 20px -8px var(--a); transition: transform .7s cubic-bezier(.16,1,.3,1); }
.nxd-music .nxd-art::after { content: ""; position: absolute; inset: 21px; border-radius: 999px; background: #0b0b0e; box-shadow: 0 0 0 3px rgba(255,255,255,.2); }
.nxd-music:hover .nxd-art, .group:hover .nxd-music .nxd-art { transform: perspective(300px) rotateY(18deg) translateY(-3px) scale(1.06); }
.nxd-music h3 { font-size: 14px; font-weight: 700; }
.nxd-music p { color: #a1a1aa; font-size: 11px; }
.nxd-music .nxd-eq { display: flex; align-items: flex-end; gap: 2px; height: 14px; margin-top: 4px; }
.nxd-music .nxd-eq i { width: 3px; height: 100%; border-radius: 2px; background: var(--c); transform-origin: bottom; animation: nxd-eq .9s ease-in-out infinite; }
.nxd-music .nxd-eq i:nth-child(2) { animation-delay: -.3s; }
.nxd-music .nxd-eq i:nth-child(3) { animation-delay: -.6s; }
.nxd-music .nxd-eq i:nth-child(4) { animation-delay: -.15s; }
.nxd-music .nxd-bar { height: 4px; border-radius: 4px; background: rgba(255,255,255,.1); overflow: hidden; }
.nxd-music .nxd-bar span { display: block; height: 100%; width: 42%; background: linear-gradient(90deg, var(--a), var(--c)); }
.nxd-music .nxd-ctrl { display: flex; align-items: center; justify-content: space-between; color: #71717a; font-size: 10px; }
.nxd-music .nxd-play { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 999px; color: #0a0a0a; background: #fafafa; box-shadow: 0 6px 14px -4px var(--a); }
.nxd-music .nxd-play svg { width: 13px; height: 13px; margin-left: 2px; }
@keyframes nxd-eq { 0%, 100% { transform: scaleY(.3); } 50% { transform: scaleY(1); } }
`,
    html: ({ vars, v }) => {
      const [t, a] = pick([["Midnight Drive", "Neon Tides"], ["Glass Gardens", "Aria Sol"], ["Low Orbit", "The Satellites"], ["Paper Moons", "Vela"]], v);
      return `<div class="nxd nxd-music" style="${vars}"><div class="nxd-top"><span class="nxd-art"></span><div><h3>${t}</h3><p>${a}</p><div class="nxd-eq"><i></i><i></i><i></i><i></i></div></div></div><div class="nxd-bar"><span></span></div><div class="nxd-ctrl"><span>1:4${v % 10}</span><span class="nxd-play">${ICON.play}</span><span>3:2${v % 10}</span></div></div>`;
    },
  },
  {
    key: "weather",
    name: "Weather Glass",
    css: `
.nxd-weather { padding: 16px; background: linear-gradient(165deg, color-mix(in oklab, var(--b) 40%, #0b0b0e), #0b0b0e 75%); border: 1px solid rgba(255,255,255,.08); }
.nxd-weather .nxd-sun { position: absolute; right: 28px; top: 22px; width: 56px; height: 56px; border-radius: 999px; background: radial-gradient(circle at 40% 35%, #fff, var(--c) 40%, var(--a)); box-shadow: 0 0 40px 4px color-mix(in oklab, var(--a) 60%, transparent); animation: nxd-glow 4s ease-in-out infinite; }
.nxd-weather .nxd-cloud { position: absolute; right: 14px; top: 56px; width: 70px; height: 24px; border-radius: 999px; background: rgba(255,255,255,.85); backdrop-filter: blur(4px); box-shadow: 18px -10px 0 -2px rgba(255,255,255,.85), 0 10px 20px -6px rgba(0,0,0,.5); animation: nxd-drift 6s ease-in-out infinite; transition: transform .7s; }
.nxd-weather:hover .nxd-cloud, .group:hover .nxd-weather .nxd-cloud { transform: translateX(-10px) scale(1.08); }
.nxd-weather h3 { font-size: 40px; font-weight: 800; letter-spacing: -.04em; }
.nxd-weather p { color: #d4d4d8; font-size: 12px; }
.nxd-weather .nxd-days { position: absolute; left: 16px; right: 16px; bottom: 14px; display: flex; justify-content: space-between; font-size: 10px; color: #a1a1aa; text-align: center; }
.nxd-weather .nxd-days b { display: block; font-size: 12px; color: #fafafa; }
@keyframes nxd-glow { 50% { box-shadow: 0 0 56px 10px color-mix(in oklab, var(--a) 60%, transparent); } }
@keyframes nxd-drift { 50% { translate: -8px 0; } }
`,
    html: ({ vars, v }) => {
      const city = pick(["Lisbon", "Tokyo", "Cape Town", "Vancouver", "Reykjavík", "Austin"], v);
      const t = 14 + (v % 15);
      const days = ["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => `<span>${d}<b>${t + ((i * 3 + v) % 7) - 3}°</b></span>`).join("");
      return `<div class="nxd nxd-weather" style="${vars}"><span class="nxd-sun"></span><span class="nxd-cloud"></span><h3>${t}°</h3><p>${city} · Mostly sunny</p><div class="nxd-days">${days}</div></div>`;
    },
  },
  {
    key: "feature",
    name: "Feature Tile",
    css: `
.nxd-feature { display: flex; flex-direction: column; justify-content: flex-end; padding: 16px; background: radial-gradient(90% 70% at 20% 10%, color-mix(in oklab, var(--a) 22%, transparent), transparent 70%), #0c0c0f; border: 1px solid #232329; }
.nxd-feature::before { content: ""; position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px); background-size: 18px 18px; -webkit-mask: linear-gradient(180deg, #000, transparent 80%); mask: linear-gradient(180deg, #000, transparent 80%); }
.nxd-feature .nxd-ic { position: absolute; left: 16px; top: 16px; display: grid; place-items: center; width: 46px; height: 46px; border-radius: 14px; color: var(--ink); background: linear-gradient(135deg, var(--a), var(--b)); box-shadow: 0 14px 24px -10px var(--a), inset 0 1px 0 rgba(255,255,255,.35); transition: transform .7s cubic-bezier(.16,1,.3,1); }
.nxd-feature .nxd-ic svg { width: 22px; height: 22px; }
.nxd-feature:hover .nxd-ic, .group:hover .nxd-feature .nxd-ic { transform: perspective(300px) rotateX(-12deg) rotateY(18deg) translateY(-4px) scale(1.08); }
.nxd-feature h3 { position: relative; font-size: 15px; font-weight: 700; }
.nxd-feature p { position: relative; margin-top: 4px; color: #a1a1aa; font-size: 11.5px; }
`,
    html: ({ vars, v }) => {
      const [i, t, d] = pick([
        [ICON.bolt, "Instant deploys", "Push to main and go live in seconds."],
        [ICON.shield, "Zero-trust auth", "SSO, passkeys and audit logs built in."],
        [ICON.layers, "Design tokens", "One source of truth for every theme."],
        [ICON.sparkle, "AI copilots", "Generate, refactor and explain code."],
        [ICON.cube, "3D-ready UI", "Depth, motion and physics by default."],
      ], v);
      return `<div class="nxd nxd-feature" style="${vars}"><span class="nxd-ic">${i}</span><h3>${t}</h3><p>${d}</p></div>`;
    },
  },
  {
    key: "quote",
    name: "Testimonial",
    css: `
.nxd-quote { display: flex; flex-direction: column; justify-content: space-between; padding: 16px; background: linear-gradient(160deg, #141418, #0a0a0c); border: 1px solid #232329; }
.nxd-quote::after { content: ""; position: absolute; right: -40px; bottom: -40px; width: 140px; height: 140px; border-radius: 999px; background: radial-gradient(circle, color-mix(in oklab, var(--a) 40%, transparent), transparent 70%); transition: transform .7s; }
.nxd-quote:hover::after, .group:hover .nxd-quote::after { transform: scale(1.4); }
.nxd-quote .nxd-mark { font: 800 44px/0.6 Georgia, serif; color: var(--a); text-shadow: 0 6px 16px var(--a); }
.nxd-quote p { position: relative; color: #e4e4e7; font-size: 12.5px; }
.nxd-quote .nxd-who { position: relative; display: flex; align-items: center; gap: 8px; }
.nxd-quote .nxd-ava { width: 28px; height: 28px; border-radius: 999px; background: linear-gradient(135deg, var(--c), var(--a)); }
.nxd-quote h3 { font-size: 12px; font-weight: 700; }
.nxd-quote small { color: #71717a; font-size: 10.5px; }
`,
    html: ({ vars, v }) => {
      const [q, n, r] = pick([
        ["Shipped our redesign in a week. The motion feels expensive.", "Maya Chen", "Design lead, Orbit"],
        ["Our conversion went up 18% after swapping in these components.", "Leo Park", "Growth, Prism"],
        ["Finally a kit that looks premium out of the box.", "Ava Stone", "Founder, Halo"],
      ], v);
      return `<div class="nxd nxd-quote" style="${vars}"><span class="nxd-mark">“</span><p>${q}</p><div class="nxd-who"><span class="nxd-ava"></span><span><h3>${n}</h3><small>${r}</small></span></div></div>`;
    },
  },
];

export const CARDS_STUDIO = buildStudio({ prefix: "nxd", base, styles });
