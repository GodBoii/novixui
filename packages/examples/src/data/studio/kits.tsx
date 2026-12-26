import { buildStudio, ICON, pick, type StudioStyle } from "./core";

const base = `
.nxk { position: absolute; inset: 0; display: grid; place-items: center; perspective: 1400px; color: #e4e4e7; font-size: 11px; line-height: 1.35; }
.nxk *, .nxk *::before, .nxk *::after { box-sizing: border-box; }
.nxk h3, .nxk h4, .nxk p { margin: 0; }
.nxk-win { position: relative; display: flex; flex-direction: column; width: calc(100% - 40px); height: calc(100% - 36px); overflow: hidden; border-radius: 18px; border: 1px solid #232329; background: linear-gradient(160deg, #111116, #07070a); box-shadow: 0 40px 80px -30px #000, inset 0 1px 0 rgba(255,255,255,.05); transform: rotateX(0deg) rotateY(0deg); transition: transform .9s cubic-bezier(.16,1,.3,1), box-shadow .9s; }
.group:hover .nxk-win, .nxk-win:hover { transform: rotateX(7deg) rotateY(-9deg) translateY(-4px); box-shadow: 0 50px 90px -34px color-mix(in oklab, var(--a) 55%, #000), inset 0 1px 0 rgba(255,255,255,.06); }
.nxk-bar { display: flex; flex: none; align-items: center; gap: 6px; height: 30px; padding: 0 12px; border-bottom: 1px solid #1d1d22; color: #71717a; }
.nxk-bar i { width: 9px; height: 9px; border-radius: 999px; background: #3f3f46; }
.nxk-bar i:nth-child(1) { background: #ff5f57; } .nxk-bar i:nth-child(2) { background: #febc2e; } .nxk-bar i:nth-child(3) { background: #28c840; }
.nxk-bar span { margin-left: 8px; font-size: 10px; }
.nxk-body { flex: 1; min-height: 0; padding: 12px; }
.nxk-card { border-radius: 12px; border: 1px solid #1f1f25; background: rgba(255,255,255,.025); transition: transform .6s cubic-bezier(.16,1,.3,1), border-color .6s, box-shadow .6s; }
.group:hover .nxk-pop { transform: translateY(-4px) scale(1.02); border-color: color-mix(in oklab, var(--a) 45%, transparent); box-shadow: 0 16px 28px -16px var(--a); }
.nxk-acc { color: var(--c); }
.nxk-mute { color: #71717a; }
.nxk-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 7px 12px; border: 0; border-radius: 9px; font-family: inherit; font-size: 11px; font-weight: 700; color: var(--ink); background: linear-gradient(135deg, var(--a), var(--b)); box-shadow: 0 3px 0 color-mix(in oklab, var(--a) 45%, #000); cursor: pointer; }
.nxk-dot { display: inline-block; width: 8px; height: 8px; border-radius: 999px; background: var(--a); box-shadow: 0 0 8px var(--a); }
`;

const win = (cls: string, title: string, body: string) => ({ vars }: { vars: string }) =>
  `<div class="nxk ${cls}" style="${vars}"><div class="nxk-win"><div class="nxk-bar"><i></i><i></i><i></i><span>${title}</span></div><div class="nxk-body">${body}</div></div></div>`;

const bars = (n: number, seed: number) =>
  Array.from({ length: n }, (_, i) => `<i style="height:${30 + ((i * 37 + seed * 13) % 65)}%;animation-delay:${i * 60}ms"></i>`).join("");

const styles: StudioStyle[] = [
  {
    key: "dash",
    name: "Analytics Dashboard",
    tagline: "Sidebar · KPIs · animated chart",
    css: `
.nxk-dash .nxk-body { display: grid; grid-template-columns: 44px 1fr; gap: 12px; }
.nxk-dash .nxk-side { display: flex; flex-direction: column; gap: 8px; padding: 8px; border-radius: 12px; background: rgba(255,255,255,.03); }
.nxk-dash .nxk-side i { width: 26px; height: 26px; border-radius: 8px; background: #1c1c22; }
.nxk-dash .nxk-side i:nth-child(2) { background: linear-gradient(135deg, var(--a), var(--b)); box-shadow: 0 6px 12px -4px var(--a); }
.nxk-dash .nxk-main { display: grid; grid-template-rows: auto 1fr; gap: 10px; min-width: 0; }
.nxk-dash .nxk-kpis { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.nxk-dash .nxk-kpis .nxk-card { padding: 10px; }
.nxk-dash .nxk-kpis b { display: block; margin-top: 2px; font-size: 16px; color: #fafafa; }
.nxk-dash .nxk-kpis em { font-style: normal; font-size: 10px; color: var(--c); }
.nxk-dash .nxk-chart { display: flex; flex-direction: column; padding: 10px; min-height: 0; }
.nxk-dash .nxk-bars { flex: 1; display: flex; align-items: flex-end; gap: 5px; margin-top: 8px; }
.nxk-dash .nxk-bars i { flex: 1; border-radius: 4px 4px 2px 2px; background: linear-gradient(0deg, color-mix(in oklab, var(--a) 40%, transparent), var(--a)); transform-origin: bottom; transform: scaleY(.55); transition: transform .8s cubic-bezier(.16,1,.3,1); }
.nxk-dash .nxk-bars i:nth-child(3n) { background: linear-gradient(0deg, color-mix(in oklab, var(--b) 40%, transparent), var(--b)); }
.group:hover .nxk-dash .nxk-bars i { transform: scaleY(1); }
`,
    html: (c) => {
      const kpi = (l: string, val: string, d: string) => `<div class="nxk-card nxk-pop"><span class="nxk-mute">${l}</span><b>${val}</b><em>${d}</em></div>`;
      return win("nxk-dash", "analytics.novix.app", `<div class="nxk-side"><i></i><i></i><i></i><i></i><i></i></div><div class="nxk-main"><div class="nxk-kpis">${kpi("Revenue", `$${(42 + c.v * 1.3).toFixed(1)}k`, "+12.4%")}${kpi("Users", `${8 + (c.v % 9)}.2k`, "+4.1%")}${kpi("Churn", `${(1.2 + (c.v % 5) / 10).toFixed(1)}%`, "−0.3%")}</div><div class="nxk-card nxk-chart"><span class="nxk-mute">Weekly volume</span><div class="nxk-bars">${bars(14, c.v)}</div></div></div>`)(c);
    },
  },
  {
    key: "chat",
    name: "AI Chat",
    tagline: "Streaming replies · typing state",
    css: `
.nxk-chat .nxk-body { display: flex; flex-direction: column; gap: 8px; }
.nxk-chat .nxk-msg { max-width: 78%; padding: 8px 11px; border-radius: 14px; font-size: 11px; animation: nxk-in .6s cubic-bezier(.16,1,.3,1) both; }
.nxk-chat .nxk-me { align-self: flex-end; color: var(--ink); background: linear-gradient(135deg, var(--a), var(--b)); border-bottom-right-radius: 4px; box-shadow: 0 10px 18px -10px var(--a); }
.nxk-chat .nxk-ai { align-self: flex-start; display: flex; gap: 8px; color: #d4d4d8; background: #16161b; border: 1px solid #222228; border-bottom-left-radius: 4px; }
.nxk-chat .nxk-ai::before { content: ""; flex: none; width: 16px; height: 16px; border-radius: 6px; background: conic-gradient(var(--a), var(--b), var(--c), var(--a)); }
.nxk-chat .nxk-msg:nth-child(2) { animation-delay: .15s; } .nxk-chat .nxk-msg:nth-child(3) { animation-delay: .3s; }
.nxk-chat .nxk-typing { align-self: flex-start; display: flex; gap: 4px; padding: 10px 12px; border-radius: 14px; background: #16161b; }
.nxk-chat .nxk-typing i { width: 6px; height: 6px; border-radius: 999px; background: var(--c); animation: nxk-type 1.2s ease-in-out infinite; }
.nxk-chat .nxk-typing i:nth-child(2) { animation-delay: .15s; } .nxk-chat .nxk-typing i:nth-child(3) { animation-delay: .3s; }
.nxk-chat .nxk-input { display: flex; align-items: center; gap: 8px; margin-top: auto; padding: 6px 6px 6px 12px; border-radius: 12px; border: 1px solid #27272a; background: #0c0c0f; color: #52525b; }
.nxk-chat .nxk-input .nxk-btn { margin-left: auto; padding: 6px 10px; }
.nxk-chat .nxk-input svg { width: 12px; height: 12px; }
@keyframes nxk-in { from { opacity: 0; transform: translateY(8px) scale(.97); } }
@keyframes nxk-type { 0%, 100% { transform: translateY(0); opacity: .4; } 50% { transform: translateY(-4px); opacity: 1; } }
`,
    html: (c) => {
      const [q, a] = pick([
        ["Summarise last week’s churn report", "Churn fell 0.3 pts. Most saves came from annual upgrades."],
        ["Draft a launch tweet for v2.0", "Novix 2.0 is here — 3D motion, zero config. Ship something beautiful today ✨"],
        ["Why is my build slow?", "Your bundle pulls 3 icon packs. Tree-shake them to save 410 kB."],
      ], c.v);
      return win("nxk-chat", "Assistant", `<div class="nxk-msg nxk-me">${q}</div><div class="nxk-msg nxk-ai"><span>${a}</span></div><div class="nxk-typing"><i></i><i></i><i></i></div><div class="nxk-input">Ask anything…<span class="nxk-btn">${ICON.arrow}</span></div>`)(c);
    },
  },
  {
    key: "kanban",
    name: "Kanban Board",
    tagline: "Three lanes · tagged tasks",
    css: `
.nxk-kanban .nxk-body { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.nxk-kanban .nxk-col { display: flex; flex-direction: column; gap: 7px; padding: 8px; border-radius: 12px; background: rgba(255,255,255,.02); }
.nxk-kanban .nxk-col > b { display: flex; align-items: center; justify-content: space-between; font-size: 10px; letter-spacing: .08em; text-transform: uppercase; color: #a1a1aa; }
.nxk-kanban .nxk-task { padding: 8px; }
.nxk-kanban .nxk-task em { display: inline-block; margin-bottom: 4px; padding: 1px 6px; border-radius: 999px; font-style: normal; font-size: 9px; font-weight: 700; color: var(--ink); background: var(--a); }
.nxk-kanban .nxk-task:nth-child(3n) em { background: var(--b); }
.nxk-kanban .nxk-task:nth-child(3n+1) em { color: #0a0a0a; background: var(--c); }
.nxk-kanban .nxk-task p { color: #e4e4e7; }
.nxk-kanban .nxk-task small { display: block; margin-top: 6px; height: 3px; border-radius: 3px; background: linear-gradient(90deg, var(--a) var(--p), #27272a var(--p)); }
.group:hover .nxk-kanban .nxk-col:nth-child(2) .nxk-task:first-of-type { transform: translateY(-6px) rotate(-2deg) scale(1.03); box-shadow: 0 18px 24px -14px var(--a); border-color: var(--a); }
`,
    html: (c) => {
      const t = (tag: string, txt: string, p: number) => `<div class="nxk-card nxk-task"><em>${tag}</em><p>${txt}</p><small style="--p:${p}%"></small></div>`;
      return win("nxk-kanban", "Sprint 24", `<div class="nxk-col"><b>To do <span>3</span></b>${t("Design", "Onboarding flow", 10)}${t("Bug", "Fix Safari blur", 0)}${t("Copy", "Pricing FAQ", 20)}</div><div class="nxk-col"><b>Doing <span>2</span></b>${t("Feature", pick(["3D card hover", "Command palette", "Dark mode"], c.v), 60)}${t("Infra", "Edge caching", 45)}</div><div class="nxk-col"><b>Done <span>2</span></b>${t("Release", "v2.0 notes", 100)}${t("QA", "Visual tests", 100)}</div>`)(c);
    },
  },
  {
    key: "studio",
    name: "Music Studio",
    tagline: "Vinyl art · live waveform",
    css: `
.nxk-studio .nxk-body { display: grid; grid-template-columns: 42% 1fr; gap: 14px; align-items: center; }
.nxk-studio .nxk-vinyl { position: relative; aspect-ratio: 1; border-radius: 999px; background: repeating-radial-gradient(circle, #111 0 2px, #1b1b1f 2px 4px); box-shadow: 0 20px 40px -16px #000, 0 0 0 1px #27272a; animation: nxk-spin 6s linear infinite; }
.nxk-studio .nxk-vinyl::after { content: ""; position: absolute; inset: 32%; border-radius: 999px; background: conic-gradient(var(--a), var(--b), var(--c), var(--a)); box-shadow: 0 0 0 4px #0b0b0e; }
.group:hover .nxk-studio .nxk-vinyl { animation-duration: 1.8s; }
.nxk-studio h3 { font-size: 16px; font-weight: 800; color: #fafafa; }
.nxk-studio .nxk-wave { display: flex; align-items: center; gap: 3px; height: 56px; margin: 12px 0; }
.nxk-studio .nxk-wave i { flex: 1; border-radius: 3px; background: linear-gradient(180deg, var(--c), var(--a)); animation: nxk-wave 1.1s ease-in-out infinite alternate; }
.nxk-studio .nxk-ctrl { display: flex; align-items: center; gap: 10px; }
.nxk-studio .nxk-play { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 999px; color: #0a0a0a; background: #fafafa; box-shadow: 0 10px 20px -8px var(--a); }
.nxk-studio .nxk-play svg { width: 15px; height: 15px; margin-left: 2px; }
.nxk-studio .nxk-prog { flex: 1; height: 4px; border-radius: 4px; background: linear-gradient(90deg, var(--a) 38%, #27272a 38%); }
@keyframes nxk-spin { to { transform: rotate(360deg); } }
@keyframes nxk-wave { from { transform: scaleY(.25); } to { transform: scaleY(1); } }
`,
    html: (c) => {
      const w = Array.from({ length: 22 }, (_, i) => `<i style="height:${25 + ((i * 29 + c.v * 7) % 75)}%;animation-delay:-${(i * 0.11).toFixed(2)}s"></i>`).join("");
      const [t, a] = pick([["Midnight Drive", "Neon Tides"], ["Glass Gardens", "Aria Sol"], ["Low Orbit", "The Satellites"]], c.v);
      return win("nxk-studio", "Now playing", `<div class="nxk-vinyl"></div><div><span class="nxk-mute">${a}</span><h3>${t}</h3><div class="nxk-wave">${w}</div><div class="nxk-ctrl"><span class="nxk-play">${ICON.play}</span><span class="nxk-prog"></span><span class="nxk-mute">3:24</span></div></div>`)(c);
    },
  },
  {
    key: "shop",
    name: "Storefront",
    tagline: "Product grid · floating cart",
    css: `
.nxk-shop .nxk-body { display: flex; flex-direction: column; gap: 10px; }
.nxk-shop .nxk-head { display: flex; align-items: center; justify-content: space-between; }
.nxk-shop .nxk-head h3 { font-size: 15px; font-weight: 800; color: #fafafa; }
.nxk-shop .nxk-grid { flex: 1; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; min-height: 0; }
.nxk-shop .nxk-item { display: flex; flex-direction: column; padding: 8px; }
.nxk-shop .nxk-thumb { flex: 1; min-height: 60px; display: grid; place-items: center; border-radius: 9px; background: radial-gradient(circle at 50% 40%, color-mix(in oklab, var(--a) 30%, #0b0b0e), #0b0b0e); }
.nxk-shop .nxk-thumb span { width: 44%; aspect-ratio: 1; border-radius: 999px; background: radial-gradient(circle at 30% 28%, #fff, var(--c) 14%, var(--a) 50%, color-mix(in oklab, var(--b) 60%, #000)); box-shadow: 0 14px 18px -10px #000; animation: nxk-bob 3s ease-in-out infinite; }
.nxk-shop .nxk-item:nth-child(2) .nxk-thumb span { border-radius: 22%; animation-delay: -1s; background: linear-gradient(135deg, var(--c), var(--b)); }
.nxk-shop .nxk-item:nth-child(3) .nxk-thumb span { border-radius: 50% 50% 12% 12%; animation-delay: -2s; }
.nxk-shop .nxk-item b { margin-top: 6px; color: #fafafa; }
.nxk-shop .nxk-item small { color: var(--c); font-weight: 700; }
@keyframes nxk-bob { 50% { transform: translateY(-5px) rotate(6deg); } }
`,
    html: (c) => {
      const items = pick([["Orb lamp", "Cube dock", "Halo speaker"], ["Glow mug", "Prism stand", "Arc lamp"], ["Pebble hub", "Tile charger", "Dome light"]], c.v)
        .map((n, i) => `<div class="nxk-card nxk-item nxk-pop"><div class="nxk-thumb"><span></span></div><b>${n}</b><small>$${49 + i * 30 + c.v}</small></div>`)
        .join("");
      return win("nxk-shop", "shop.novix.dev", `<div class="nxk-head"><h3>New arrivals</h3><span class="nxk-btn">Cart · 2</span></div><div class="nxk-grid">${items}</div>`)(c);
    },
  },
  {
    key: "cal",
    name: "Calendar",
    tagline: "Month grid · event chips",
    css: `
.nxk-cal .nxk-body { display: grid; grid-template-columns: 1fr 38%; gap: 12px; }
.nxk-cal .nxk-month { display: grid; grid-template-columns: repeat(7, 1fr); gap: 3px; align-content: start; }
.nxk-cal .nxk-month b { padding-bottom: 4px; font-size: 9px; text-align: center; color: #52525b; }
.nxk-cal .nxk-month span { display: grid; place-items: center; aspect-ratio: 1; border-radius: 7px; font-size: 10px; color: #a1a1aa; background: rgba(255,255,255,.02); }
.nxk-cal .nxk-month span.ev { position: relative; color: #fafafa; }
.nxk-cal .nxk-month span.ev::after { content: ""; position: absolute; bottom: 3px; width: 4px; height: 4px; border-radius: 999px; background: var(--c); }
.nxk-cal .nxk-month span.on { color: var(--ink); font-weight: 800; background: linear-gradient(135deg, var(--a), var(--b)); box-shadow: 0 8px 14px -6px var(--a); transform: scale(1.12); }
.nxk-cal .nxk-agenda { display: flex; flex-direction: column; gap: 6px; }
.nxk-cal .nxk-agenda h4 { font-size: 13px; color: #fafafa; }
.nxk-cal .nxk-ev { padding: 8px; border-left: 3px solid var(--a); }
.nxk-cal .nxk-ev:nth-child(3) { border-left-color: var(--b); }
.nxk-cal .nxk-ev:nth-child(4) { border-left-color: var(--c); }
.nxk-cal .nxk-ev b { display: block; color: #e4e4e7; }
`,
    html: (c) => {
      const today = 8 + (c.v % 14);
      const days = ["M", "T", "W", "T", "F", "S", "S"].map((d) => `<b>${d}</b>`).join("") +
        Array.from({ length: 35 }, (_, i) => {
          const d = i - 2;
          if (d < 1 || d > 30) return `<span></span>`;
          const cls = d === today ? "on" : [3, 7, 12, 18, 24, 27].includes(d) ? "ev" : "";
          return `<span${cls ? ` class="${cls}"` : ""}>${d}</span>`;
        }).join("");
      return win("nxk-cal", "June 2026", `<div class="nxk-month">${days}</div><div class="nxk-agenda"><h4>Today · ${today}</h4><div class="nxk-card nxk-ev nxk-pop"><b>Design review</b><span class="nxk-mute">10:00 – 11:00</span></div><div class="nxk-card nxk-ev"><b>Launch sync</b><span class="nxk-mute">13:30 – 14:00</span></div><div class="nxk-card nxk-ev"><b>1:1 with Maya</b><span class="nxk-mute">16:00 – 16:30</span></div></div>`)(c);
    },
  },
  {
    key: "auth",
    name: "Auth Screen",
    tagline: "Split hero · sign-in form",
    css: `
.nxk-auth .nxk-body { display: grid; grid-template-columns: 1fr 1fr; padding: 0; }
.nxk-auth .nxk-hero { position: relative; overflow: hidden; display: flex; flex-direction: column; justify-content: flex-end; padding: 14px; background: radial-gradient(90% 70% at 30% 20%, color-mix(in oklab, var(--a) 55%, #07070a), #07070a 75%); }
.nxk-auth .nxk-hero::before { content: ""; position: absolute; left: 50%; top: 36%; width: 90px; height: 90px; margin: -45px; border-radius: 999px; background: radial-gradient(circle at 30% 28%, #fff, var(--c) 14%, var(--a) 50%, color-mix(in oklab, var(--b) 60%, #000)); box-shadow: 0 0 60px -6px var(--a); animation: nxk-orb 5s ease-in-out infinite; }
.nxk-auth .nxk-hero h3 { position: relative; font-size: 15px; font-weight: 800; color: #fafafa; }
.nxk-auth .nxk-hero p { position: relative; color: #d4d4d8; }
.nxk-auth .nxk-form { display: flex; flex-direction: column; justify-content: center; gap: 7px; padding: 16px; }
.nxk-auth .nxk-form h4 { font-size: 13px; color: #fafafa; }
.nxk-auth .nxk-field { padding: 8px 10px; border-radius: 9px; border: 1px solid #27272a; background: #0c0c0f; color: #52525b; }
.nxk-auth .nxk-field.on { border-color: var(--a); box-shadow: 0 0 0 3px color-mix(in oklab, var(--a) 18%, transparent); color: #e4e4e7; }
.nxk-auth .nxk-sso { display: flex; gap: 6px; }
.nxk-auth .nxk-sso span { flex: 1; padding: 6px; border-radius: 9px; text-align: center; border: 1px solid #27272a; color: #a1a1aa; }
@keyframes nxk-orb { 50% { transform: translateY(-10px) scale(1.05); } }
`,
    html: (c) =>
      win("nxk-auth", "Sign in", `<div class="nxk-hero"><h3>${pick(["Build at the speed of thought.", "Design in three dimensions.", "Ship interfaces people feel."], c.v)}</h3><p>Trusted by 40,000 teams.</p></div><div class="nxk-form"><h4>Welcome back</h4><div class="nxk-field on">maya@novix.dev</div><div class="nxk-field">••••••••</div><span class="nxk-btn">Continue</span><div class="nxk-sso"><span>Google</span><span>GitHub</span></div></div>`)(c),
  },
  {
    key: "pricing",
    name: "Pricing Page",
    tagline: "Three tiers · lifted favourite",
    css: `
.nxk-pricing .nxk-body { display: flex; flex-direction: column; gap: 10px; }
.nxk-pricing .nxk-head { text-align: center; }
.nxk-pricing .nxk-head h3 { font-size: 15px; font-weight: 800; color: #fafafa; }
.nxk-pricing .nxk-tiers { flex: 1; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; align-items: center; }
.nxk-pricing .nxk-tier { display: flex; flex-direction: column; gap: 4px; padding: 10px; }
.nxk-pricing .nxk-tier b { font-size: 18px; color: #fafafa; }
.nxk-pricing .nxk-tier small { color: #71717a; }
.nxk-pricing .nxk-tier ul { margin: 4px 0 6px; padding: 0; list-style: none; color: #a1a1aa; }
.nxk-pricing .nxk-tier li::before { content: "✓ "; color: var(--c); }
.nxk-pricing .nxk-tier.hot { padding: 14px 10px; border: 1px solid transparent; background: linear-gradient(#111116, #111116) padding-box, linear-gradient(135deg, var(--a), var(--b)) border-box; box-shadow: 0 20px 30px -16px var(--a); transform: translateY(-4px) scale(1.04); }
.group:hover .nxk-pricing .nxk-tier.hot { transform: translateY(-10px) scale(1.08); }
.nxk-pricing .nxk-tier .nxk-btn { margin-top: auto; }
.nxk-pricing .nxk-tier:not(.hot) .nxk-btn { color: #e4e4e7; background: #1c1c22; box-shadow: 0 3px 0 #0b0b0e; }
`,
    html: (c) => {
      const tier = (n: string, p: string, hot = false) => `<div class="nxk-card nxk-tier${hot ? " hot" : ""}"><span class="${hot ? "nxk-acc" : "nxk-mute"}">${n}</span><b>${p}</b><small>per month</small><ul><li>Unlimited UI</li><li>${hot ? "Priority support" : "Community"}</li></ul><span class="nxk-btn">${hot ? "Start trial" : "Choose"}</span></div>`;
      return win("nxk-pricing", "Pricing", `<div class="nxk-head"><h3>Simple, honest pricing</h3><span class="nxk-mute">Save 20% yearly</span></div><div class="nxk-tiers">${tier("Starter", "$0")}${tier("Pro", `$${19 + (c.v % 4) * 5}`, true)}${tier("Team", "$79")}</div>`)(c);
    },
  },
  {
    key: "settings",
    name: "Settings Panel",
    tagline: "Nav rail · switches · sliders",
    css: `
.nxk-settings .nxk-body { display: grid; grid-template-columns: 30% 1fr; gap: 12px; }
.nxk-settings nav { display: flex; flex-direction: column; gap: 4px; }
.nxk-settings nav span { padding: 7px 9px; border-radius: 8px; color: #a1a1aa; }
.nxk-settings nav span.on { color: #fafafa; background: color-mix(in oklab, var(--a) 16%, transparent); box-shadow: inset 2px 0 0 var(--a); }
.nxk-settings .nxk-rows { display: flex; flex-direction: column; gap: 6px; }
.nxk-settings .nxk-row { display: flex; align-items: center; justify-content: space-between; padding: 9px 10px; }
.nxk-settings .nxk-row b { display: block; color: #e4e4e7; }
.nxk-settings .nxk-sw { position: relative; flex: none; width: 30px; height: 18px; border-radius: 999px; background: #27272a; }
.nxk-settings .nxk-sw::after { content: ""; position: absolute; top: 2px; left: 2px; width: 14px; height: 14px; border-radius: 999px; background: #fafafa; transition: transform .5s cubic-bezier(.34,1.56,.64,1); }
.nxk-settings .nxk-sw.on { background: linear-gradient(90deg, var(--a), var(--b)); }
.nxk-settings .nxk-sw.on::after { transform: translateX(12px); }
.group:hover .nxk-settings .nxk-row:nth-child(3) .nxk-sw { background: linear-gradient(90deg, var(--a), var(--b)); }
.group:hover .nxk-settings .nxk-row:nth-child(3) .nxk-sw::after { transform: translateX(12px); }
.nxk-settings .nxk-slider { position: relative; height: 4px; margin-top: 8px; border-radius: 4px; background: #27272a; }
.nxk-settings .nxk-slider i { position: absolute; left: 0; top: 0; bottom: 0; width: var(--w); border-radius: 4px; background: linear-gradient(90deg, var(--a), var(--c)); }
.nxk-settings .nxk-slider i::after { content: ""; position: absolute; right: -6px; top: -4px; width: 12px; height: 12px; border-radius: 999px; background: #fafafa; box-shadow: 0 0 0 3px color-mix(in oklab, var(--a) 40%, transparent); }
`,
    html: (c) => {
      const row = (t: string, d: string, on: boolean) => `<div class="nxk-card nxk-row"><span><b>${t}</b><span class="nxk-mute">${d}</span></span><span class="nxk-sw${on ? " on" : ""}"></span></div>`;
      return win("nxk-settings", "Settings", `<nav><span>Profile</span><span class="on">Notifications</span><span>Security</span><span>Billing</span><span>API keys</span></nav><div class="nxk-rows">${row("Email digest", "Weekly summary", true)}${row("Mentions", "When someone @’s you", true)}${row("Product news", "Launches and tips", false)}<div class="nxk-card nxk-row" style="display:block"><b>Quiet hours</b><div class="nxk-slider"><i style="--w:${40 + (c.v % 5) * 10}%"></i></div></div></div>`)(c);
    },
  },
  {
    key: "wallet",
    name: "Crypto Wallet",
    tagline: "3D balance card · token list",
    css: `
.nxk-wallet .nxk-body { display: grid; grid-template-columns: 46% 1fr; gap: 12px; align-items: start; }
.nxk-wallet .nxk-bal { position: relative; overflow: hidden; padding: 14px; border-radius: 14px; color: var(--ink); background: linear-gradient(135deg, var(--a), var(--b) 65%, color-mix(in oklab, var(--b) 45%, #000)); box-shadow: 0 20px 34px -16px var(--a), inset 0 1px 0 rgba(255,255,255,.3); transform: perspective(500px) rotateY(10deg) rotateX(6deg); transition: transform .9s cubic-bezier(.16,1,.3,1); }
.nxk-wallet .nxk-bal::after { content: ""; position: absolute; inset: 0; background: linear-gradient(115deg, transparent 35%, rgba(255,255,255,.3) 50%, transparent 65%); transform: translateX(-100%); transition: transform 1.2s; }
.group:hover .nxk-wallet .nxk-bal { transform: perspective(500px) rotateY(-6deg) rotateX(4deg) translateY(-4px); }
.group:hover .nxk-wallet .nxk-bal::after { transform: translateX(100%); }
.nxk-wallet .nxk-bal b { display: block; margin: 6px 0 12px; font-size: 22px; font-weight: 800; }
.nxk-wallet .nxk-acts { display: flex; gap: 6px; margin-top: 10px; }
.nxk-wallet .nxk-acts span { flex: 1; padding: 7px; border-radius: 9px; text-align: center; font-weight: 700; color: #e4e4e7; background: #16161b; border: 1px solid #222228; }
.nxk-wallet .nxk-tokens { display: flex; flex-direction: column; gap: 6px; }
.nxk-wallet .nxk-tok { display: grid; grid-template-columns: 22px 1fr auto; align-items: center; gap: 8px; padding: 8px; }
.nxk-wallet .nxk-tok i { width: 22px; height: 22px; border-radius: 999px; background: conic-gradient(var(--a), var(--c), var(--b), var(--a)); }
.nxk-wallet .nxk-tok:nth-child(2) i { background: linear-gradient(135deg, var(--c), var(--a)); }
.nxk-wallet .nxk-tok:nth-child(3) i { background: radial-gradient(circle at 30% 30%, #fff, var(--b)); }
.nxk-wallet .nxk-tok b { display: block; color: #fafafa; }
.nxk-wallet .nxk-tok em { font-style: normal; font-weight: 700; color: var(--c); }
`,
    html: (c) => {
      const tok = (s: string, n: string, val: string, d: string) => `<div class="nxk-card nxk-tok nxk-pop"><i></i><span><b>${s}</b><span class="nxk-mute">${n}</span></span><span style="text-align:right"><b>${val}</b><em>${d}</em></span></div>`;
      return win("nxk-wallet", "Wallet", `<div><div class="nxk-bal"><span>Total balance</span><b>$${(12 + c.v * 0.73).toFixed(2)}k</b><span>•••• ${2048 + c.v * 11}</span></div><div class="nxk-acts"><span>Send</span><span>Receive</span><span>Swap</span></div></div><div class="nxk-tokens">${tok("NVX", "Novix", "$4,210", "+8.2%")}${tok("ORB", "Orbit", "$2,980", "+3.4%")}${tok("HLO", "Halo", "$1,120", "−1.1%")}</div>`)(c);
    },
  },
];

export const KITS_STUDIO = buildStudio({ prefix: "nxk", base, styles, wrapClass: "absolute inset-0" });
