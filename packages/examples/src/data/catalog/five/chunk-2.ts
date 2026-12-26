import type { CatalogVariant } from "../types";

export const FIVE_2: Record<string, CatalogVariant[]> = {
  "app-store-buttons": [
    { name: "Compact marketplace row", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Get the mobile app</h3>
  <div class="flex flex-wrap gap-3"><a href="https://apps.apple.com" class="rounded-xl border border-border bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Download for iPhone</a><a href="https://play.google.com/store" class="rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface px-5 py-3 text-sm font-semibold text-foreground">Google Play</a></div>
</div>` },
    { name: "Publisher download panel", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Get the mobile app</h3>
  <div class="flex flex-wrap gap-3"><a href="https://apps.apple.com" class="rounded-xl border border-border bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Explore in App Store</a><a href="https://play.google.com/store" class="rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface px-5 py-3 text-sm font-semibold text-foreground">Google Play</a></div>
</div>` },
    { name: "Early access badges", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Get the mobile app</h3>
  <div class="flex flex-wrap gap-3"><a href="https://apps.apple.com" class="rounded-xl border border-border bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Get the companion app</a><a href="https://play.google.com/store" class="rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface px-5 py-3 text-sm font-semibold text-foreground">Google Play</a></div>
</div>` },
    { name: "Mobile product footer", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Get the mobile app</h3>
  <div class="flex flex-wrap gap-3"><a href="https://apps.apple.com" class="rounded-xl border border-border bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Install our mobile app</a><a href="https://play.google.com/store" class="rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface px-5 py-3 text-sm font-semibold text-foreground">Google Play</a></div>
</div>` },
    { name: "Platform selection badges", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Get the mobile app</h3>
  <div class="flex flex-wrap gap-3"><a href="https://apps.apple.com" class="rounded-xl border border-border bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Available for iOS</a><a href="https://play.google.com/store" class="rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface px-5 py-3 text-sm font-semibold text-foreground">Google Play</a></div>
</div>` },
  ],
  "utility-buttons": [
    { name: "Labeled file actions", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Workspace actions</h3>
  <div class="flex flex-wrap items-center gap-3"><button type="button" class="rounded-lg border border-border bg-gradient-to-b from-surface-elevated to-surface px-4 py-2 text-sm font-medium text-foreground focus-visible:ring-2 focus-visible:ring-ring">Rename file</button><button type="button" aria-label="More options" class="rounded-lg border border-border bg-surface p-2 text-foreground focus-visible:ring-2 focus-visible:ring-ring">•••</button></div>
</div>` },
    { name: "Share toolbar", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Workspace actions</h3>
  <div class="flex flex-wrap items-center gap-3"><button type="button" class="rounded-lg border border-border bg-gradient-to-b from-surface-elevated to-surface px-4 py-2 text-sm font-medium text-foreground focus-visible:ring-2 focus-visible:ring-ring">Share report</button><button type="button" aria-label="More options" class="rounded-lg border border-border bg-surface p-2 text-foreground focus-visible:ring-2 focus-visible:ring-ring">•••</button></div>
</div>` },
    { name: "Destructive confirmation action", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Workspace actions</h3>
  <div class="flex flex-wrap items-center gap-3"><button type="button" class="rounded-lg border border-border bg-gradient-to-b from-surface-elevated to-surface px-4 py-2 text-sm font-medium text-foreground focus-visible:ring-2 focus-visible:ring-ring">Delete draft</button><button type="button" aria-label="More options" class="rounded-lg border border-border bg-surface p-2 text-foreground focus-visible:ring-2 focus-visible:ring-ring">•••</button></div>
</div>` },
    { name: "Compact pagination controls", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Workspace actions</h3>
  <div class="flex flex-wrap items-center gap-3"><button type="button" class="rounded-lg border border-border bg-gradient-to-b from-surface-elevated to-surface px-4 py-2 text-sm font-medium text-foreground focus-visible:ring-2 focus-visible:ring-ring">Previous page</button><button type="button" aria-label="More options" class="rounded-lg border border-border bg-surface p-2 text-foreground focus-visible:ring-2 focus-visible:ring-ring">•••</button></div>
</div>` },
    { name: "Inline status actions", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Workspace actions</h3>
  <div class="flex flex-wrap items-center gap-3"><button type="button" class="rounded-lg border border-border bg-gradient-to-b from-surface-elevated to-surface px-4 py-2 text-sm font-medium text-foreground focus-visible:ring-2 focus-visible:ring-ring">Mark as reviewed</button><button type="button" aria-label="More options" class="rounded-lg border border-border bg-surface p-2 text-foreground focus-visible:ring-2 focus-visible:ring-ring">•••</button></div>
</div>` },
  ],
  "credit-cards": [
    { name: "Visa account card", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Northstar account</h3>
  <article class="w-full max-w-sm rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-5 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><div class="flex justify-between"><span class="text-sm font-semibold">Northstar Visa</span><span class="text-xs text-muted-foreground">•••• 4821</span></div><p class="mt-8 text-xs text-muted-foreground">CARDHOLDER</p><div class="mt-1 flex justify-between text-sm"><span>Jordan Lee</span><span>08/28</span></div></article>
</div>` },
    { name: "Virtual card controls", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Northstar account</h3>
  <article class="w-full max-w-sm rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-5 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><div class="flex justify-between"><span class="text-sm font-semibold">Virtual card</span><span class="text-xs text-muted-foreground">•••• 4821</span></div><p class="mt-8 text-xs text-muted-foreground">CARDHOLDER</p><div class="mt-1 flex justify-between text-sm"><span>Jordan Lee</span><span>08/28</span></div></article>
</div>` },
    { name: "Travel card summary", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Northstar account</h3>
  <article class="w-full max-w-sm rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-5 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><div class="flex justify-between"><span class="text-sm font-semibold">Summit Travel</span><span class="text-xs text-muted-foreground">•••• 4821</span></div><p class="mt-8 text-xs text-muted-foreground">CARDHOLDER</p><div class="mt-1 flex justify-between text-sm"><span>Jordan Lee</span><span>08/28</span></div></article>
</div>` },
    { name: "Card payment selection", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Northstar account</h3>
  <article class="w-full max-w-sm rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-5 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><div class="flex justify-between"><span class="text-sm font-semibold">Choose a payment method</span><span class="text-xs text-muted-foreground">•••• 4821</span></div><p class="mt-8 text-xs text-muted-foreground">CARDHOLDER</p><div class="mt-1 flex justify-between text-sm"><span>Jordan Lee</span><span>08/28</span></div></article>
</div>` },
    { name: "Billing wallet card", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Northstar account</h3>
  <article class="w-full max-w-sm rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-5 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><div class="flex justify-between"><span class="text-sm font-semibold">Northstar wallet</span><span class="text-xs text-muted-foreground">•••• 4821</span></div><p class="mt-8 text-xs text-muted-foreground">CARDHOLDER</p><div class="mt-1 flex justify-between text-sm"><span>Jordan Lee</span><span>08/28</span></div></article>
</div>` },
  ],
  "tooltips": [
    { name: "Help hint disclosure", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Helpful context</h3>
  <details class="group max-w-md rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4"><summary class="cursor-pointer text-sm font-medium text-foreground">Why is this required?</summary><p class="mt-3 text-sm text-muted-foreground">This keeps your account secure and helps us verify changes.</p></details>
</div>` },
    { name: "Field guidance popover", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Helpful context</h3>
  <details class="group max-w-md rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4"><summary class="cursor-pointer text-sm font-medium text-foreground">Add a billing address</summary><p class="mt-3 text-sm text-muted-foreground">Use the address associated with your payment method.</p></details>
</div>` },
    { name: "Keyboard shortcut hint", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Helpful context</h3>
  <details class="group max-w-md rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4"><summary class="cursor-pointer text-sm font-medium text-foreground">View chart details</summary><p class="mt-3 text-sm text-muted-foreground">Numbers reflect the last 30 days, updated hourly.</p></details>
</div>` },
    { name: "Chart data explanation", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Helpful context</h3>
  <details class="group max-w-md rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4"><summary class="cursor-pointer text-sm font-medium text-foreground">What does this mean?</summary><p class="mt-3 text-sm text-muted-foreground">Your team can change this setting at any time.</p></details>
</div>` },
    { name: "More info disclosure", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Helpful context</h3>
  <details class="group max-w-md rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4"><summary class="cursor-pointer text-sm font-medium text-foreground">Show keyboard shortcut</summary><p class="mt-3 text-sm text-muted-foreground">Press the keys shown to open this action instantly.</p></details>
</div>` },
  ],
  "cards": [
    { name: "Project health overview", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Project Atlas</h3>
  <article class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-5 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><div class="flex items-start justify-between"><div><p class="text-sm font-semibold text-foreground">Project Atlas</p><p class="mt-1 text-sm text-muted-foreground">Design system refresh</p></div><span class="rounded-full bg-accent/10 px-2.5 py-1 text-xs text-foreground">On track</span></div><p class="mt-6 text-2xl font-semibold text-foreground">78%</p></article>
</div>` },
    { name: "Invoice summary", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Project Atlas</h3>
  <article class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-5 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><div class="flex items-start justify-between"><div><p class="text-sm font-semibold text-foreground">Invoice #1048</p><p class="mt-1 text-sm text-muted-foreground">Due June 30 · Acme Studio</p></div><span class="rounded-full bg-accent/10 px-2.5 py-1 text-xs text-foreground">Due soon</span></div><p class="mt-6 text-2xl font-semibold text-foreground">$2,480</p></article>
</div>` },
    { name: "Team member profile", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Project Atlas</h3>
  <article class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-5 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><div class="flex items-start justify-between"><div><p class="text-sm font-semibold text-foreground">Maya Chen</p><p class="mt-1 text-sm text-muted-foreground">Product design · Online</p></div><span class="rounded-full bg-accent/10 px-2.5 py-1 text-xs text-foreground">Online</span></div><p class="mt-6 text-2xl font-semibold text-foreground">Available</p></article>
</div>` },
    { name: "Usage metric tile", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Project Atlas</h3>
  <article class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-5 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><div class="flex items-start justify-between"><div><p class="text-sm font-semibold text-foreground">Monthly usage</p><p class="mt-1 text-sm text-muted-foreground">Across all active workspaces</p></div><span class="rounded-full bg-accent/10 px-2.5 py-1 text-xs text-foreground">Healthy</span></div><p class="mt-6 text-2xl font-semibold text-foreground">12,840</p></article>
</div>` },
    { name: "Release announcement", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Project Atlas</h3>
  <article class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-5 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><div class="flex items-start justify-between"><div><p class="text-sm font-semibold text-foreground">Spring release</p><p class="mt-1 text-sm text-muted-foreground">A faster way to review changes</p></div><span class="rounded-full bg-accent/10 px-2.5 py-1 text-xs text-foreground">New</span></div><p class="mt-6 text-2xl font-semibold text-foreground">Version 2.4</p></article>
</div>` },
  ],
  "keyboard-keys": [
    { name: "Shortcut sequence", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Quick shortcut</h3>
  <div class="inline-flex items-center gap-2 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-sm text-muted-foreground">Open search <kbd class="rounded-md border border-border bg-surface px-2 py-1 font-mono text-xs text-foreground">⌘ K</kbd></div>
</div>` },
    { name: "Command palette hint", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Quick shortcut</h3>
  <div class="inline-flex items-center gap-2 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-sm text-muted-foreground">Open command menu <kbd class="rounded-md border border-border bg-surface px-2 py-1 font-mono text-xs text-foreground">⌘ ⇧ P</kbd></div>
</div>` },
    { name: "Editor key legend", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Quick shortcut</h3>
  <div class="inline-flex items-center gap-2 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-sm text-muted-foreground">Navigate between panes <kbd class="rounded-md border border-border bg-surface px-2 py-1 font-mono text-xs text-foreground">⌥ ←</kbd></div>
</div>` },
    { name: "Navigation key cluster", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Quick shortcut</h3>
  <div class="inline-flex items-center gap-2 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-sm text-muted-foreground">Move through results <kbd class="rounded-md border border-border bg-surface px-2 py-1 font-mono text-xs text-foreground">↑ ↓</kbd></div>
</div>` },
    { name: "Save shortcut callout", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Quick shortcut</h3>
  <div class="inline-flex items-center gap-2 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-sm text-muted-foreground">Save your changes <kbd class="rounded-md border border-border bg-surface px-2 py-1 font-mono text-xs text-foreground">⌘ S</kbd></div>
</div>` },
  ],
  "skeletons": [
    { name: "Profile loading state", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Loading workspace</h3>
  <div class="w-full max-w-md space-y-4 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-5" aria-label="Content loading"><div class="flex items-center gap-3"><div class="size-10 animate-pulse rounded-full bg-muted motion-reduce:animate-none"></div><div class="flex-1 space-y-2"><div class="h-3 w-1/2 animate-pulse rounded bg-muted motion-reduce:animate-none"></div><div class="h-3 w-1/3 animate-pulse rounded bg-muted motion-reduce:animate-none"></div></div></div><div class="h-24 animate-pulse rounded-lg bg-muted motion-reduce:animate-none"></div></div>
</div>` },
    { name: "Analytics loading rows", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Loading workspace</h3>
  <div class="w-full max-w-md space-y-4 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-5" aria-label="Content loading"><div class="flex items-center gap-3"><div class="size-10 animate-pulse rounded-full bg-muted motion-reduce:animate-none"></div><div class="flex-1 space-y-2"><div class="h-3 w-1/2 animate-pulse rounded bg-muted motion-reduce:animate-none"></div><div class="h-3 w-1/3 animate-pulse rounded bg-muted motion-reduce:animate-none"></div></div></div><div class="h-24 animate-pulse rounded-lg bg-muted motion-reduce:animate-none"></div></div>
</div>` },
    { name: "Product image placeholder", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Loading workspace</h3>
  <div class="w-full max-w-md space-y-4 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-5" aria-label="Content loading"><div class="flex items-center gap-3"><div class="size-10 animate-pulse rounded-full bg-muted motion-reduce:animate-none"></div><div class="flex-1 space-y-2"><div class="h-3 w-1/2 animate-pulse rounded bg-muted motion-reduce:animate-none"></div><div class="h-3 w-1/3 animate-pulse rounded bg-muted motion-reduce:animate-none"></div></div></div><div class="h-24 animate-pulse rounded-lg bg-muted motion-reduce:animate-none"></div></div>
</div>` },
    { name: "Conversation loading state", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Loading workspace</h3>
  <div class="w-full max-w-md space-y-4 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-5" aria-label="Content loading"><div class="flex items-center gap-3"><div class="size-10 animate-pulse rounded-full bg-muted motion-reduce:animate-none"></div><div class="flex-1 space-y-2"><div class="h-3 w-1/2 animate-pulse rounded bg-muted motion-reduce:animate-none"></div><div class="h-3 w-1/3 animate-pulse rounded bg-muted motion-reduce:animate-none"></div></div></div><div class="h-24 animate-pulse rounded-lg bg-muted motion-reduce:animate-none"></div></div>
</div>` },
    { name: "Dashboard card placeholders", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Loading workspace</h3>
  <div class="w-full max-w-md space-y-4 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-5" aria-label="Content loading"><div class="flex items-center gap-3"><div class="size-10 animate-pulse rounded-full bg-muted motion-reduce:animate-none"></div><div class="flex-1 space-y-2"><div class="h-3 w-1/2 animate-pulse rounded bg-muted motion-reduce:animate-none"></div><div class="h-3 w-1/3 animate-pulse rounded bg-muted motion-reduce:animate-none"></div></div></div><div class="h-24 animate-pulse rounded-lg bg-muted motion-reduce:animate-none"></div></div>
</div>` },
  ],
  "spinners": [
    { name: "Inline saving indicator", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Updating your data</h3>
  <div class="flex items-center gap-3 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-sm text-foreground"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-5 animate-spin motion-reduce:animate-none" aria-hidden="true"><circle cx="12" cy="12" r="9" class="opacity-25"/><path d="M21 12a9 9 0 0 0-9-9"/></svg><span>Saving your changes…</span></div>
</div>` },
    { name: "Centered loading status", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Updating your data</h3>
  <div class="flex items-center gap-3 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-sm text-foreground"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-5 animate-spin motion-reduce:animate-none" aria-hidden="true"><circle cx="12" cy="12" r="9" class="opacity-25"/><path d="M21 12a9 9 0 0 0-9-9"/></svg><span>Saving your changes…</span></div>
</div>` },
    { name: "Button progress state", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Updating your data</h3>
  <div class="flex items-center gap-3 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-sm text-foreground"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-5 animate-spin motion-reduce:animate-none" aria-hidden="true"><circle cx="12" cy="12" r="9" class="opacity-25"/><path d="M21 12a9 9 0 0 0-9-9"/></svg><span>Saving your changes…</span></div>
</div>` },
    { name: "Data refresh indicator", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Updating your data</h3>
  <div class="flex items-center gap-3 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-sm text-foreground"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-5 animate-spin motion-reduce:animate-none" aria-hidden="true"><circle cx="12" cy="12" r="9" class="opacity-25"/><path d="M21 12a9 9 0 0 0-9-9"/></svg><span>Saving your changes…</span></div>
</div>` },
    { name: "Upload progress ring", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Updating your data</h3>
  <div class="flex items-center gap-3 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-sm text-foreground"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-5 animate-spin motion-reduce:animate-none" aria-hidden="true"><circle cx="12" cy="12" r="9" class="opacity-25"/><path d="M21 12a9 9 0 0 0-9-9"/></svg><span>Saving your changes…</span></div>
</div>` },
  ],
  "dividers": [
    { name: "Section label divider", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Recent activity</h3>
  <div class="flex items-center gap-3 text-sm text-muted-foreground"><span>Overview</span><span class="h-px flex-1 bg-border" aria-hidden="true"></span><span class="text-xs">Updated today</span></div>
</div>` },
    { name: "Timeline separator", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Recent activity</h3>
  <div class="flex items-center gap-3 text-sm text-muted-foreground"><span>Timeline</span><span class="h-px flex-1 bg-border" aria-hidden="true"></span><span class="text-xs">Jun 18</span></div>
</div>` },
    { name: "Inset content rule", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Recent activity</h3>
  <div class="flex items-center gap-3 text-sm text-muted-foreground"><span>Details</span><span class="h-px flex-1 bg-border" aria-hidden="true"></span><span class="text-xs">All activity</span></div>
</div>` },
    { name: "Icon break divider", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Recent activity</h3>
  <div class="flex items-center gap-3 text-sm text-muted-foreground"><span>More options</span><span class="h-px flex-1 bg-border" aria-hidden="true"></span><span class="text-xs">3 items</span></div>
</div>` },
    { name: "Vertical toolbar divider", html: `<div class="space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Recent activity</h3>
  <div class="flex h-10 items-center gap-3"><span class="text-sm text-foreground">Project</span><span class="h-6 w-px bg-border" aria-hidden="true"></span><span class="text-sm text-muted-foreground">Settings</span></div>
</div>` },
  ],
};
