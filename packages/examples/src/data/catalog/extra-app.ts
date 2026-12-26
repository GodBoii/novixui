import type { CatalogEntry } from "./types";

export const EXTRA_APP: CatalogEntry[] = [
  {
    slug: "accordions",
    name: "Accordions",
    description: "Reveal supporting details in compact, keyboard-accessible disclosure panels.",
    variants: [
      {
        name: "Simple",
        html: `<section class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)]">
<h3 class="mb-3 text-lg font-semibold">Workspace essentials</h3>
<div class="">
<details class="group border-b border-border last:border-0" open>
  <summary class="flex cursor-pointer list-none items-center gap-3 py-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden"><span class="flex-1">Can I invite my team?</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 transition duration-300 group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>
  <p class="pb-5 leading-relaxed text-muted-foreground">Yes. Invite teammates from Workspace settings and choose a role for each person.</p>
</details>
<details class="group border-b border-border last:border-0">
  <summary class="flex cursor-pointer list-none items-center gap-3 py-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden"><span class="flex-1">How does billing work?</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 transition duration-300 group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>
  <p class="pb-5 leading-relaxed text-muted-foreground">Plans are billed monthly, with one invoice for your entire workspace.</p>
</details>
<details class="group border-b border-border last:border-0">
  <summary class="flex cursor-pointer list-none items-center gap-3 py-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden"><span class="flex-1">Can I export my work?</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 transition duration-300 group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>
  <p class="pb-5 leading-relaxed text-muted-foreground">Export projects at any time as CSV or PDF from the project menu.</p>
</details>
</div>
</section>`,
      },
      {
        name: "Bordered cards",
        html: `<section class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)]">
<h3 class="mb-3 text-lg font-semibold">Workspace essentials</h3>
<div class="space-y-3">
<details class="group rounded-xl border border-border px-4" open>
  <summary class="flex cursor-pointer list-none items-center gap-3 py-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden"><span class="flex-1">Can I invite my team?</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 transition duration-300 group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>
  <p class="pb-5 leading-relaxed text-muted-foreground">Yes. Invite teammates from Workspace settings and choose a role for each person.</p>
</details>
<details class="group rounded-xl border border-border px-4">
  <summary class="flex cursor-pointer list-none items-center gap-3 py-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden"><span class="flex-1">How does billing work?</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 transition duration-300 group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>
  <p class="pb-5 leading-relaxed text-muted-foreground">Plans are billed monthly, with one invoice for your entire workspace.</p>
</details>
<details class="group rounded-xl border border-border px-4">
  <summary class="flex cursor-pointer list-none items-center gap-3 py-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden"><span class="flex-1">Can I export my work?</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 transition duration-300 group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>
  <p class="pb-5 leading-relaxed text-muted-foreground">Export projects at any time as CSV or PDF from the project menu.</p>
</details>
</div>
</section>`,
      },
      {
        name: "With icons",
        html: `<section class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)]">
<h3 class="mb-3 text-lg font-semibold">Workspace essentials</h3>
<div class="">
<details class="group border-b border-border last:border-0" open>
  <summary class="flex cursor-pointer list-none items-center gap-3 py-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 text-accent" aria-hidden="true"><path d="M4 4h16v16H4zM8 8h8M8 12h5" /></svg><span class="flex-1">Can I invite my team?</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 transition duration-300 group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>
  <p class="pb-5 leading-relaxed text-muted-foreground">Yes. Invite teammates from Workspace settings and choose a role for each person.</p>
</details>
<details class="group border-b border-border last:border-0">
  <summary class="flex cursor-pointer list-none items-center gap-3 py-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 text-accent" aria-hidden="true"><path d="M4 4h16v16H4zM8 8h8M8 12h5" /></svg><span class="flex-1">How does billing work?</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 transition duration-300 group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>
  <p class="pb-5 leading-relaxed text-muted-foreground">Plans are billed monthly, with one invoice for your entire workspace.</p>
</details>
<details class="group border-b border-border last:border-0">
  <summary class="flex cursor-pointer list-none items-center gap-3 py-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 text-accent" aria-hidden="true"><path d="M4 4h16v16H4zM8 8h8M8 12h5" /></svg><span class="flex-1">Can I export my work?</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 transition duration-300 group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>
  <p class="pb-5 leading-relaxed text-muted-foreground">Export projects at any time as CSV or PDF from the project menu.</p>
</details>
</div>
</section>`,
      },
      {
        name: "FAQ with plus/minus",
        html: `<section class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)]">
<h3 class="mb-3 text-lg font-semibold">Frequently asked questions</h3>
<div class="">
<details class="group border-b border-border last:border-0" open>
  <summary class="flex cursor-pointer list-none items-center gap-3 py-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden"><span class="flex-1">Can I invite my team?</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 group-open:hidden" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 hidden group-open:block" aria-hidden="true"><path d="M5 12h14" /></svg></summary>
  <p class="pb-5 leading-relaxed text-muted-foreground">Yes. Invite teammates from Workspace settings and choose a role for each person.</p>
</details>
<details class="group border-b border-border last:border-0">
  <summary class="flex cursor-pointer list-none items-center gap-3 py-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden"><span class="flex-1">How does billing work?</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 group-open:hidden" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 hidden group-open:block" aria-hidden="true"><path d="M5 12h14" /></svg></summary>
  <p class="pb-5 leading-relaxed text-muted-foreground">Plans are billed monthly, with one invoice for your entire workspace.</p>
</details>
<details class="group border-b border-border last:border-0">
  <summary class="flex cursor-pointer list-none items-center gap-3 py-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden"><span class="flex-1">Can I export my work?</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 group-open:hidden" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 hidden group-open:block" aria-hidden="true"><path d="M5 12h14" /></svg></summary>
  <p class="pb-5 leading-relaxed text-muted-foreground">Export projects at any time as CSV or PDF from the project menu.</p>
</details>
</div>
</section>`,
      },
    ],
  },
  {
    slug: "toasts",
    name: "Toasts",
    description: "Deliver concise feedback with clear status and optional recovery actions.",
    variants: [
      {
        name: "Success",
        html: `<div role="status" class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)] flex items-start gap-3 p-4">
<span class="rounded-full bg-success/10 p-2 text-success"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 " aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg></span>
<div class="min-w-0 flex-1"><p class="font-semibold">Changes saved</p><p class="mt-1 text-xs leading-relaxed text-muted-foreground">Your workspace is up to date.</p></div>

</div>`,
      },
      {
        name: "Error with retry",
        html: `<div role="status" class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)] flex items-start gap-3 p-4">
<span class="rounded-full bg-danger/10 p-2 text-danger"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 " aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg></span>
<div class="min-w-0 flex-1"><p class="font-semibold">Upload interrupted</p><p class="mt-1 text-xs leading-relaxed text-muted-foreground">Check your connection and try again.</p></div>
<button type="button" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-xs font-medium transition duration-300 hover:-translate-y-0.5 active:translate-y-px motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Retry</button>
</div>`,
      },
      {
        name: "With undo action",
        html: `<div role="status" class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)] flex items-start gap-3 p-4">
<span class="rounded-full bg-success/10 p-2 text-success"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 " aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg></span>
<div class="min-w-0 flex-1"><p class="font-semibold">Project archived</p><p class="mt-1 text-xs leading-relaxed text-muted-foreground">Atlas has been moved to your archive.</p></div>
<button type="button" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-xs font-medium transition duration-300 hover:-translate-y-0.5 active:translate-y-px motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Undo</button>
</div>`,
      },
      {
        name: "Stacked toasts",
        html: `<div class="w-full max-w-md space-y-3">
<div role="status" class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)] flex items-start gap-3 p-4">
<span class="rounded-full bg-success/10 p-2 text-success"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 " aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg></span>
<div class="min-w-0 flex-1"><p class="font-semibold">Export ready</p><p class="mt-1 text-xs leading-relaxed text-muted-foreground">Your weekly report is ready to download.</p></div>

</div>
<div role="status" class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)] flex items-start gap-3 p-4">
<span class="rounded-full bg-success/10 p-2 text-success"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 " aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg></span>
<div class="min-w-0 flex-1"><p class="font-semibold">Invitation sent</p><p class="mt-1 text-xs leading-relaxed text-muted-foreground">Jamie will receive an email shortly.</p></div>

</div>
<p class="text-center text-xs text-muted-foreground">2 recent notifications</p>
</div>`,
      },
    ],
  },
  {
    slug: "timelines",
    name: "Timelines",
    description: "Connect milestones, deliveries, and releases in a clear chronological sequence.",
    variants: [
      {
        name: "Vertical simple",
        html: `<section class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)]"><h3 class="mb-6 text-lg font-semibold">Project journey</h3>
<ol class="ml-4 border-l border-border">
<li class="relative pb-7 pl-12 last:pb-0"><span class="absolute -left-4 top-0 flex size-8 items-center justify-center rounded-full border border-border bg-surface-elevated text-accent"><span class="size-2 rounded-full bg-current"></span></span><p class="text-xs text-muted-foreground">09:00</p><h4 class="mt-1 font-semibold">Project created</h4><p class="mt-1 text-xs leading-relaxed text-muted-foreground">A new space for your next big idea.</p></li>
<li class="relative pb-7 pl-12 last:pb-0"><span class="absolute -left-4 top-0 flex size-8 items-center justify-center rounded-full border border-border bg-surface-elevated text-accent"><span class="size-2 rounded-full bg-current"></span></span><p class="text-xs text-muted-foreground">09:15</p><h4 class="mt-1 font-semibold">Team invited</h4><p class="mt-1 text-xs leading-relaxed text-muted-foreground">Olivia and James joined the workspace.</p></li>
<li class="relative pb-7 pl-12 last:pb-0"><span class="absolute -left-4 top-0 flex size-8 items-center justify-center rounded-full border border-border bg-surface-elevated text-accent"><span class="size-2 rounded-full bg-current"></span></span><p class="text-xs text-muted-foreground">10:30</p><h4 class="mt-1 font-semibold">First milestone</h4><p class="mt-1 text-xs leading-relaxed text-muted-foreground">Discovery is ready for review.</p></li>
</ol></section>`,
      },
      {
        name: "With icons",
        html: `<section class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)]"><h3 class="mb-6 text-lg font-semibold">Project journey</h3>
<ol class="ml-4 border-l border-border">
<li class="relative pb-7 pl-12 last:pb-0"><span class="absolute -left-4 top-0 flex size-8 items-center justify-center rounded-full border border-border bg-surface-elevated text-accent"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 " aria-hidden="true"><path d="M12 8v4l3 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0" /></svg></span><p class="text-xs text-muted-foreground">09:00</p><h4 class="mt-1 font-semibold">Project created</h4><p class="mt-1 text-xs leading-relaxed text-muted-foreground">A new space for your next big idea.</p></li>
<li class="relative pb-7 pl-12 last:pb-0"><span class="absolute -left-4 top-0 flex size-8 items-center justify-center rounded-full border border-border bg-surface-elevated text-accent"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 " aria-hidden="true"><path d="M12 8v4l3 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0" /></svg></span><p class="text-xs text-muted-foreground">09:15</p><h4 class="mt-1 font-semibold">Team invited</h4><p class="mt-1 text-xs leading-relaxed text-muted-foreground">Olivia and James joined the workspace.</p></li>
<li class="relative pb-7 pl-12 last:pb-0"><span class="absolute -left-4 top-0 flex size-8 items-center justify-center rounded-full border border-border bg-surface-elevated text-accent"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 " aria-hidden="true"><path d="M12 8v4l3 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0" /></svg></span><p class="text-xs text-muted-foreground">10:30</p><h4 class="mt-1 font-semibold">First milestone</h4><p class="mt-1 text-xs leading-relaxed text-muted-foreground">Discovery is ready for review.</p></li>
</ol></section>`,
      },
      {
        name: "Order tracking",
        html: `<section class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)]"><h3 class="mb-6 text-lg font-semibold">Order #AT-2048</h3>
<ol class="ml-4 border-l border-border">
<li class="relative pb-7 pl-12 last:pb-0"><span class="absolute -left-4 top-0 flex size-8 items-center justify-center rounded-full border border-border bg-surface-elevated text-accent"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 " aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg></span><p class="text-xs text-muted-foreground">May 14</p><h4 class="mt-1 font-semibold">Order confirmed</h4><p class="mt-1 text-xs leading-relaxed text-muted-foreground">Payment received. Thank you!</p></li>
<li class="relative pb-7 pl-12 last:pb-0" aria-current="step"><span class="absolute -left-4 top-0 flex size-8 items-center justify-center rounded-full border border-border bg-surface-elevated text-accent"><span class="size-2 rounded-full bg-current"></span></span><p class="text-xs text-muted-foreground">May 15 · In transit</p><h4 class="mt-1 font-semibold">On the way</h4><p class="mt-1 text-xs leading-relaxed text-muted-foreground">Your parcel is with the courier.</p></li>
<li class="relative pb-7 pl-12 last:pb-0"><span class="absolute -left-4 top-0 flex size-8 items-center justify-center rounded-full border border-border bg-surface-elevated text-muted-foreground"><span class="size-2 rounded-full bg-current"></span></span><p class="text-xs text-muted-foreground">May 16</p><h4 class="mt-1 font-semibold">Out for delivery</h4><p class="mt-1 text-xs leading-relaxed text-muted-foreground">Estimated arrival before 6 pm.</p></li>
</ol></section>`,
      },
      {
        name: "Changelog style",
        html: `<section class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)]"><h3 class="mb-6 text-lg font-semibold">Release notes</h3>
<ol class="ml-4 border-l border-border">
<li class="relative pb-7 pl-12 last:pb-0"><span class="absolute -left-4 top-0 flex size-8 items-center justify-center rounded-full border border-border bg-surface-elevated text-accent"><span class="size-2 rounded-full bg-current"></span></span><p class="text-xs text-muted-foreground">May 16</p><h4 class="mt-1 font-semibold">Version 2.8</h4><p class="mt-1 text-xs leading-relaxed text-muted-foreground">Shared dashboards and faster search.</p></li>
<li class="relative pb-7 pl-12 last:pb-0"><span class="absolute -left-4 top-0 flex size-8 items-center justify-center rounded-full border border-border bg-surface-elevated text-accent"><span class="size-2 rounded-full bg-current"></span></span><p class="text-xs text-muted-foreground">May 02</p><h4 class="mt-1 font-semibold">Version 2.7</h4><p class="mt-1 text-xs leading-relaxed text-muted-foreground">New keyboard shortcuts for projects.</p></li>
<li class="relative pb-7 pl-12 last:pb-0"><span class="absolute -left-4 top-0 flex size-8 items-center justify-center rounded-full border border-border bg-surface-elevated text-accent"><span class="size-2 rounded-full bg-current"></span></span><p class="text-xs text-muted-foreground">Apr 18</p><h4 class="mt-1 font-semibold">Version 2.6</h4><p class="mt-1 text-xs leading-relaxed text-muted-foreground">Improved CSV export reliability.</p></li>
</ol></section>`,
      },
    ],
  },
  {
    slug: "chat-messages",
    name: "Chat messages",
    description: "Keep conversations personal with readable messages and lightweight composition tools.",
    variants: [
      {
        name: "Incoming/outgoing bubbles",
        html: `<div class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)] space-y-4"><p class="max-w-[85%] rounded-2xl rounded-bl-sm bg-muted p-4">Do you have a moment to review the new dashboard?</p><p class="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-primary p-4 text-primary-foreground">Absolutely. Sending my notes in a few minutes.</p></div>`,
      },
      {
        name: "With avatars & timestamps",
        html: `<div class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)] space-y-6"><div class="flex items-start gap-3"><span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-semibold text-accent">OR</span><div><p class="mb-2 text-xs text-muted-foreground">Olivia · 10:42 AM</p><p class="rounded-2xl rounded-tl-sm bg-muted p-3">The latest mockups are ready for you.</p></div></div><div class="flex items-start justify-end gap-3"><div><p class="mb-2 text-right text-xs text-muted-foreground">You · 10:43 AM</p><p class="rounded-2xl rounded-tr-sm bg-primary p-3 text-primary-foreground">These look great. Thank you!</p></div><span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">JD</span></div></div>`,
      },
      {
        name: "Typing indicator",
        html: `<div class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)]"><p class="mb-3 text-xs text-muted-foreground">Olivia is typing</p><div role="status" class="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-muted px-5 py-4"><span class="sr-only">Olivia is typing a message</span><span aria-hidden="true" class="size-2 animate-bounce rounded-full bg-muted-foreground motion-reduce:animate-none"></span><span aria-hidden="true" class="size-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:150ms] motion-reduce:animate-none"></span><span aria-hidden="true" class="size-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:300ms] motion-reduce:animate-none"></span></div></div>`,
      },
      {
        name: "Message composer bar",
        html: `<div class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)]"><label for="chat-messages-composer" class="mb-3 block font-medium">Message the team</label><textarea id="chat-messages-composer" rows="3" placeholder="Share an update…" class="w-full resize-none rounded-xl border border-input bg-background p-3 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"></textarea><div class="mt-3 flex items-center justify-between"><button type="button" aria-label="Attach a file" class="rounded-lg p-2 text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 " aria-hidden="true"><path d="m21 11-8 8a5 5 0 0 1-7-7l9-9a3 3 0 0 1 4 4l-9 9a1 1 0 0 1-2-2l8-8" /></svg></button><button type="button" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-xs font-medium transition duration-300 hover:-translate-y-0.5 active:translate-y-px motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Send message →</button></div></div>`,
      },
    ],
  },
  {
    slug: "charts",
    name: "Charts",
    description: "Turn key metrics into glanceable visual summaries with accessible supporting figures.",
    variants: [
      {
        name: "Bar chart card",
        html: `<section class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)]"><p class="text-xs font-medium text-muted-foreground">Weekly activity</p><div class="mt-2 flex items-baseline justify-between"><h3 class="text-3xl font-semibold tracking-tight">1,284</h3><span class="text-xs text-success">↑ 12.8% this week</span></div><div role="img" aria-label="Activity Monday to Sunday: 38, 58, 45, 72, 62, 88, 76" class="mt-6 flex h-40 items-end gap-3 border-b border-border">
<div class="flex h-full flex-1 flex-col justify-end gap-3"><div class="h-[38%] rounded-t-lg bg-accent/40"></div><span class="text-center text-xs text-muted-foreground">M</span></div>
<div class="flex h-full flex-1 flex-col justify-end gap-3"><div class="h-[58%] rounded-t-lg bg-accent/40"></div><span class="text-center text-xs text-muted-foreground">T</span></div>
<div class="flex h-full flex-1 flex-col justify-end gap-3"><div class="h-[45%] rounded-t-lg bg-accent/40"></div><span class="text-center text-xs text-muted-foreground">W</span></div>
<div class="flex h-full flex-1 flex-col justify-end gap-3"><div class="h-[72%] rounded-t-lg bg-accent/40"></div><span class="text-center text-xs text-muted-foreground">T</span></div>
<div class="flex h-full flex-1 flex-col justify-end gap-3"><div class="h-[62%] rounded-t-lg bg-accent/40"></div><span class="text-center text-xs text-muted-foreground">F</span></div>
<div class="flex h-full flex-1 flex-col justify-end gap-3"><div class="h-[88%] rounded-t-lg bg-accent"></div><span class="text-center text-xs text-muted-foreground">S</span></div>
<div class="flex h-full flex-1 flex-col justify-end gap-3"><div class="h-[76%] rounded-t-lg bg-accent"></div><span class="text-center text-xs text-muted-foreground">S</span></div>
</div></section>`,
      },
      {
        name: "Line/area sparkline card",
        html: `<section class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)]"><p class="text-xs text-muted-foreground">Monthly revenue</p><h3 class="mt-2 text-3xl font-semibold tracking-tight">$24,680</h3><p class="mt-2 text-xs text-success">↑ 18.4% vs. last month</p><svg viewBox="0 0 300 100" role="img" aria-label="Revenue trending upward across the month" class="mt-6 h-28 w-full text-accent"><path d="M0 85 30 70 60 76 90 50 120 58 150 35 180 42 210 20 240 29 270 10 300 5V100H0Z" fill="currentColor" class="opacity-10" /><polyline points="0,85 30,70 60,76 90,50 120,58 150,35 180,42 210,20 240,29 270,10 300,5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /></svg><div class="mt-2 flex justify-between text-xs text-muted-foreground"><span>Jun 1</span><span>Jun 30</span></div></section>`,
      },
      {
        name: "Donut chart",
        html: `<section class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)]"><h3 class="font-semibold">Storage usage</h3><div class="relative mx-auto my-6 size-44"><svg viewBox="0 0 120 120" role="img" aria-label="Storage: 70 percent used, 30 percent available" class="size-full -rotate-90"><circle cx="60" cy="60" r="48" fill="none" stroke="currentColor" stroke-width="12" class="text-muted" /><circle cx="60" cy="60" r="48" fill="none" stroke="currentColor" stroke-width="12" stroke-dasharray="211.1 301.6" stroke-linecap="round" class="text-accent" /></svg><div class="absolute inset-0 flex flex-col items-center justify-center"><strong class="text-3xl font-semibold">70%</strong><span class="text-xs text-muted-foreground">used</span></div></div><div class="flex justify-between border-t border-border pt-4 text-xs"><span class="text-accent">Used · 70 GB</span><span class="text-muted-foreground">Available · 30 GB</span></div></section>`,
      },
      {
        name: "Progress breakdown list",
        html: `<section class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)]"><h3 class="font-semibold">Traffic sources</h3><p class="mt-1 text-xs text-muted-foreground">2,400 visits in the last 30 days</p><div class="mt-6 space-y-5"><div><div class="mb-2 flex justify-between text-xs"><span>Organic search</span><span class="text-muted-foreground">55% · 1,320</span></div><div role="progressbar" aria-label="Organic search" aria-valuenow="55" aria-valuemin="0" aria-valuemax="100" class="h-2 overflow-hidden rounded-full bg-muted"><div class="h-full w-[55%] rounded-full bg-accent"></div></div></div><div><div class="mb-2 flex justify-between text-xs"><span>Direct</span><span class="text-muted-foreground">30% · 720</span></div><div role="progressbar" aria-label="Direct" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100" class="h-2 overflow-hidden rounded-full bg-muted"><div class="h-full w-[30%] rounded-full bg-primary"></div></div></div><div><div class="mb-2 flex justify-between text-xs"><span>Referrals</span><span class="text-muted-foreground">15% · 360</span></div><div role="progressbar" aria-label="Referrals" aria-valuenow="15" aria-valuemin="0" aria-valuemax="100" class="h-2 overflow-hidden rounded-full bg-muted"><div class="h-full w-[15%] rounded-full bg-success"></div></div></div></div></section>`,
      },
    ],
  },
  {
    slug: "popovers",
    name: "Popovers",
    description: "Present focused contextual information and quick actions in open floating panels.",
    variants: [
      {
        name: "Info popover with arrow",
        html: `<div class="w-full max-w-sm py-4"><p class="mb-5 text-center text-sm text-muted-foreground">What is a workspace?</p><div class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)] relative"><span aria-hidden="true" class="absolute -top-2 left-1/2 size-4 -translate-x-1/2 rotate-45 border-l border-t border-border bg-surface-elevated"></span><h3 class="font-semibold">A home for your team</h3><p class="mt-2 leading-relaxed text-muted-foreground">Keep projects, files, and conversations together in one shared space.</p><a href="#workspace-guide" class="mt-4 inline-block text-xs font-medium text-accent underline underline-offset-4">Read the workspace guide →</a></div></div>`,
      },
      {
        name: "Profile hover card",
        html: `<section class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)]"><div class="flex items-center gap-3"><span class="flex size-12 items-center justify-center rounded-full bg-accent/10 font-semibold text-accent">OR</span><div><h3 class="font-semibold">Olivia Rhye</h3><p class="text-xs text-muted-foreground">@olivia · Product designer</p></div></div><p class="mt-4 leading-relaxed text-muted-foreground">Building thoughtful tools for teams. Currently shaping the Atlas design system.</p><p class="mt-4 flex items-center gap-2 text-xs text-success"><span class="size-1.5 rounded-full bg-success"></span>Available for collaboration</p><div class="mt-5 border-t border-border pt-4"><button type="button" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-xs font-medium transition duration-300 hover:-translate-y-0.5 active:translate-y-px motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">View profile</button></div></section>`,
      },
      {
        name: "Share popover",
        html: `<section class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)]"><h3 class="font-semibold">Share this project</h3><p class="mt-1 text-xs text-muted-foreground">Anyone with the link can view.</p><label for="popovers-share-link" class="mb-2 mt-5 block text-xs font-medium">Project link</label><div class="flex gap-2"><input id="popovers-share-link" readonly value="https://atlas.app/p/launch" class="min-w-0 flex-1 rounded-lg border border-input bg-background px-3 py-2 text-xs text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /><button type="button" class="rounded-lg border border-border bg-surface-elevated px-3 py-2 text-xs font-medium transition duration-300 hover:-translate-y-0.5 active:translate-y-px motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Copy link</button></div><p class="mt-4 text-xs text-muted-foreground">Only workspace members can edit.</p></section>`,
      },
      {
        name: "Settings menu popover",
        html: `<nav aria-label="Workspace settings" class="w-full max-w-md rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-6 text-sm text-foreground shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--color-background)_70%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_25%,transparent)] max-w-xs p-2"><p class="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Workspace</p><a href="#general-settings" class="flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 " aria-hidden="true"><path d="M4 4h16v16H4zM8 8h8M8 12h5" /></svg><span class="flex-1">General settings</span><span aria-hidden="true" class="text-muted-foreground">›</span></a><a href="#team-members" class="flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 " aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M20 8v6M17 11h6" /></svg><span class="flex-1">Team members</span><span aria-hidden="true" class="text-muted-foreground">›</span></a><a href="#billing-plans" class="flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0 " aria-hidden="true"><path d="M3 5h18v14H3zM3 10h18M7 15h3" /></svg><span class="flex-1">Billing & plans</span><span aria-hidden="true" class="text-muted-foreground">›</span></a><div class="mt-2 border-t border-border p-1"><button type="button" class="w-full rounded-xl px-3 py-3 text-left text-danger hover:bg-danger/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Leave workspace</button></div></nav>`,
      },
    ],
  },
];
