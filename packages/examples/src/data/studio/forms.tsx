import { buildStudio, ICON, pick, type StudioStyle } from "./core";

const base = `
.nxf { position: relative; box-sizing: border-box; width: 256px; padding: 12px 14px; border-radius: 18px; color: #e4e4e7; font-size: 12px; background: linear-gradient(165deg, #141418, #0a0a0c); border: 1px solid #232329; box-shadow: 0 24px 40px -24px #000; transform: perspective(900px) rotateX(0deg); transition: transform .7s cubic-bezier(.16,1,.3,1), box-shadow .7s; }
.nxf *, .nxf *::before, .nxf *::after { box-sizing: border-box; }
.nxf:hover, .nxf:focus-within, .group:hover .nxf { transform: perspective(900px) rotateX(7deg) translateY(-3px); box-shadow: 0 30px 50px -26px var(--a); }
.nxf h3 { margin: 0; line-height: 1.25; font-size: 13px; font-weight: 700; color: #fafafa; }
.nxf p { margin: 2px 0 7px; color: #71717a; font-size: 11px; }
.nxf input, .nxf textarea { display: block; width: 100%; padding: 6px 10px; border-radius: 10px; border: 1px solid #27272a; background: #0c0c0f; color: #fafafa; font: inherit; outline: none; resize: none; transition: border-color .25s, box-shadow .25s; }
.nxf input::placeholder, .nxf textarea::placeholder { color: #52525b; }
.nxf input:focus, .nxf textarea:focus { border-color: var(--a); box-shadow: 0 0 0 3px color-mix(in oklab, var(--a) 20%, transparent); }
.nxf input + input, .nxf input + textarea, .nxf .nxf-row + input { margin-top: 6px; }
.nxf .nxf-go { display: block; width: 100%; margin-top: 7px; padding: 7px; border: 0; border-radius: 10px; font-family: inherit; font-size: 12px; font-weight: 700; color: var(--ink); background: linear-gradient(135deg, var(--a), var(--b)); box-shadow: 0 3px 0 color-mix(in oklab, var(--a) 45%, #000), 0 10px 18px -10px var(--a); cursor: pointer; transition: transform .15s, box-shadow .15s; }
.nxf .nxf-go:hover { transform: translateY(-1px); }
.nxf .nxf-go:active { transform: translateY(2px); box-shadow: 0 1px 0 color-mix(in oklab, var(--a) 45%, #000); }
`;

const form = (cls: string, vars: string, body: string) => `<form class="nxf ${cls}" style="${vars}" onsubmit="return false">${body}</form>`;

const styles: StudioStyle[] = [
  {
    key: "signin",
    name: "Glass Sign In",
    css: `
.nxf-signin { background: linear-gradient(160deg, rgba(255,255,255,.07), rgba(255,255,255,.02)); border-color: rgba(255,255,255,.1); backdrop-filter: blur(14px); }
.nxf-signin::before { content: ""; position: absolute; right: -30px; top: -30px; width: 110px; height: 110px; border-radius: 999px; background: radial-gradient(circle, color-mix(in oklab, var(--a) 55%, transparent), transparent 70%); pointer-events: none; }
.nxf-signin input { background: rgba(0,0,0,.35); }
`,
    html: ({ vars, v }) => form("nxf-signin", vars, `<h3>${pick(["Welcome back", "Sign in", "Log in to Novix"], v)}</h3><div style="height:8px"></div><input type="email" aria-label="Email" placeholder="you@company.com" /><input type="password" aria-label="Password" placeholder="Password" /><button type="submit" class="nxf-go">Sign in</button>`),
  },
  {
    key: "news",
    name: "Newsletter Strip",
    css: `
.nxf-news .nxf-row { display: flex; gap: 6px; }
.nxf-news .nxf-row input { flex: 1; min-width: 0; }
.nxf-news .nxf-row .nxf-go { width: auto; margin: 0; padding: 8px 12px; }
.nxf-news .nxf-icon { display: grid; place-items: center; width: 30px; height: 30px; margin-bottom: 6px; border-radius: 10px; color: var(--ink); background: linear-gradient(135deg, var(--a), var(--b)); box-shadow: 0 10px 18px -8px var(--a); animation: nxf-bob 3s ease-in-out infinite; }
.nxf-news .nxf-icon svg { width: 15px; height: 15px; }
.nxf-news small { display: block; margin-top: 6px; color: #52525b; font-size: 10.5px; }
@keyframes nxf-bob { 50% { transform: translateY(-3px) rotate(-6deg); } }
`,
    html: ({ vars, v }) => form("nxf-news", vars, `<span class="nxf-icon">${ICON.sparkle}</span><h3>${pick(["The Novix Weekly", "Product updates", "Design drops"], v)}</h3><p>Fresh components, once a week.</p><div class="nxf-row"><input type="email" aria-label="Email" placeholder="Email" /><button type="submit" class="nxf-go">Join</button></div><small>No spam. Unsubscribe anytime.</small>`),
  },
  {
    key: "otp",
    name: "OTP Verify",
    css: `
.nxf-otp .nxf-code { display: flex; gap: 5px; }
.nxf-otp .nxf-code input { width: 32px; height: 38px; padding: 0; text-align: center; font-size: 16px; font-weight: 700; border-radius: 10px; box-shadow: 0 3px 0 #050507; }
.nxf-otp .nxf-code input + input { margin-top: 0; }
.nxf-otp .nxf-code input:not(:placeholder-shown) { border-color: color-mix(in oklab, var(--a) 60%, transparent); color: var(--c); }
.nxf-otp .nxf-code input.nxf-cur { border-color: var(--a); animation: nxf-caret 1s steps(2) infinite; }
@keyframes nxf-caret { 50% { box-shadow: 0 3px 0 #050507, 0 0 0 3px color-mix(in oklab, var(--a) 25%, transparent); } }
`,
    html: ({ vars, v }) => {
      const digits = String(482913 + v * 7919).slice(0, 4).split("");
      const boxes = [0, 1, 2, 3, 4, 5].map((i) => `<input inputmode="numeric" maxlength="1" aria-label="Digit ${i + 1}" placeholder=" "${i < 4 ? ` value="${digits[i]}"` : ""}${i === 4 ? ' class="nxf-cur"' : ""} />`).join("");
      return form("nxf-otp", vars, `<h3>Check your inbox</h3><p>We sent a 6-digit code to m•••@novix.dev</p><div class="nxf-code">${boxes}</div><button type="submit" class="nxf-go">Confirm</button>`);
    },
  },
  {
    key: "message",
    name: "Quick Message",
    css: `
.nxf-message textarea { height: 50px; }
.nxf-message .nxf-foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 8px; }
.nxf-message .nxf-foot small { color: #52525b; font-size: 10.5px; }
.nxf-message .nxf-foot .nxf-go { width: auto; margin: 0; padding: 8px 16px; display: inline-flex; align-items: center; gap: 6px; }
.nxf-message .nxf-go svg { width: 13px; height: 13px; transition: transform .3s; }
.nxf-message .nxf-go:hover svg { transform: translateX(3px); }
`,
    html: ({ vars, v }) => form("nxf-message", vars, `<h3>${pick(["Talk to sales", "Send feedback", "Contact us"], v)}</h3><p>We usually reply within an hour.</p><textarea aria-label="Message" placeholder="How can we help?"></textarea><div class="nxf-foot"><small>⌘ + Enter to send</small><button type="submit" class="nxf-go">Send ${ICON.arrow}</button></div>`),
  },
  {
    key: "emoji",
    name: "Emoji Feedback",
    css: `
.nxf-emoji .nxf-faces { display: flex; justify-content: space-between; }
.nxf-emoji label { position: relative; cursor: pointer; }
.nxf-emoji label input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.nxf-emoji label span { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 12px; font-size: 20px; background: #111114; border: 1px solid #27272a; filter: grayscale(1); opacity: .6; transition: all .4s cubic-bezier(.34,1.56,.64,1); }
.nxf-emoji label:hover span { filter: none; opacity: 1; transform: translateY(-2px); }
.nxf-emoji label input:checked + span { filter: none; opacity: 1; border-color: var(--a); background: color-mix(in oklab, var(--a) 16%, #111114); transform: perspective(300px) rotateX(16deg) translateY(-5px) scale(1.1); box-shadow: 0 12px 18px -10px var(--a); }
.nxf-emoji label input:focus-visible + span { outline: 2px solid var(--c); outline-offset: 2px; }
`,
    html: ({ vars, v, uid }) => {
      const faces = ["😡", "😕", "😐", "🙂", "😍"].map((e, i) => `<label><input type="radio" name="${uid}" aria-label="Rating ${i + 1}"${i === 3 + (v % 2) ? " checked" : ""} /><span>${e}</span></label>`).join("");
      return form("nxf-emoji", vars, `<h3>${pick(["How was your demo?", "Rate this article", "How did we do?"], v)}</h3><p>Your feedback shapes the roadmap.</p><div class="nxf-faces">${faces}</div><button type="submit" class="nxf-go">Submit</button>`);
    },
  },
  {
    key: "pay",
    name: "Card Payment",
    css: `
.nxf-pay .nxf-card { position: relative; }
.nxf-pay .nxf-card input { padding-right: 44px; letter-spacing: .08em; }
.nxf-pay .nxf-brand { position: absolute; right: 10px; top: 50%; display: flex; transform: translateY(-50%); }
.nxf-pay .nxf-brand i { width: 14px; height: 14px; border-radius: 999px; background: var(--a); }
.nxf-pay .nxf-brand i + i { margin-left: -6px; background: var(--c); mix-blend-mode: screen; }
.nxf-pay .nxf-row { display: flex; gap: 6px; margin-top: 5px; }
.nxf-pay .nxf-row input { flex: 1; min-width: 0; }
.nxf-pay .nxf-go { display: flex; align-items: center; justify-content: center; gap: 6px; }
.nxf-pay .nxf-go svg { width: 13px; height: 13px; }
`,
    html: ({ vars, v }) => form("nxf-pay", vars, `<h3 style="margin-bottom:6px">${pick(["Pro plan", "Team plan", "Lifetime license"], v)} · card</h3><div class="nxf-card"><input type="text" inputmode="numeric" aria-label="Card number" placeholder="4242 4242 4242 4242" /><span class="nxf-brand"><i></i><i></i></span></div><div class="nxf-row"><input type="text" aria-label="Expiry" placeholder="MM / YY" /><input type="text" aria-label="CVC" placeholder="CVC" /></div><button type="submit" class="nxf-go">${ICON.lock} Pay $${pick([19, 49, 99, 249], v)}</button>`),
  },
  {
    key: "filter",
    name: "Search Filters",
    css: `
.nxf-filter h3 { margin-bottom: 2px; }
.nxf-filter .nxf-chips { display: flex; flex-wrap: nowrap; gap: 5px; margin-top: 7px; }
.nxf-filter .nxf-chips label { cursor: pointer; }
.nxf-filter .nxf-chips input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.nxf-filter .nxf-chips span { display: block; padding: 5px 10px; border-radius: 999px; font-size: 11px; color: #a1a1aa; border: 1px solid #27272a; transition: all .3s cubic-bezier(.34,1.56,.64,1); }
.nxf-filter .nxf-chips input:checked + span { color: #0a0a0a; font-weight: 600; border-color: transparent; background: linear-gradient(135deg, var(--c), var(--a)); transform: translateY(-1px); }
.nxf-filter .nxf-range { display: flex; align-items: center; gap: 8px; margin-top: 8px; color: #71717a; font-size: 11px; }
.nxf-filter input[type="range"] { flex: 1; padding: 0; border: 0; background: none; accent-color: var(--a); box-shadow: none; }
`,
    html: ({ vars, v }) => {
      const chips = pick([["Remote", "Full-time", "Senior"], ["4★+", "On sale", "New in"], ["React", "Vue", "Svelte"]], v)
        .map((c, i) => `<label><input type="checkbox"${i % 2 === 0 ? " checked" : ""} /><span>${c}</span></label>`)
        .join("");
      return form("nxf-filter", vars, `<h3>Filters</h3><div class="nxf-chips">${chips}</div><div class="nxf-range"><span>$0</span><input type="range" aria-label="Max price" min="0" max="100" value="${40 + (v % 6) * 10}" /><span>$500</span></div><button type="submit" class="nxf-go">Apply filters</button>`);
    },
  },
  {
    key: "steps",
    name: "Stepper Sign Up",
    css: `
.nxf-steps .nxf-track { position: relative; display: flex; justify-content: space-between; margin: 2px 0 10px; }
.nxf-steps .nxf-track::before { content: ""; position: absolute; left: 10px; right: 10px; top: 50%; height: 2px; background: #27272a; }
.nxf-steps .nxf-track::after { content: ""; position: absolute; left: 10px; top: 50%; width: 50%; height: 2px; background: linear-gradient(90deg, var(--a), var(--b)); box-shadow: 0 0 8px var(--a); }
.nxf-steps .nxf-track i { position: relative; z-index: 1; display: grid; place-items: center; width: 22px; height: 22px; border-radius: 999px; font-size: 10px; font-style: normal; font-weight: 800; color: #71717a; background: #18181b; border: 2px solid #27272a; }
.nxf-steps .nxf-track i.done { color: var(--ink); border-color: transparent; background: var(--a); }
.nxf-steps .nxf-track i.now { color: var(--c); border-color: var(--a); box-shadow: 0 0 0 4px color-mix(in oklab, var(--a) 22%, transparent); animation: nxf-ping 1.8s ease-in-out infinite; }
@keyframes nxf-ping { 50% { box-shadow: 0 0 0 7px color-mix(in oklab, var(--a) 8%, transparent); } }
`,
    html: ({ vars, v }) => form("nxf-steps", vars, `<h3 style="margin-bottom:8px">Step 2 of 3 · ${pick(["Name your team", "Pick a URL", "Invite people"], v)}</h3><div class="nxf-track"><i class="done">✓</i><i class="now">2</i><i>3</i></div><input type="text" aria-label="Workspace" placeholder="${pick(["acme-studio", "orbit-labs", "halo-team"], v)}" /><button type="submit" class="nxf-go">Continue</button>`),
  },
  {
    key: "reset",
    name: "Reset Password",
    css: `
.nxf-reset { text-align: center; }
.nxf-reset .nxf-lock { display: grid; place-items: center; width: 32px; height: 32px; margin: 0 auto 6px; border-radius: 11px; color: var(--ink); background: linear-gradient(135deg, var(--a), var(--b)); box-shadow: 0 14px 22px -10px var(--a), inset 0 1px 0 rgba(255,255,255,.3); animation: nxf-float 3.5s ease-in-out infinite; }
.nxf-reset .nxf-lock svg { width: 16px; height: 16px; }
@keyframes nxf-float { 50% { transform: perspective(300px) rotateY(20deg) translateY(-4px); } }
`,
    html: ({ vars }) => form("nxf-reset", vars, `<span class="nxf-lock">${ICON.lock}</span><h3 style="margin-bottom:8px">Forgot password?</h3><input type="email" aria-label="Email" placeholder="you@company.com" /><button type="submit" class="nxf-go">Send link</button>`),
  },
  {
    key: "prefs",
    name: "Preference Toggles",
    css: `
.nxf-prefs h3 { margin-bottom: 4px; }
.nxf-prefs .nxf-note { display: block; margin-top: 5px; color: #52525b; font-size: 10.5px; }
.nxf-prefs .nxf-opt { display: flex; align-items: center; justify-content: space-between; padding: 5px 0; border-bottom: 1px solid #1c1c21; cursor: pointer; }
.nxf-prefs .nxf-opt b { font-weight: 500; }
.nxf-prefs .nxf-opt input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.nxf-prefs .nxf-sw { position: relative; width: 34px; height: 20px; border-radius: 999px; background: #27272a; transition: background .3s; }
.nxf-prefs .nxf-sw::after { content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 999px; background: #fafafa; box-shadow: 0 2px 4px rgba(0,0,0,.4); transition: transform .35s cubic-bezier(.34,1.56,.64,1); }
.nxf-prefs .nxf-opt input:checked + .nxf-sw { background: linear-gradient(90deg, var(--a), var(--b)); }
.nxf-prefs .nxf-opt input:checked + .nxf-sw::after { transform: translateX(14px); }
.nxf-prefs .nxf-opt input:focus-visible + .nxf-sw { outline: 2px solid var(--c); outline-offset: 2px; }
`,
    html: ({ vars, v }) => {
      const opts = pick([["Email alerts", "Push notifications", "Weekly report"], ["Auto-play video", "Reduce motion", "High contrast"], ["Public profile", "Show activity", "Allow DMs"]], v)
        .map((o, i) => `<label class="nxf-opt"><b>${o}</b><input type="checkbox" role="switch"${(i + v) % 3 !== 2 ? " checked" : ""} /><span class="nxf-sw"></span></label>`)
        .join("");
      return form("nxf-prefs", vars, `<h3>Preferences</h3>${opts}<small class="nxf-note">Changes save automatically</small>`);
    },
  },
];

export const FORMS_STUDIO = buildStudio({ prefix: "nxf", base, styles });
