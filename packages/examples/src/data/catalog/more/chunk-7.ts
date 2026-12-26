import type { CatalogVariant } from "../types";

/* Three extra variants per component (chunk 7). Element ids must start with "mv7-". */
export const MORE_7: Record<string, CatalogVariant[]> = {
  "hero-sections": [
    {
      name: "Editorial launch",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<div class="border-b border-border pb-6 text-sm font-medium">Fieldnotes <span class="ml-3 text-muted-foreground">A home for thoughtful teams</span></div>
<div class="grid gap-10 py-12 @lg:grid-cols-[2fr_1fr]">
<div><p class="text-xs font-semibold uppercase tracking-widest text-accent">Introducing Fieldnotes</p>
<h2 class="mt-3 text-3xl font-semibold tracking-tight @lg:text-5xl">Make room for your next big idea.</h2>
<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Capture the spark, connect the context, and turn a promising thought into work worth sharing.</p>
<div class="mt-8 flex flex-wrap gap-3"><a href="/signup" class="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Create your notebook</a><a href="/about" class="inline-flex items-center justify-center rounded-lg border border-border bg-background text-foreground px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Explore the story</a></div></div>
<aside class="self-end border-l border-border pl-6"><p class="text-5xl font-semibold tracking-tight">01—</p><p class="mt-5 text-lg font-medium">Start with a little clarity.</p><p class="mt-2 text-sm leading-6 text-muted-foreground">Notes, research, and decisions. Connected from the very first page.</p></aside>
</div>
<div class="grid gap-4 @md:grid-cols-3"><p class="text-sm text-muted-foreground">No credit card required</p><p class="text-sm text-muted-foreground">Your ideas stay yours</p><p class="text-sm text-muted-foreground">Ready in two minutes</p></div>
</div>
</section>`,
    },
    {
      name: "Developer quickstart",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<div class="grid items-center gap-12 @lg:grid-cols-2">
<div><p class="text-xs font-semibold uppercase tracking-widest text-accent">Relay API / v2.4</p>
<h2 class="mt-3 text-3xl font-semibold tracking-tight @lg:text-5xl">Ship the experience. Skip the plumbing.</h2>
<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Reliable event delivery, built-in retries, and clear observability. Your next integration starts with one request.</p><div class="mt-8 flex flex-wrap gap-3"><a href="/signup" class="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Get an API key</a><a href="/docs" class="inline-flex items-center justify-center rounded-lg border border-border bg-background text-foreground px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Read the docs</a></div><p class="mt-5 text-xs text-muted-foreground">10,000 events free every month. No card required.</p></div>
<div class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)] transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><div class="flex justify-between border-b border-border pb-4 text-xs text-muted-foreground"><span>Quickstart · Terminal</span><span>cURL</span></div><pre class="mt-6 overflow-x-auto text-sm leading-8"><code>curl https://api.relay.dev/v2/events
  --header 'Authorization: Bearer YOUR_KEY'
  --data 'event=customer.created'</code></pre><div class="mt-8 rounded-xl border border-success/20 bg-success/10 p-4"><p class="text-sm font-medium text-success">202 · Event accepted</p><p class="mt-2 font-mono text-xs text-muted-foreground">Delivered in 142 ms · eu-west-1</p></div><p class="mt-5 text-xs text-muted-foreground">An illustrative request. Your credentials never appear in logs.</p></div></div>
</div>
</section>`,
    },
    {
      name: "Workshop invitation",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<div class="rounded-3xl border border-border bg-surface p-7 @lg:p-12"><div class="flex flex-wrap items-center justify-between gap-4 text-sm"><span class="font-semibold">FORMAT / Live sessions</span><span class="rounded-full border border-border px-3 py-1 text-muted-foreground">October 22 · 10 AM PT</span></div><div class="mt-12 grid gap-10 @lg:grid-cols-[3fr_2fr]"><div><p class="text-xs font-semibold uppercase tracking-widest text-accent">A practical design workshop</p>
<h2 class="mt-3 text-3xl font-semibold tracking-tight @lg:text-5xl">From messy brief to meaningful product.</h2>
<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Join a working session with the people turning complex problems into simple, useful experiences.</p><div class="mt-8"><a href="/events/design-workshop" class="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Reserve your seat</a></div></div><div class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)] transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><p class="text-xs uppercase tracking-widest text-muted-foreground">Your host</p><div class="mt-6 flex size-16 items-center justify-center rounded-2xl bg-accent/10 text-xl font-semibold text-accent">AL</div><h3 class="mt-5 text-xl font-semibold">Amara Lewis</h3><p class="mt-1 text-sm text-muted-foreground">Principal designer, Format</p><p class="mt-6 border-t border-border pt-5 text-sm leading-6">45 minutes of real process.<br>15 minutes for your questions.<br>One fresh way to approach your work.</p></div></div></div>
</div>
</section>`,
    },
  ],
  "feature-sections": [
    {
      name: "Connected workflow rail",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<p class="text-xs font-semibold uppercase tracking-widest text-accent">From intake to impact</p>
<h2 class="mt-3 text-3xl font-semibold tracking-tight @lg:text-5xl">A workflow with no loose ends.</h2>
<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Keep the next step clear, even when the work gets complicated.</p><ol class="mt-10 grid gap-6 @lg:grid-cols-3"><li class="border-t border-border pt-6"><span class="text-sm font-semibold text-accent">01</span><h3 class="mt-4 text-xl font-semibold">Collect the context</h3><p class="mt-3 text-sm leading-6 text-muted-foreground">Bring requests from email and forms into one prioritized queue.</p></li><li class="border-t border-border pt-6"><span class="text-sm font-semibold text-accent">02</span><h3 class="mt-4 text-xl font-semibold">Give every task an owner</h3><p class="mt-3 text-sm leading-6 text-muted-foreground">Set clear responsibilities and keep handoffs moving without extra meetings.</p></li><li class="border-t border-border pt-6"><span class="text-sm font-semibold text-accent">03</span><h3 class="mt-4 text-xl font-semibold">Close the loop</h3><p class="mt-3 text-sm leading-6 text-muted-foreground">Share outcomes with the people who asked, automatically.</p></li></ol><div class="mt-10"><a href="/features/workflows" class="inline-flex items-center justify-center rounded-lg border border-border bg-background text-foreground px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Explore workflows</a></div>
</div>
</section>`,
    },
    {
      name: "Permission control room",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<div class="grid gap-10 @lg:grid-cols-2"><div><p class="text-xs font-semibold uppercase tracking-widest text-accent">Trust by design</p>
<h2 class="mt-3 text-3xl font-semibold tracking-tight @lg:text-5xl">The right access. Nothing more.</h2>
<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Give every team room to work while keeping sensitive information exactly where it belongs.</p><ul class="mt-6 space-y-4 text-sm"><li>✓ Role-based permissions for every workspace</li><li>✓ Expiring guest access for external partners</li><li>✓ A searchable history of every change</li></ul><div class="mt-8"><a href="/security" class="inline-flex items-center justify-center rounded-lg border border-border bg-background text-foreground px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Explore security</a></div></div><div class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)] transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><h3 class="font-semibold">Workspace access</h3><p class="mt-1 text-xs text-muted-foreground">Brand studio · 3 permission groups</p><dl class="mt-6 divide-y divide-border"><div class="flex justify-between gap-4 py-4"><dt>Administrators</dt><dd class="text-sm text-muted-foreground">Full access</dd></div><div class="flex justify-between gap-4 py-4"><dt>Design team</dt><dd class="text-sm text-muted-foreground">Can edit</dd></div><div class="flex justify-between gap-4 py-4"><dt>Partners</dt><dd class="text-sm text-muted-foreground">Can comment</dd></div></dl><p class="mt-5 rounded-lg bg-success/10 p-3 text-xs text-success">All access changes are recorded in the audit log.</p></div></div>
</div>
</section>`,
    },
    {
      name: "Search result spotlight",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<div class="mx-auto max-w-3xl"><p class="text-xs font-semibold uppercase tracking-widest text-accent">Find your thread</p>
<h2 class="mt-3 text-3xl font-semibold tracking-tight @lg:text-5xl">Answers, not another search party.</h2>
<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Search across decisions, files, and conversations without losing the context that makes them useful.</p><div class="mt-8 rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)] transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><p class="rounded-lg border border-input bg-background p-4 text-sm">⌕ <span class="ml-2">Why did we update onboarding?</span></p><article class="mt-5 border-l-2 border-accent pl-4"><p class="text-xs text-accent">Decision · Product experience</p><h3 class="mt-2 font-semibold">A shorter path to the first win</h3><p class="mt-2 text-sm leading-6 text-muted-foreground">Research showed new teams needed one clear starting point, not a checklist of twelve tasks.</p><p class="mt-4 text-xs text-muted-foreground">Updated by Elena Park · 2 hours ago</p></article></div><div class="mt-6 flex flex-wrap gap-6 text-sm text-muted-foreground"><span>Permission-aware results</span><span>Natural-language search</span><span>Sources always included</span></div></div>
</div>
</section>`,
    },
  ],
  "pricing-sections": [
    {
      name: "One plan manifesto",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<div class="grid items-center gap-10 @lg:grid-cols-2"><div><p class="text-xs font-semibold uppercase tracking-widest text-accent">Keep it simple</p>
<h2 class="mt-3 text-3xl font-semibold tracking-tight @lg:text-5xl">One plan. Your whole team.</h2>
<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">No feature gates or seat-count spreadsheets. A single workspace subscription for teams of up to 25.</p><p class="mt-6 text-sm text-muted-foreground">Monthly billing in USD. Cancel any time.</p></div><article class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)] transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><h3 class="text-xl font-semibold">Studio</h3><p class="mt-5 text-5xl font-semibold">$149<span class="text-base font-normal text-muted-foreground"> / month</span></p><ul class="my-8 space-y-3 text-sm"><li>✓ Up to 25 collaborators</li><li>✓ Unlimited projects and shared documents</li><li>✓ 100 GB of secure storage</li><li>✓ Priority email support</li></ul><a href="/signup" class="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Start your 14-day trial</a><p class="mt-4 text-xs text-muted-foreground">No credit card needed to try it.</p></article></div>
</div>
</section>`,
    },
    {
      name: "Metered event pricing",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<p class="text-xs font-semibold uppercase tracking-widest text-accent">Pay for what moves</p>
<h2 class="mt-3 text-3xl font-semibold tracking-tight @lg:text-5xl">A fair price for every event.</h2>
<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">One predictable platform fee, with usage that scales alongside your application.</p><div class="mt-10 grid gap-6 @lg:grid-cols-[2fr_1fr]"><div class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)] transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><h3 class="text-lg font-semibold">Monthly usage rates</h3><dl class="mt-5 divide-y divide-border"><div class="flex justify-between gap-4 py-4"><dt>First 10,000 events</dt><dd class="font-medium">Included</dd></div><div class="flex justify-between gap-4 py-4"><dt>Next 990,000 events</dt><dd class="font-medium">$0.80 / 1,000</dd></div><div class="flex justify-between gap-4 py-4"><dt>Above 1 million</dt><dd class="font-medium">$0.50 / 1,000</dd></div></dl><p class="mt-4 text-xs text-muted-foreground">USD · Usage resets monthly · No charge for failed deliveries</p></div><aside class="rounded-2xl bg-accent/10 p-6"><p class="text-sm font-medium">Example monthly bill</p><p class="mt-5 text-4xl font-semibold">$51</p><p class="mt-2 text-sm text-muted-foreground">50,000 delivered events</p><p class="my-6 border-t border-border pt-5 text-sm leading-6">$19 platform fee<br>+ $32 event usage</p><a href="/signup" class="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Build with Relay</a></aside></div>
</div>
</section>`,
    },
    {
      name: "Open source and managed",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<p class="text-xs font-semibold uppercase tracking-widest text-accent">Your infrastructure, your choice</p>
<h2 class="mt-3 text-3xl font-semibold tracking-tight @lg:text-5xl">Run it yourself. Or leave it to us.</h2>
<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">The same open foundation, with the level of support your team needs.</p><div class="mt-10 grid gap-5 @lg:grid-cols-2"><article class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)] transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><p class="text-xs uppercase tracking-widest text-accent">For builders</p><h3 class="mt-3 text-2xl font-semibold">Community</h3><p class="mt-4 text-4xl font-semibold">$0</p><p class="mt-3 text-sm leading-6 text-muted-foreground">Self-host on your own infrastructure. Your hosting costs apply.</p><ul class="my-7 space-y-3 text-sm"><li>✓ Apache 2.0 license</li><li>✓ Unlimited local projects</li><li>✓ Community discussions</li></ul><a href="https://github.com" class="inline-flex items-center justify-center rounded-lg border border-border bg-background text-foreground px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">View the repository</a></article><article class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)] transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><p class="text-xs uppercase tracking-widest text-accent">For growing teams</p><h3 class="mt-3 text-2xl font-semibold">Managed cloud</h3><p class="mt-4 text-4xl font-semibold">$79 / month</p><p class="mt-3 text-sm leading-6 text-muted-foreground">We handle hosting, upgrades, and backups. Billed monthly in USD.</p><ul class="my-7 space-y-3 text-sm"><li>✓ 10 team members included</li><li>✓ Daily automated backups</li><li>✓ Email support within one business day</li></ul><a href="/signup" class="inline-flex items-center justify-center rounded-lg border border-border bg-background text-foreground px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Try managed cloud</a></article></div>
</div>
</section>`,
    },
  ],
  "cta-sections": [
    {
      name: "Migration concierge",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<div class="grid items-center gap-8 border-y border-border py-10 @lg:grid-cols-[2fr_1fr]"><div><p class="text-xs font-semibold uppercase tracking-widest text-accent">A fresh start, without the friction</p>
<h2 class="mt-3 text-3xl font-semibold tracking-tight @lg:text-5xl">Bring your work. We’ll handle the move.</h2>
<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Our onboarding team will help import your projects, map your workflows, and get everyone settled in.</p></div><div class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)] transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><p class="text-sm font-semibold">Your migration includes</p><ul class="my-5 space-y-3 text-sm text-muted-foreground"><li>✓ A dedicated onboarding session</li><li>✓ Data import and validation</li><li>✓ A launch plan for your team</li></ul><a href="/contact/migration" class="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Plan your migration</a></div></div>
</div>
</section>`,
    },
    {
      name: "Research report download",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<div class="grid gap-8 rounded-2xl bg-surface p-8 @lg:grid-cols-[1fr_2fr]"><div class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)] transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><p class="text-xs uppercase tracking-widest text-accent">Fieldnotes research</p><p class="my-8 text-3xl font-semibold leading-tight">The state of<br>focused work.</p><p class="border-t border-border pt-4 text-xs text-muted-foreground">2025 report · 32 pages</p></div><div class="self-center"><p class="text-xs font-semibold uppercase tracking-widest text-accent">Read the research</p>
<h2 class="mt-3 text-3xl font-semibold tracking-tight @lg:text-5xl">Less noise. More meaningful progress.</h2>
<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">What 1,200 team leaders taught us about protecting attention in a connected workplace.</p><div class="mt-7"><a href="/reports/focused-work" class="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Read the free report</a></div><p class="mt-4 text-xs text-muted-foreground">Open access. No email required.</p></div></div>
</div>
</section>`,
    },
    {
      name: "Office hours reservation",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<div class="flex flex-col gap-8 border-l-4 border-accent bg-accent/5 p-8 @lg:flex-row @lg:items-center @lg:justify-between"><div><p class="text-xs font-semibold uppercase tracking-widest text-accent">Live office hours</p><h2 class="mt-3 text-2xl font-semibold tracking-tight">A real conversation about your workflow.</h2><p class="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">Bring your toughest process question. Leave with a practical next step from our solutions team.</p><p class="mt-4 text-xs text-muted-foreground">Every Thursday · 20-minute sessions · Free for everyone</p></div><div class="shrink-0"><a href="/office-hours" class="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Find a time</a></div></div>
</div>
</section>`,
    },
  ],
  "faq-sections": [
    {
      name: "Implementation field guide",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<div class="grid gap-10 @lg:grid-cols-[1fr_2fr]"><div><p class="text-xs font-semibold uppercase tracking-widest text-accent">Getting started</p>
<h2 class="mt-3 text-3xl font-semibold tracking-tight @lg:text-5xl">Getting your team settled</h2>
<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">A practical guide to the first few steps.</p><div class="mt-6"><a href="/contact/onboarding" class="inline-flex items-center justify-center rounded-lg border border-border bg-background text-foreground px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Talk to onboarding</a></div></div><dl class="space-y-7"><div class="border-b border-border pb-6"><dt class="font-semibold"><span class="mr-3 text-accent">01</span>What happens in the first week?</dt><dd class="mt-3 text-sm leading-6 text-muted-foreground">We help you import one active project, invite your core team, and choose a simple shared workflow.</dd></div><div class="border-b border-border pb-6"><dt class="font-semibold"><span class="mr-3 text-accent">02</span>Can we bring our existing documents?</dt><dd class="mt-3 text-sm leading-6 text-muted-foreground">Yes. Import Markdown, CSV, and text files, or ask our onboarding team about a supported migration.</dd></div><div class="border-b border-border pb-6"><dt class="font-semibold"><span class="mr-3 text-accent">03</span>Who should attend onboarding?</dt><dd class="mt-3 text-sm leading-6 text-muted-foreground">Your workspace owner and one person from each team are a great starting point.</dd></div></dl></div>
</div>
</section>`,
    },
    {
      name: "Billing handbook",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<p class="text-xs font-semibold uppercase tracking-widest text-accent">Straightforward answers</p>
<h2 class="mt-3 text-3xl font-semibold tracking-tight @lg:text-5xl">A little clarity about billing</h2>
<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Know what to expect before you choose a plan.</p><div class="mt-8 space-y-3"><details class="group rounded-xl border border-border bg-surface p-5" open><summary class="cursor-pointer rounded-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">When will we be charged?</summary><p class="mt-4 max-w-3xl text-sm leading-6 text-muted-foreground">Your first payment is collected when your trial ends and you choose a paid plan. Trials do not require a card.</p></details><details class="group rounded-xl border border-border bg-surface p-5"><summary class="cursor-pointer rounded-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">What happens if we add more seats?</summary><p class="mt-4 max-w-3xl text-sm leading-6 text-muted-foreground">Additional seats are prorated for the rest of your billing period. You can review the amount before confirming.</p></details><details class="group rounded-xl border border-border bg-surface p-5"><summary class="cursor-pointer rounded-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Where can I find invoices?</summary><p class="mt-4 max-w-3xl text-sm leading-6 text-muted-foreground">Workspace owners can download invoices from Settings, then Billing. Each invoice includes your billing details.</p></details></div>
</div>
</section>`,
    },
    {
      name: "Data ownership notes",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<div class="mx-auto max-w-3xl"><p class="text-xs font-semibold uppercase tracking-widest text-accent">Trust center</p>
<h2 class="mt-3 text-3xl font-semibold tracking-tight @lg:text-5xl">Your information stays yours</h2>
<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Clear answers about access, portability, and leaving on your terms.</p><dl class="mt-10 border-l border-border pl-6"><div class="mb-8"><dt class="text-lg font-semibold">Can we export our workspace?</dt><dd class="mt-3 text-sm leading-6 text-muted-foreground">Workspace owners can export documents and project data from Settings. Exports use Markdown and CSV formats.</dd></div><div class="mb-8"><dt class="text-lg font-semibold">How do you handle backups?</dt><dd class="mt-3 text-sm leading-6 text-muted-foreground">Managed workspaces are backed up daily. Backup retention depends on your plan and is listed in your agreement.</dd></div><div class="mb-8"><dt class="text-lg font-semibold">What happens when we leave?</dt><dd class="mt-3 text-sm leading-6 text-muted-foreground">Export your work before closing your account. Our support team can explain the deletion timeline for your workspace.</dd></div></dl><a href="/legal/data" class="inline-flex items-center justify-center rounded-lg border border-border bg-background text-foreground px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Read our data policy</a></div>
</div>
</section>`,
    },
  ],
  "testimonial-sections": [
    {
      name: "Customer outcome story",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<div class="grid overflow-hidden rounded-2xl border border-border @lg:grid-cols-[1fr_2fr]"><div class="bg-accent/10 p-8"><p class="text-lg font-semibold">Northstar Studio</p><p class="mt-12 text-6xl font-semibold tracking-tight">32%</p><p class="mt-3 text-sm text-muted-foreground">less time spent in status meetings</p><p class="mt-8 text-xs text-muted-foreground">Customer-reported result over 90 days.</p></div><figure class="p-8 @lg:p-12"><blockquote class="text-2xl font-medium leading-relaxed tracking-tight">“Our Monday meeting used to be a recap. Now everyone arrives with context, and we spend that time making decisions.”</blockquote><figcaption class="mt-8 text-sm"><span class="font-semibold">Sofia Chen</span><span class="mt-1 block text-muted-foreground">Head of Operations, Northstar Studio</span></figcaption><div class="mt-7"><a href="/customers/northstar" class="inline-flex items-center justify-center rounded-lg border border-border bg-background text-foreground px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Read Northstar’s story</a></div></figure></div>
</div>
</section>`,
    },
    {
      name: "Conversation excerpt",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<div class="mx-auto max-w-3xl"><p class="text-xs font-semibold uppercase tracking-widest text-accent">In their own words</p>
<h2 class="mt-3 text-3xl font-semibold tracking-tight @lg:text-5xl">The small changes that made a big difference.</h2>
<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">An excerpt from our conversation with the team at Common Ground.</p><figure class="mt-8 rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)] transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><p class="text-xs font-semibold uppercase tracking-widest text-accent">We asked</p><p class="mt-3 text-lg font-medium">What feels different about your workday?</p><blockquote class="mt-6 border-l-2 border-border pl-5 text-xl leading-8">“I close my laptop knowing where things stand. That sounds simple, but for a distributed team of eighteen, it changed everything.”</blockquote><figcaption class="mt-6 flex items-center gap-3"><span class="flex size-10 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent">JM</span><span class="text-sm"><span class="block font-semibold">Jonah Miller</span><span class="text-muted-foreground">Co-founder, Common Ground</span></span></figcaption></figure></div>
</div>
</section>`,
    },
    {
      name: "Before and after journal",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<p class="text-xs font-semibold uppercase tracking-widest text-accent">Customer journal</p>
<h2 class="mt-3 text-3xl font-semibold tracking-tight @lg:text-5xl">From chasing updates to building momentum.</h2>
<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">How one small product team found a calmer rhythm.</p><div class="mt-8 grid gap-6 @lg:grid-cols-2"><div class="rounded-2xl border border-border p-6"><p class="text-xs uppercase tracking-widest text-muted-foreground">Before Fieldnotes</p><h3 class="mt-4 text-xl font-semibold">Context scattered across six tools.</h3><p class="mt-3 text-sm leading-6 text-muted-foreground">Decisions got buried in chat, and every handoff started with a search for the latest version.</p></div><figure class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)] transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><p class="text-xs uppercase tracking-widest text-accent">Three months later</p><blockquote class="mt-4 text-xl leading-8">“One place to pick up the thread. Our designers and engineers finally work from the same story.”</blockquote><figcaption class="mt-6 text-sm"><span class="font-semibold">Priya Nair</span><span class="block text-muted-foreground">Product Lead, Outline</span></figcaption></figure></div>
</div>
</section>`,
    },
  ],
  "logo-clouds": [
    {
      name: "Partner directory",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<div class="flex flex-wrap items-end justify-between gap-5"><p class="text-xs font-semibold uppercase tracking-widest text-accent">An open ecosystem</p>
<h2 class="mt-3 text-3xl font-semibold tracking-tight @lg:text-5xl">Better, together.</h2>
<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Built alongside teams who care about connected work.</p><a href="/partners" class="inline-flex items-center justify-center rounded-lg border border-border bg-background text-foreground px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Meet our partners</a></div><ul class="mt-8 divide-y divide-border border-y border-border"><li class="grid items-center gap-2 py-5 @md:grid-cols-[1fr_2fr]"><span class="text-xl font-semibold tracking-tight">Layers</span><span class="text-sm text-muted-foreground">Design systems and shared libraries</span></li><li class="grid items-center gap-2 py-5 @md:grid-cols-[1fr_2fr]"><span class="text-xl font-semibold tracking-tight">Quotient</span><span class="text-sm text-muted-foreground">Analytics and product intelligence</span></li><li class="grid items-center gap-2 py-5 @md:grid-cols-[1fr_2fr]"><span class="text-xl font-semibold tracking-tight">Sisyphus</span><span class="text-sm text-muted-foreground">Infrastructure for growing teams</span></li><li class="grid items-center gap-2 py-5 @md:grid-cols-[1fr_2fr]"><span class="text-xl font-semibold tracking-tight">Circooles</span><span class="text-sm text-muted-foreground">Customer conversations, connected</span></li></ul>
</div>
</section>`,
    },
    {
      name: "Community wordmark mosaic",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<div class="mx-auto max-w-4xl text-center"><p class="text-xs font-semibold uppercase tracking-widest text-accent">Good company to keep</p><h2 class="mt-3 text-2xl font-semibold tracking-tight">Independent teams. Shared ambition.</h2><div class="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border @lg:grid-cols-3"><div class="flex min-h-28 items-center justify-center bg-surface p-5 transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><span class="text-2xl font-semibold tracking-tight text-foreground">Layers</span></div><div class="flex min-h-28 items-center justify-center bg-surface p-5 transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><span class="text-lg font-semibold tracking-widest text-foreground">QUOTIENT</span></div><div class="flex min-h-28 items-center justify-center bg-surface p-5 transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><span class="font-serif text-2xl text-foreground">circooles</span></div><div class="flex min-h-28 items-center justify-center bg-surface p-5 transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><span class="text-2xl font-medium text-foreground">Sisyphus</span></div><div class="flex min-h-28 items-center justify-center bg-surface p-5 transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><span class="font-serif text-2xl italic text-foreground">Catalog</span></div><div class="flex min-h-28 items-center justify-center bg-surface p-5 transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><span class="text-xl font-semibold tracking-tight text-foreground">Nietzsche</span></div></div><p class="mt-5 text-xs text-muted-foreground">A few of the teams making room for better work.</p></div>
</div>
</section>`,
    },
    {
      name: "Ecosystem by discipline",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<p class="text-xs font-semibold uppercase tracking-widest text-accent">Across the whole team</p>
<h2 class="mt-3 text-3xl font-semibold tracking-tight @lg:text-5xl">One workspace. Many ways to make an impact.</h2>
<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">A shared foundation for the tools your specialists already love.</p><div class="mt-10 grid gap-8 @lg:grid-cols-3"><div class="border-t border-border pt-5"><h3 class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Design partners</h3><ul class="mt-5 space-y-5"><li class="rounded-lg p-2 text-2xl font-semibold tracking-tight transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Layers</li><li class="rounded-lg p-2 text-2xl font-semibold tracking-tight transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Catalog</li></ul></div><div class="border-t border-border pt-5"><h3 class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Engineering partners</h3><ul class="mt-5 space-y-5"><li class="rounded-lg p-2 text-2xl font-semibold tracking-tight transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Sisyphus</li><li class="rounded-lg p-2 text-2xl font-semibold tracking-tight transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Quotient</li></ul></div><div class="border-t border-border pt-5"><h3 class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Operations partners</h3><ul class="mt-5 space-y-5"><li class="rounded-lg p-2 text-2xl font-semibold tracking-tight transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Circooles</li><li class="rounded-lg p-2 text-2xl font-semibold tracking-tight transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Nietzsche</li></ul></div></div>
</div>
</section>`,
    },
  ],
  "metrics-sections": [
    {
      name: "Impact ledger",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<p class="text-xs font-semibold uppercase tracking-widest text-accent">A quarter in focus</p>
<h2 class="mt-3 text-3xl font-semibold tracking-tight @lg:text-5xl">Less coordination. More creation.</h2>
<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">A snapshot from our latest customer workflow study.</p><dl class="mt-10 divide-y divide-border border-y border-border"><div class="grid items-center gap-4 py-6 @lg:grid-cols-[1fr_2fr_1fr]"><dt class="text-sm font-medium">Time reclaimed</dt><dd class="text-4xl font-semibold tracking-tight">6.2 hrs</dd><dd class="text-sm text-muted-foreground">Per person, per week</dd></div><div class="grid items-center gap-4 py-6 @lg:grid-cols-[1fr_2fr_1fr]"><dt class="text-sm font-medium">Faster handoffs</dt><dd class="text-4xl font-semibold tracking-tight">28%</dd><dd class="text-sm text-muted-foreground">Compared with prior workflows</dd></div><div class="grid items-center gap-4 py-6 @lg:grid-cols-[1fr_2fr_1fr]"><dt class="text-sm font-medium">Team confidence</dt><dd class="text-4xl font-semibold tracking-tight">94%</dd><dd class="text-sm text-muted-foreground">Know their next priority</dd></div></dl><div class="mt-6 flex flex-wrap items-center justify-between gap-4"><p class="text-xs text-muted-foreground">Self-reported study · 240 teams · January–March 2025</p><a href="/research/methodology" class="inline-flex items-center justify-center rounded-lg border border-border bg-background text-foreground px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">Read the methodology</a></div>
</div>
</section>`,
    },
    {
      name: "Reliability pulse",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<div class="grid gap-10 @lg:grid-cols-[1fr_2fr]"><div><p class="text-xs font-semibold uppercase tracking-widest text-accent">Operational confidence</p>
<h2 class="mt-3 text-3xl font-semibold tracking-tight @lg:text-5xl">Quietly reliable. Every day.</h2>
<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">A live-service mindset, with a transparent record you can inspect.</p><div class="mt-6"><a href="/status" class="inline-flex items-center justify-center rounded-lg border border-border bg-background text-foreground px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">View status history</a></div></div><div class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)] transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><p class="text-sm font-medium text-success">● All systems operational</p><dl class="mt-8 grid grid-cols-2 gap-6"><div><dt class="text-xs text-muted-foreground">API uptime</dt><dd class="mt-2 text-3xl font-semibold">99.98%</dd></div><div><dt class="text-xs text-muted-foreground">Median response</dt><dd class="mt-2 text-3xl font-semibold">142 ms</dd></div></dl><div class="mt-8 flex gap-1" aria-label="Service availability: all 20 displayed days operational"><span class="h-10 flex-1 rounded-sm bg-success/30"></span><span class="h-10 flex-1 rounded-sm bg-success/30"></span><span class="h-10 flex-1 rounded-sm bg-success/30"></span><span class="h-10 flex-1 rounded-sm bg-success/30"></span><span class="h-10 flex-1 rounded-sm bg-success/30"></span><span class="h-10 flex-1 rounded-sm bg-success/30"></span><span class="h-10 flex-1 rounded-sm bg-success/30"></span><span class="h-10 flex-1 rounded-sm bg-success/30"></span><span class="h-10 flex-1 rounded-sm bg-success/30"></span><span class="h-10 flex-1 rounded-sm bg-success/30"></span><span class="h-10 flex-1 rounded-sm bg-success/30"></span><span class="h-10 flex-1 rounded-sm bg-success/30"></span><span class="h-10 flex-1 rounded-sm bg-success/30"></span><span class="h-10 flex-1 rounded-sm bg-success/30"></span><span class="h-10 flex-1 rounded-sm bg-success/30"></span><span class="h-10 flex-1 rounded-sm bg-success/30"></span><span class="h-10 flex-1 rounded-sm bg-success/30"></span><span class="h-10 flex-1 rounded-sm bg-success/30"></span><span class="h-10 flex-1 rounded-sm bg-success/30"></span><span class="h-10 flex-1 rounded-sm bg-success/30"></span></div><div class="mt-3 flex justify-between text-xs text-muted-foreground"><span>20 days ago</span><span>Today</span></div><p class="mt-5 border-t border-border pt-4 text-xs text-muted-foreground">Illustrative snapshot · April 30, 2025 · All regions</p></div></div>
</div>
</section>`,
    },
    {
      name: "Growth milestone timeline",
      layout: "full",
      html: `<section class="@container bg-background px-6 py-16 text-foreground @lg:px-12">
<div class="mx-auto max-w-6xl">
<p class="text-xs font-semibold uppercase tracking-widest text-accent">Built one team at a time</p>
<h2 class="mt-3 text-3xl font-semibold tracking-tight @lg:text-5xl">Small beginnings. Lasting momentum.</h2>
<p class="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Thank you to the people who have shaped every chapter of Fieldnotes.</p><ol class="mt-10 grid gap-8 @lg:grid-cols-3"><li class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)] transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><p class="text-xs font-medium text-accent">2022 / The first chapter</p><h3 class="mt-6 text-4xl font-semibold tracking-tight">100</h3><p class="mt-2 text-sm font-medium">founding teams</p><p class="mt-5 border-t border-border pt-4 text-sm leading-6 text-muted-foreground">A small private beta, built around real conversations and thoughtful feedback.</p></li><li class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)] transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><p class="text-xs font-medium text-accent">2023 / Finding our rhythm</p><h3 class="mt-6 text-4xl font-semibold tracking-tight">5,000</h3><p class="mt-2 text-sm font-medium">active workspaces</p><p class="mt-5 border-t border-border pt-4 text-sm leading-6 text-muted-foreground">Shared projects brought more disciplines, time zones, and perspectives together.</p></li><li class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)] transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><p class="text-xs font-medium text-accent">2025 / Still listening</p><h3 class="mt-6 text-4xl font-semibold tracking-tight">40,000</h3><p class="mt-2 text-sm font-medium">teams and counting</p><p class="mt-5 border-t border-border pt-4 text-sm leading-6 text-muted-foreground">A growing community with the same belief: good work deserves a calmer home.</p></li></ol>
</div>
</section>`,
    },
  ],
};
