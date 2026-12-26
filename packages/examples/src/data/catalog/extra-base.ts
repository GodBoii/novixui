import type { CatalogEntry } from "./types";

export const EXTRA_BASE_DISPLAY: CatalogEntry[] = [
  {
    slug: "cards",
    name: "Cards",
    description: "Group people, products, metrics, and stories into focused surfaces.",
    variants: [
      {
        name: "Profile card",
        html: `<div class="w-full max-w-sm rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]">
<div class="flex items-center gap-4"><span class="flex size-14 items-center justify-center rounded-2xl bg-accent/10 text-lg font-semibold text-accent">JL</span><div><h3 class="font-semibold">Jamie Lee</h3><p class="text-sm text-muted-foreground">Product designer · Portland</p></div></div><p class="my-5 text-sm text-muted-foreground">Making complex things feel a little simpler.</p><button type="button" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px">View profile</button>
</div>`,
      },
      {
        name: "Product card",
        html: `<div class="w-full max-w-sm rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]">
<div class="mb-5 flex h-32 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-muted"><div class="h-16 w-24 rounded-xl border border-accent/30 bg-surface shadow-sm" aria-hidden="true"></div></div><p class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Workspace essentials</p><div class="mt-2 flex justify-between gap-4"><h3 class="font-semibold">Studio desk tray</h3><span class="font-semibold">$38</span></div><p class="mb-5 mt-2 text-sm text-muted-foreground">A home for your everyday tools.</p><button type="button" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px">Add to bag</button>
</div>`,
      },
      {
        name: "Stat card with trend",
        html: `<div class="w-full max-w-sm rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]">
<p class="text-sm text-muted-foreground">Monthly recurring revenue</p><div class="mt-3 flex items-end gap-3"><p class="text-3xl font-semibold tracking-tight">$48,250</p><span class="rounded-full bg-success/10 px-2 py-1 text-xs font-medium text-success">↗ 12.8%</span></div><div class="mt-6 flex h-12 items-end gap-2" aria-hidden="true"><span class="h-4 flex-1 rounded-t bg-accent/20"></span><span class="h-6 flex-1 rounded-t bg-accent/30"></span><span class="h-5 flex-1 rounded-t bg-accent/30"></span><span class="h-9 flex-1 rounded-t bg-accent/50"></span><span class="h-12 flex-1 rounded-t bg-accent"></span></div><p class="mt-3 text-xs text-muted-foreground">Compared with last month</p>
</div>`,
      },
      {
        name: "Image-less article card",
        html: `<div class="w-full max-w-sm rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]">
<span class="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">Field notes</span><h3 class="mt-5 text-xl font-semibold tracking-tight">Less interface. More intention.</h3><p class="mt-3 text-sm leading-relaxed text-muted-foreground">How a thoughtful design system gives your team room to focus on what matters.</p><div class="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground"><span>May 14 · 6 min read</span><a href="#read-story" class="font-medium text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Read story →</a></div>
</div>`,
      },
    ],
  },
  {
    slug: "keyboard-keys",
    name: "Keyboard keys",
    description: "Make keyboard actions discoverable with tactile, readable key labels.",
    variants: [
      {
        name: "Single keys",
        html: `<div class="flex gap-3"><kbd class="inline-flex min-w-9 items-center justify-center rounded-lg border border-border border-b-2 bg-gradient-to-b from-surface-elevated to-surface px-2.5 py-1.5 font-mono text-sm text-foreground shadow-sm">Esc</kbd><kbd class="inline-flex min-w-9 items-center justify-center rounded-lg border border-border border-b-2 bg-gradient-to-b from-surface-elevated to-surface px-2.5 py-1.5 font-mono text-sm text-foreground shadow-sm">Tab</kbd><kbd class="inline-flex min-w-9 items-center justify-center rounded-lg border border-border border-b-2 bg-gradient-to-b from-surface-elevated to-surface px-2.5 py-1.5 font-mono text-sm text-foreground shadow-sm">↵</kbd></div>`,
      },
      {
        name: "Shortcut combo",
        html: `<div class="flex items-center gap-2" aria-label="Command Shift K"><kbd class="inline-flex min-w-9 items-center justify-center rounded-lg border border-border border-b-2 bg-gradient-to-b from-surface-elevated to-surface px-2.5 py-1.5 font-mono text-sm text-foreground shadow-sm">⌘</kbd><span class="text-muted-foreground">+</span><kbd class="inline-flex min-w-9 items-center justify-center rounded-lg border border-border border-b-2 bg-gradient-to-b from-surface-elevated to-surface px-2.5 py-1.5 font-mono text-sm text-foreground shadow-sm">⇧</kbd><span class="text-muted-foreground">+</span><kbd class="inline-flex min-w-9 items-center justify-center rounded-lg border border-border border-b-2 bg-gradient-to-b from-surface-elevated to-surface px-2.5 py-1.5 font-mono text-sm text-foreground shadow-sm">K</kbd></div>`,
      },
      {
        name: "Shortcut list row",
        html: `<div class="w-full max-w-sm rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><div class="flex items-center justify-between gap-8"><span class="text-sm">Open command menu</span><span class="flex gap-1"><kbd class="inline-flex min-w-9 items-center justify-center rounded-lg border border-border border-b-2 bg-gradient-to-b from-surface-elevated to-surface px-2.5 py-1.5 font-mono text-sm text-foreground shadow-sm">⌘</kbd><kbd class="inline-flex min-w-9 items-center justify-center rounded-lg border border-border border-b-2 bg-gradient-to-b from-surface-elevated to-surface px-2.5 py-1.5 font-mono text-sm text-foreground shadow-sm">K</kbd></span></div></div>`,
      },
      {
        name: "Raised key caps",
        html: `<div class="flex gap-2 rounded-2xl border border-border bg-muted p-4"><kbd class="inline-flex min-w-9 items-center justify-center rounded-lg border border-border border-b-2 bg-gradient-to-b from-surface-elevated to-surface px-2.5 py-1.5 font-mono text-sm text-foreground shadow-sm">←</kbd><kbd class="inline-flex min-w-9 items-center justify-center rounded-lg border border-border border-b-2 bg-gradient-to-b from-surface-elevated to-surface px-2.5 py-1.5 font-mono text-sm text-foreground shadow-sm">↑</kbd><kbd class="inline-flex min-w-9 items-center justify-center rounded-lg border border-border border-b-2 bg-gradient-to-b from-surface-elevated to-surface px-2.5 py-1.5 font-mono text-sm text-foreground shadow-sm">↓</kbd><kbd class="inline-flex min-w-9 items-center justify-center rounded-lg border border-border border-b-2 bg-gradient-to-b from-surface-elevated to-surface px-2.5 py-1.5 font-mono text-sm text-foreground shadow-sm">→</kbd></div>`,
      },
    ],
  },
  {
    slug: "skeletons",
    name: "Skeletons",
    description: "Reserve content space with calm placeholders while information loads.",
    variants: [
      {
        name: "Text lines",
        html: `<div role="status" class="w-72 space-y-3 animate-pulse motion-reduce:animate-none"><span class="sr-only">Loading text</span><div class="h-3 w-2/3 rounded-full bg-muted"></div><div class="h-3 w-full rounded-full bg-muted"></div><div class="h-3 w-5/6 rounded-full bg-muted"></div></div>`,
      },
      {
        name: "Card skeleton",
        html: `<div role="status" class="w-full max-w-sm rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)] animate-pulse motion-reduce:animate-none"><span class="sr-only">Loading card</span><div class="mb-5 h-28 rounded-xl bg-muted"></div><div class="space-y-3"><div class="h-3 w-2/3 rounded-full bg-muted"></div><div class="h-3 w-full rounded-full bg-muted"></div><div class="h-3 w-4/5 rounded-full bg-muted"></div></div></div>`,
      },
      {
        name: "List with avatar",
        html: `<div role="status" class="w-72 space-y-5 animate-pulse motion-reduce:animate-none"><span class="sr-only">Loading teammates</span><div class="flex items-center gap-3"><div class="size-10 rounded-full bg-muted"></div><div class="flex-1 space-y-2"><div class="h-3 w-2/3 rounded-full bg-muted"></div><div class="h-3 w-full rounded-full bg-muted"></div></div></div><div class="flex items-center gap-3"><div class="size-10 rounded-full bg-muted"></div><div class="flex-1 space-y-2"><div class="h-3 w-2/3 rounded-full bg-muted"></div><div class="h-3 w-full rounded-full bg-muted"></div></div></div><div class="flex items-center gap-3"><div class="size-10 rounded-full bg-muted"></div><div class="flex-1 space-y-2"><div class="h-3 w-2/3 rounded-full bg-muted"></div><div class="h-3 w-full rounded-full bg-muted"></div></div></div></div>`,
      },
      {
        name: "Table row skeleton",
        html: `<div role="status" class="w-full max-w-lg rounded-xl border border-border p-4 animate-pulse motion-reduce:animate-none"><span class="sr-only">Loading table row</span><div class="grid grid-cols-4 items-center gap-5"><div class="h-3 w-full rounded-full bg-muted"></div><div class="h-3 w-4/5 rounded-full bg-muted"></div><div class="h-3 w-2/3 rounded-full bg-muted"></div><div class="h-6 rounded-full bg-muted"></div></div></div>`,
      },
    ],
  },
  {
    slug: "spinners",
    name: "Spinners",
    description: "Communicate active work with compact motion and accessible loading text.",
    variants: [
      {
        name: "Ring spinner sizes",
        html: `<div role="status" class="flex items-center gap-5"><span class="sr-only">Loading</span><span class="size-4 inline-block animate-spin rounded-full border-2 border-border border-t-accent motion-reduce:animate-none" aria-hidden="true"></span><span class="size-6 inline-block animate-spin rounded-full border-2 border-border border-t-accent motion-reduce:animate-none" aria-hidden="true"></span><span class="size-9 inline-block animate-spin rounded-full border-2 border-border border-t-accent motion-reduce:animate-none" aria-hidden="true"></span></div>`,
      },
      {
        name: "Dots",
        html: `<div role="status" class="flex gap-2 animate-pulse motion-reduce:animate-none"><span class="sr-only">Loading</span><span class="size-2 rounded-full bg-accent"></span><span class="size-2 rounded-full bg-accent/60"></span><span class="size-2 rounded-full bg-accent/30"></span></div>`,
      },
      {
        name: "Button with spinner",
        html: `<button type="button" disabled class="inline-flex items-center gap-3 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground opacity-80"><span class="size-4 inline-block animate-spin rounded-full border-2 border-border border-t-accent motion-reduce:animate-none" aria-hidden="true"></span><span class="sr-only">Loading</span>Saving changes</button>`,
      },
      {
        name: "Progress-ring with label",
        html: `<div role="status" class="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5"><div class="relative flex size-12 items-center justify-center"><span class="size-12 inline-block animate-spin rounded-full border-2 border-border border-t-accent motion-reduce:animate-none" aria-hidden="true"></span><span class="absolute text-xs font-semibold text-foreground">68%</span></div><div><span class="sr-only">Loading</span><p class="text-sm font-medium text-foreground">Preparing your export</p><p class="mt-1 text-xs text-muted-foreground">This usually takes a moment.</p></div></div>`,
      },
    ],
  },
  {
    slug: "dividers",
    name: "Dividers",
    description: "Separate related content with quiet rules and purposeful labels.",
    variants: [
      {
        name: "Plain",
        html: `<div class="w-80 space-y-5 text-sm text-foreground"><p>Workspace details</p><hr class="border-border" /><p class="text-muted-foreground">Member preferences</p></div>`,
      },
      {
        name: "With label",
        html: `<div class="flex w-80 items-center gap-4"><span class="h-px flex-1 bg-border"></span><span class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Or continue with</span><span class="h-px flex-1 bg-border"></span></div>`,
      },
      {
        name: "With icon button center",
        html: `<div class="flex w-80 items-center gap-4"><span class="h-px flex-1 bg-border"></span><button type="button" aria-label="Add section" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></button><span class="h-px flex-1 bg-border"></span></div>`,
      },
      {
        name: "Vertical toolbar dividers",
        html: `<div role="toolbar" aria-label="Document actions" class="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-surface p-2 shadow-sm"><button type="button" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px">Undo</button><span class="mx-1 h-6 w-px bg-border" aria-hidden="true"></span><button type="button" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px">Copy</button><button type="button" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px">Paste</button><span class="mx-1 h-6 w-px bg-border" aria-hidden="true"></span><button type="button" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px">Share</button></div>`,
      },
    ],
  },
];

export const EXTRA_BASE_INPUTS: CatalogEntry[] = [
  {
    slug: "search-bars",
    name: "Search bars",
    description: "Help people find workspace content with contextual search controls.",
    variants: [
      {
        name: "Simple",
        html: `<div class="w-full max-w-md"><label for="search-bars-simple" class="sr-only">Search workspace</label><div class="flex items-center gap-3 rounded-xl border border-input bg-background px-3 focus-within:ring-2 focus-within:ring-ring"><span class="text-muted-foreground"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M21 21l-4.5-4.5M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0" /></svg></span><input id="search-bars-simple" type="search" placeholder="Search workspace…" value="" class="min-w-0 flex-1 bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" /></div></div>`,
      },
      {
        name: "With shortcut",
        html: `<div class="w-full max-w-md"><label for="search-bars-shortcut" class="sr-only">Search workspace</label><div class="flex items-center gap-3 rounded-xl border border-input bg-background px-3 focus-within:ring-2 focus-within:ring-ring"><span class="text-muted-foreground"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M21 21l-4.5-4.5M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0" /></svg></span><input id="search-bars-shortcut" type="search" placeholder="Search workspace…" value="" class="min-w-0 flex-1 bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" /><kbd class="inline-flex min-w-9 items-center justify-center rounded-lg border border-border border-b-2 bg-gradient-to-b from-surface-elevated to-surface px-2.5 py-1.5 font-mono text-sm text-foreground shadow-sm">⌘ K</kbd></div></div>`,
      },
      {
        name: "With filter button",
        html: `<div class="flex w-full max-w-md gap-2"><div class="min-w-0 flex-1"><label for="search-bars-filter" class="sr-only">Search workspace</label><div class="flex items-center gap-3 rounded-xl border border-input bg-background px-3 focus-within:ring-2 focus-within:ring-ring"><span class="text-muted-foreground"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M21 21l-4.5-4.5M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0" /></svg></span><input id="search-bars-filter" type="search" placeholder="Search workspace…" value="" class="min-w-0 flex-1 bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" /></div></div><button type="button" aria-label="Filter search results" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M4 7h16M7 12h10M10 17h4" /></svg></button></div>`,
      },
      {
        name: "Results dropdown open",
        html: `<div class="w-full max-w-md space-y-2"><label for="search-bars-results" class="sr-only">Search workspace</label><div class="flex items-center gap-3 rounded-xl border border-input bg-background px-3 focus-within:ring-2 focus-within:ring-ring"><span class="text-muted-foreground"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M21 21l-4.5-4.5M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0" /></svg></span><input id="search-bars-results" type="search" placeholder="Search workspace…" value="Brand" class="min-w-0 flex-1 bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" /></div><div class="rounded-xl border border-border bg-surface-elevated p-2 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><p class="px-3 py-2 text-xs font-medium text-muted-foreground">3 results in this workspace</p><a href="#brand-guide" class="block rounded-lg px-3 py-3 text-sm text-foreground hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Brand guidelines<span class="mt-1 block text-xs text-muted-foreground">Document · Updated today</span></a><a href="#brand-assets" class="block rounded-lg px-3 py-3 text-sm text-foreground hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Brand assets<span class="mt-1 block text-xs text-muted-foreground">Folder · 24 files</span></a><a href="#brand-refresh" class="block rounded-lg px-3 py-3 text-sm text-foreground hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Brand refresh<span class="mt-1 block text-xs text-muted-foreground">Project · Design team</span></a></div></div>`,
      },
    ],
  },
  {
    slug: "segmented-controls",
    name: "Segmented controls",
    description: "Switch between related views with a clearly selected option.",
    variants: [
      {
        name: "Text",
        html: `<div role="group" aria-label="View options" class="inline-flex gap-1 rounded-xl border border-border bg-muted p-1 shadow-sm"><button type="button" aria-pressed="true" class="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium bg-surface-elevated text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Overview</button><button type="button" aria-pressed="false" class="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Activity</button><button type="button" aria-pressed="false" class="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Settings</button></div>`,
      },
      {
        name: "With icons",
        html: `<div role="group" aria-label="View options" class="inline-flex gap-1 rounded-xl border border-border bg-muted p-1 shadow-sm"><button type="button" aria-pressed="true" class="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium bg-surface-elevated text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" /></svg>Grid</button><button type="button" aria-pressed="false" class="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></svg>List</button></div>`,
      },
      {
        name: "Small pill",
        html: `<div role="group" aria-label="View options" class="inline-flex gap-1 rounded-full border border-border bg-muted p-1 shadow-sm"><button type="button" aria-pressed="true" class="inline-flex items-center justify-center gap-2 rounded-full px-3 py-1 text-xs font-medium bg-surface-elevated text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Day</button><button type="button" aria-pressed="false" class="inline-flex items-center justify-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-muted-foreground hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Week</button><button type="button" aria-pressed="false" class="inline-flex items-center justify-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-muted-foreground hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Month</button></div>`,
      },
      {
        name: "Full-width",
        html: `<div role="group" aria-label="View options" class="flex w-full max-w-md gap-1 rounded-xl border border-border bg-muted p-1 shadow-sm"><button type="button" aria-pressed="true" class="flex-1 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium bg-surface-elevated text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Monthly</button><button type="button" aria-pressed="false" class="flex-1 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Yearly · Save 20%</button></div>`,
      },
    ],
  },
  {
    slug: "quantity-steppers",
    name: "Quantity steppers",
    description: "Adjust item counts with clear increments and contextual guidance.",
    variants: [
      {
        name: "Basic",
        html: `<div class="inline-flex items-center rounded-xl border border-border bg-surface-elevated p-1 shadow-sm"><button type="button" aria-label="Decrease quantity" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M5 12h14" /></svg></button><label for="quantity-steppers-basic" class="sr-only">Quantity</label><input id="quantity-steppers-basic" type="text" inputmode="numeric" value="2" class="w-14 bg-transparent text-center text-sm font-medium tabular-nums text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /><button type="button" aria-label="Increase quantity" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></button></div>`,
      },
      {
        name: "Compact",
        html: `<div class="inline-flex items-center rounded-xl border border-border bg-surface-elevated p-1 shadow-sm"><button type="button" aria-label="Decrease quantity" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M5 12h14" /></svg></button><label for="quantity-steppers-compact" class="sr-only">Quantity</label><input id="quantity-steppers-compact" type="text" inputmode="numeric" value="2" class="w-9 bg-transparent text-center text-sm font-medium tabular-nums text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /><button type="button" aria-label="Increase quantity" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></button></div>`,
      },
      {
        name: "With label and helper",
        html: `<div class="space-y-2"><label for="quantity-steppers-labeled" class="block text-sm font-medium text-foreground">Number of seats</label><div class="inline-flex items-center rounded-xl border border-border bg-surface-elevated p-1 shadow-sm"><button type="button" aria-label="Decrease quantity" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M5 12h14" /></svg></button><label for="quantity-steppers-labeled" class="sr-only">Quantity</label><input id="quantity-steppers-labeled" type="text" inputmode="numeric" value="2" class="w-14 bg-transparent text-center text-sm font-medium tabular-nums text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /><button type="button" aria-label="Increase quantity" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></button></div><p class="text-xs text-muted-foreground">Add up to 20 teammates to your workspace.</p></div>`,
      },
      {
        name: "Inside product row",
        html: `<div class="w-full max-w-sm rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><div class="flex flex-wrap items-center gap-4"><div class="flex size-14 items-center justify-center rounded-xl bg-accent/10 text-accent" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M5 4h14v16H5zM8 8h8M8 12h8" /></svg></div><div class="flex-1"><p class="text-sm font-semibold">Studio notebook</p><p class="mt-1 text-xs text-muted-foreground">Dot grid · $18 each</p></div><div class="inline-flex items-center rounded-xl border border-border bg-surface-elevated p-1 shadow-sm"><button type="button" aria-label="Decrease quantity" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M5 12h14" /></svg></button><label for="quantity-steppers-product" class="sr-only">Quantity</label><input id="quantity-steppers-product" type="text" inputmode="numeric" value="2" class="w-9 bg-transparent text-center text-sm font-medium tabular-nums text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /><button type="button" aria-label="Increase quantity" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></button></div></div></div>`,
      },
    ],
  },
  {
    slug: "password-inputs",
    name: "Password inputs",
    description: "Support secure credentials with visibility controls and clear guidance.",
    variants: [
      {
        name: "Basic with show button",
        html: `<div class="w-full max-w-sm"><label for="password-inputs-basic" class="mb-2 block text-sm font-medium text-foreground">Password</label><div class="flex items-center gap-3 rounded-xl border border-input bg-background px-3 focus-within:ring-2 focus-within:ring-ring"><input id="password-inputs-basic" type="password" autocomplete="new-password" value="seaside-notebook" class="min-w-0 flex-1 bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" /><button type="button" aria-label="Show password" class="rounded-lg p-2 text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0" /></svg></button></div></div>`,
      },
      {
        name: "With strength meter",
        html: `<div class="w-full max-w-sm"><label for="password-inputs-strength" class="mb-2 block text-sm font-medium text-foreground">Password</label><div class="flex items-center gap-3 rounded-xl border border-input bg-background px-3 focus-within:ring-2 focus-within:ring-ring"><input id="password-inputs-strength" type="password" autocomplete="new-password" value="seaside-notebook" class="min-w-0 flex-1 bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" /><button type="button" aria-label="Show password" class="rounded-lg p-2 text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0" /></svg></button></div><div class="mt-3 flex gap-1" aria-hidden="true"><span class="h-1 flex-1 rounded-full bg-success"></span><span class="h-1 flex-1 rounded-full bg-success"></span><span class="h-1 flex-1 rounded-full bg-success"></span><span class="h-1 flex-1 rounded-full bg-muted"></span></div><p class="mt-2 text-xs text-success">Strong password</p></div>`,
      },
      {
        name: "With requirements checklist",
        html: `<div class="w-full max-w-sm"><label for="password-inputs-requirements" class="mb-2 block text-sm font-medium text-foreground">Password</label><div class="flex items-center gap-3 rounded-xl border border-input bg-background px-3 focus-within:ring-2 focus-within:ring-ring"><input id="password-inputs-requirements" type="password" autocomplete="new-password" value="seaside-notebook" aria-describedby="password-inputs-requirements-help" class="min-w-0 flex-1 bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" /><button type="button" aria-label="Show password" class="rounded-lg p-2 text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0" /></svg></button></div><p id="password-inputs-requirements-help" class="mt-2 text-xs text-muted-foreground">Use a unique password for this account.</p><ul class="mt-4 space-y-2 text-xs text-success"><li>✓ At least 12 characters</li><li>✓ Contains a lowercase letter</li><li>✓ Contains a symbol or separator</li></ul></div>`,
      },
      {
        name: "Confirm-password pair",
        html: `<div class="w-full max-w-sm space-y-5"><div><label for="password-inputs-new" class="mb-2 block text-sm font-medium text-foreground">New password</label><div class="flex items-center gap-3 rounded-xl border border-input bg-background px-3 focus-within:ring-2 focus-within:ring-ring"><input id="password-inputs-new" type="password" autocomplete="new-password" value="seaside-notebook" class="min-w-0 flex-1 bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" /><button type="button" aria-label="Show new password" class="rounded-lg p-2 text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0" /></svg></button></div></div><div><label for="password-inputs-confirm" class="mb-2 block text-sm font-medium text-foreground">Confirm password</label><div class="flex items-center gap-3 rounded-xl border border-input bg-background px-3 focus-within:ring-2 focus-within:ring-ring"><input id="password-inputs-confirm" type="password" autocomplete="new-password" value="seaside-notebook" aria-describedby="password-inputs-confirm-help" class="min-w-0 flex-1 bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" /><button type="button" aria-label="Show confirm password" class="rounded-lg p-2 text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0" /></svg></button></div><p id="password-inputs-confirm-help" class="mt-2 text-xs text-muted-foreground">Re-enter your new password to confirm.</p></div></div>`,
      },
    ],
  },
  {
    slug: "tag-inputs",
    name: "Tag inputs",
    description: "Collect multiple labels with removable tokens and useful suggestions.",
    variants: [
      {
        name: "Tags and input",
        html: `<div class="w-full max-w-md"><label for="tag-inputs-basic" class="mb-2 block text-sm font-medium text-foreground">Project tags</label><div class="flex flex-wrap items-center gap-2 rounded-xl border border-input bg-background p-2 focus-within:ring-2 focus-within:ring-ring"><span class="inline-flex items-center gap-1 rounded-lg bg-muted px-2 py-1 text-xs font-medium text-foreground">Design<button type="button" aria-label="Remove Design" class="rounded p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg></button></span><span class="inline-flex items-center gap-1 rounded-lg bg-muted px-2 py-1 text-xs font-medium text-foreground">Research<button type="button" aria-label="Remove Research" class="rounded p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg></button></span><input id="tag-inputs-basic" type="text" placeholder="Add a tag…" class="min-w-0 flex-1 bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none w-24 py-1" /></div></div>`,
      },
      {
        name: "Colored token tags",
        html: `<div class="w-full max-w-md"><label for="tag-inputs-colored" class="mb-2 block text-sm font-medium text-foreground">Project tags</label><div class="flex flex-wrap items-center gap-2 rounded-xl border border-input bg-background p-2 focus-within:ring-2 focus-within:ring-ring"><span class="inline-flex items-center gap-1 rounded-lg bg-accent/10 px-2 py-1 text-xs font-medium text-accent">Design<button type="button" aria-label="Remove Design" class="rounded p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg></button></span><span class="inline-flex items-center gap-1 rounded-lg bg-success/10 px-2 py-1 text-xs font-medium text-success">Approved<button type="button" aria-label="Remove Approved" class="rounded p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg></button></span><span class="inline-flex items-center gap-1 rounded-lg bg-warning/10 px-2 py-1 text-xs font-medium text-warning">Review<button type="button" aria-label="Remove Review" class="rounded p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg></button></span><input id="tag-inputs-colored" type="text" placeholder="Add a tag…" class="min-w-0 flex-1 bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none w-24 py-1" /></div></div>`,
      },
      {
        name: "With suggestions",
        html: `<div class="w-full max-w-md"><label for="tag-inputs-suggestions" class="mb-2 block text-sm font-medium text-foreground">Project tags</label><div class="flex flex-wrap items-center gap-2 rounded-xl border border-input bg-background p-2 focus-within:ring-2 focus-within:ring-ring"><span class="inline-flex items-center gap-1 rounded-lg bg-accent/10 px-2 py-1 text-xs font-medium text-accent">Design<button type="button" aria-label="Remove Design" class="rounded p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg></button></span><input id="tag-inputs-suggestions" type="text" placeholder="Add a tag…" class="min-w-0 flex-1 bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none w-24 py-1" /></div><div class="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"><span>Suggested:</span><button type="button" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px">Research</button><button type="button" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px">Product</button><button type="button" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px">Strategy</button></div></div>`,
      },
      {
        name: "Disabled state",
        html: `<div class="w-full max-w-md"><label for="tag-inputs-disabled" class="mb-2 block text-sm font-medium text-foreground">Project tags</label><div class="flex flex-wrap items-center gap-2 rounded-xl border border-input bg-background p-2 focus-within:ring-2 focus-within:ring-ring opacity-50"><span class="inline-flex items-center gap-1 rounded-lg bg-muted px-2 py-1 text-xs font-medium text-foreground">Archived<button type="button" aria-label="Remove Archived" disabled class="rounded p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg></button></span><span class="inline-flex items-center gap-1 rounded-lg bg-muted px-2 py-1 text-xs font-medium text-foreground">Read-only<button type="button" aria-label="Remove Read-only" disabled class="rounded p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg></button></span><input id="tag-inputs-disabled" type="text" placeholder="Add a tag…" disabled class="min-w-0 flex-1 bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none w-24 py-1" /></div><p class="mt-2 text-xs text-muted-foreground">Tags cannot be edited on archived projects.</p></div>`,
      },
    ],
  },
];

