import type { CatalogGroup } from "./types";

export const BASE_DISPLAY: CatalogGroup = {
  key: "base-display",
  title: "Base components",
  description: "Buttons, badges, avatars and the small building blocks every interface uses.",
  entries: [
    {
      slug: "avatars",
      name: "Avatars",
      description: "Identify teammates and show their availability.",
      variants: [
        {
          name: "Sizes",
          html: `<div class="flex flex-wrap items-center gap-3">
  <span class="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent ring-2 ring-background">OR</span>
  <span class="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent ring-2 ring-background">OR</span>
  <span class="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent ring-2 ring-background">OR</span>
  <span class="inline-flex size-16 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent ring-2 ring-background">OR</span>
</div>`,
        },
        {
          name: "Online status",
          html: `<span class="relative inline-flex">
  <span class="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent ring-2 ring-background">OR</span>
  <span class="absolute bottom-0 right-0 size-3 rounded-full bg-success ring-2 ring-background">
    <span class="sr-only">Online</span>
  </span>
</span>`,
        },
        {
          name: "Team stack",
          html: `<div class="flex -space-x-2">
  <span class="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent ring-2 ring-background">OR</span>
  <span class="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent ring-2 ring-background">PH</span>
  <span class="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent ring-2 ring-background">LS</span>
  <span class="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent ring-2 ring-background">+4</span>
</div>`,
        },
        {
          name: "Profile label",
          html: `<div class="flex flex-wrap items-center gap-3">
  <span class="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent ring-2 ring-background">OR</span>
  <div>
    <p class="text-sm font-semibold text-foreground">Olivia Rhye</p>
    <p class="text-xs text-muted-foreground">Product designer</p>
  </div>
</div>`,
        },
      ],
    },
    {
      slug: "badges",
      name: "Badges",
      description: "Communicate status and categories in compact labels.",
      variants: [
        {
          name: "Status pills",
          html: `<div class="flex flex-wrap items-center gap-3">
  <span class="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1 text-sm font-medium text-success">Active</span>
  <span class="inline-flex items-center gap-1.5 rounded-full bg-warning/10 px-3 py-1 text-sm font-medium text-warning">Pending</span>
  <span class="inline-flex items-center gap-1.5 rounded-full bg-muted-foreground/10 px-3 py-1 text-sm font-medium text-muted-foreground">Archived</span>
</div>`,
        },
        {
          name: "With dot",
          html: `<span class="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1 text-sm font-medium text-success">
  <span class="size-1.5 rounded-full bg-success"></span>
  Available
</span>`,
        },
        {
          name: "With icon",
          html: `<span class="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-sm font-medium text-accent">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
    <path d="m5 12 4 4L19 6" />
  </svg>
  Verified
</span>`,
        },
        {
          name: "Sizes",
          html: `<div class="flex flex-wrap items-center gap-3">
  <span class="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">Small</span>
  <span class="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-sm font-medium text-accent">Standard</span>
</div>`,
        },
      ],
    },
    {
      slug: "badge-groups",
      name: "Badge groups",
      description: "Highlight announcements with a linked call to action.",
      variants: [
        {
          name: "Feature announcement",
          html: `<a href="#team-dashboard" class="inline-flex flex-wrap items-center gap-3 rounded-full border border-accent/20 bg-accent/10 p-1 pr-4 text-sm text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
  <span class="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-sm font-medium text-accent">New feature</span>
  <span>Check out the team dashboard →</span>
</a>`,
        },
        {
          name: "Release notice",
          html: `<a href="#release-notes" class="inline-flex items-center gap-3 rounded-full border border-border p-1 pr-4 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
  <span class="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">Version 2.4</span>
  Read the release notes →
</a>`,
        },
        {
          name: "Event invitation",
          html: `<a href="#product-session" class="inline-flex flex-wrap items-center gap-3 rounded-lg bg-primary px-4 py-3 text-sm text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
  <span class="border-r border-primary-foreground/30 pr-3 font-semibold">Live session</span>
  <span>Build better workflows with us →</span>
</a>`,
        },
      ],
    },
    {
      slug: "buttons",
      name: "Buttons",
      description: "Trigger actions with clear hierarchy and feedback.",
      variants: [
        {
          name: "Hierarchy",
          html: `<div class="flex flex-wrap items-center gap-3">
  <button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-medium bg-primary text-primary-foreground h-10 px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none" >Save changes</button>
  <button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-medium border border-border bg-background text-foreground shadow-sm h-10 px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none" >Cancel</button>
  <button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-medium text-muted-foreground hover:bg-muted h-10 px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none" >Learn more</button>
  <button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-medium bg-danger text-danger-foreground h-10 px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none" >Delete project</button>
</div>`,
        },
        {
          name: "Sizes",
          html: `<div class="flex flex-wrap items-center gap-3">
  <button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-medium bg-primary text-primary-foreground h-8 px-3 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none" >SM</button>
  <button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-medium bg-primary text-primary-foreground h-10 px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none" >MD</button>
  <button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-medium bg-primary text-primary-foreground h-12 px-5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none" >LG</button>
  <button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-medium bg-primary text-primary-foreground h-14 px-6 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none" >XL</button>
</div>`,
        },
        {
          name: "Leading and trailing icons",
          html: `<div class="flex flex-wrap items-center gap-3">
  <button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-medium bg-primary text-primary-foreground h-10 px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none" >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
    Create project
  </button>
  <button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-medium border border-border bg-background text-foreground shadow-sm h-10 px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none" >
    Continue
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  </button>
</div>`,
        },
        {
          name: "Icon only",
          html: `<button type="button" class="inline-flex items-center justify-center gap-2 rounded-lg font-medium bg-primary text-primary-foreground h-10 px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none" aria-label="Create project">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
</button>`,
        },
        {
          name: "Loading",
          html: `<button type="button" disabled aria-busy="true" class="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground opacity-70 disabled:cursor-wait">
  <svg viewBox="0 0 24 24" fill="none" class="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2" class="opacity-25" />
    <path d="M12 3a9 9 0 0 1 9 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  </svg>
  Saving changes
</button>`,
        },
      ],
    },
    {
      slug: "button-groups",
      name: "Button groups",
      description: "Group related actions into a compact segmented control.",
      variants: [
        {
          name: "Segmented actions",
          html: `<div role="group" aria-label="View options" class="inline-flex rounded-lg border border-border bg-muted p-1 shadow-sm">
  <button type="button" aria-pressed="false" class="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm text-muted-foreground hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Day</button>
  <button type="button" aria-pressed="false" class="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm text-muted-foreground hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Week</button>
  <button type="button" aria-pressed="false" class="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm text-muted-foreground hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Month</button>
</div>`,
        },
        {
          name: "With icons",
          html: `<div role="group" aria-label="View options" class="inline-flex rounded-lg border border-border bg-muted p-1 shadow-sm">
  <button type="button" aria-pressed="false" class="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm text-muted-foreground hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M3 5h18M3 12h18M3 19h18" />
    </svg>
    List
  </button>
  <button type="button" aria-pressed="false" class="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm text-muted-foreground hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
    </svg>
    Grid
  </button>
</div>`,
        },
        {
          name: "Active view",
          html: `<div role="group" aria-label="View options" class="inline-flex rounded-lg border border-border bg-muted p-1 shadow-sm">
  <button type="button" aria-pressed="true" class="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm bg-background text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Overview</button>
  <button type="button" aria-pressed="false" class="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm text-muted-foreground hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Activity</button>
  <button type="button" aria-pressed="false" class="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm text-muted-foreground hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Settings</button>
</div>`,
        },
      ],
    },
    {
      slug: "featured-icons",
      name: "Featured icons",
      description: "Give feature highlights a distinctive visual anchor.",
      variants: [
        {
          name: "Light circle",
          html: `<span class="inline-flex size-14 items-center justify-center rounded-full bg-accent/10 text-accent">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-6" aria-hidden="true">
    <path d="m12 3-8 11h7l-1 7 10-12h-8l1-6Z" />
  </svg>
</span>`,
        },
        {
          name: "Dark square",
          html: `<span class="inline-flex size-14 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-6" aria-hidden="true">
    <path d="m12 3-8 11h7l-1 7 10-12h-8l1-6Z" />
  </svg>
</span>`,
        },
        {
          name: "Outline ring",
          html: `<span class="inline-flex size-14 items-center justify-center rounded-full border border-accent/30 text-accent ring-4 ring-accent/10">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-6" aria-hidden="true">
    <path d="m12 3-8 11h7l-1 7 10-12h-8l1-6Z" />
  </svg>
</span>`,
        },
        {
          name: "Gradient",
          html: `<span class="inline-flex size-14 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-primary text-primary-foreground shadow-lg shadow-accent/20">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-6" aria-hidden="true">
    <path d="m12 3-8 11h7l-1 7 10-12h-8l1-6Z" />
  </svg>
</span>`,
        },
        {
          name: "Beveled tile",
          html: `<span class="inline-flex size-14 items-center justify-center rounded-2xl border border-accent/20 bg-gradient-to-br from-background via-accent/10 to-accent/30 text-accent shadow-lg shadow-accent/15 ring-1 ring-inset ring-background">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-6" aria-hidden="true">
    <path d="m12 3-8 11h7l-1 7 10-12h-8l1-6Z" />
  </svg>
</span>`,
        },
      ],
    },
    {
      slug: "tags",
      name: "Tags",
      description: "Organize selections with removable and countable labels.",
      variants: [
        {
          name: "Closable",
          html: `<div class="flex flex-wrap items-center gap-3">
  <span class="inline-flex items-center gap-2 rounded-lg border border-border bg-background py-1 pl-3 pr-1 text-sm text-foreground">
    Design
    <button type="button" aria-label="Remove Design" class="rounded p-1 text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
        <path d="m6 6 12 12M6 18 18 6" />
      </svg>
    </button>
  </span>
  <span class="inline-flex items-center gap-2 rounded-lg border border-border bg-background py-1 pl-3 pr-1 text-sm text-foreground">
    Engineering
    <button type="button" aria-label="Remove Engineering" class="rounded p-1 text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
        <path d="m6 6 12 12M6 18 18 6" />
      </svg>
    </button>
  </span>
</div>`,
        },
        {
          name: "Checkbox tags",
          html: `<div class="flex flex-wrap items-center gap-3">
  <label class="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-foreground has-[:checked]:border-accent has-[:checked]:bg-accent/10">
    <input type="checkbox" class="size-4 accent-accent" checked />
    Research
  </label>
  <label class="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-foreground has-[:checked]:border-accent has-[:checked]:bg-accent/10">
    <input type="checkbox" class="size-4 accent-accent"  />
    Marketing
  </label>
</div>`,
        },
        {
          name: "With counts",
          html: `<div class="flex flex-wrap items-center gap-3">
  <span class="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-sm text-foreground">
    Projects
    <span class="rounded bg-muted px-1.5 text-xs text-muted-foreground">12</span>
  </span>
  <span class="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-sm text-foreground">
    Archived
    <span class="rounded bg-muted px-1.5 text-xs text-muted-foreground">3</span>
  </span>
</div>`,
        },
      ],
    },
    {
      slug: "progress-indicators",
      name: "Progress indicators",
      description: "Show task completion and multi-step workflow progress.",
      variants: [
        {
          name: "Labeled bar",
          html: `<div class="w-72 space-y-2">
  <div class="flex justify-between text-sm text-foreground">
    <span>Uploading files</span>
    <span>72%</span>
  </div>
  <div role="progressbar" aria-label="Upload progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="72" class="h-2 overflow-hidden rounded-full bg-muted">
    <div class="h-full w-[72%] rounded-full bg-accent"></div>
  </div>
  <p class="text-xs text-muted-foreground">18 of 25 files uploaded</p>
</div>`,
        },
        {
          name: "Circular ring",
          html: `<div role="progressbar" aria-label="Setup progress" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100" class="relative size-28">
  <svg viewBox="0 0 120 120" fill="none" class="size-28 -rotate-90" aria-hidden="true">
    <circle cx="60" cy="60" r="48" stroke-width="8" class="stroke-muted" />
    <circle cx="60" cy="60" r="48" stroke-width="8" stroke-linecap="round" stroke-dasharray="301.6" stroke-dashoffset="75.4" class="stroke-accent" />
  </svg>
  <span class="absolute inset-0 flex items-center justify-center text-xl font-semibold text-foreground">75%</span>
</div>`,
        },
        {
          name: "Step progress",
          html: `<ol aria-label="Checkout progress" class="flex items-center gap-3 text-sm text-muted-foreground">
  <li class="flex items-center gap-2 text-success">
    <span class="flex size-8 items-center justify-center rounded-full bg-success/10">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
        <path d="m5 12 4 4L19 6" />
      </svg>
    </span>
    Details
  </li>
  <li aria-hidden="true" class="h-px w-8 bg-border"></li>
  <li aria-current="step" class="flex items-center gap-2 font-semibold text-accent">
    <span class="flex size-8 items-center justify-center rounded-full bg-accent/10">2</span>
    Review
  </li>
  <li aria-hidden="true" class="h-px w-8 bg-border"></li>
  <li class="flex items-center gap-2">
    <span class="flex size-8 items-center justify-center rounded-full bg-muted">3</span>
    Confirm
  </li>
</ol>`,
        },
      ],
    },
    {
      slug: "rating-stars",
      name: "Rating stars",
      description: "Summarize customer ratings and review distribution.",
      variants: [
        {
          name: "Star row",
          html: `<div aria-label="5 out of 5 stars" class="flex gap-1 text-warning">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5 fill-current" aria-hidden="true">
    <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z" />
  </svg>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5 fill-current" aria-hidden="true">
    <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z" />
  </svg>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5 fill-current" aria-hidden="true">
    <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z" />
  </svg>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5 fill-current" aria-hidden="true">
    <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z" />
  </svg>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5 fill-current" aria-hidden="true">
    <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z" />
  </svg>
</div>`,
        },
        {
          name: "Review badge",
          html: `<a href="#reviews" class="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-card-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
  <span class="font-semibold">4.9</span>
  <span class="text-warning">★</span>
  from 2k reviews
</a>`,
        },
        {
          name: "Rating breakdown",
          html: `<div class="w-64 space-y-3" aria-label="Review distribution">
  <div class="flex items-center gap-3 text-sm text-muted-foreground">
    <span>5 ★</span>
    <div class="h-2 flex-1 rounded-full bg-muted">
      <div class="h-2 w-4/5 rounded-full bg-warning"></div>
    </div>
    <span class="w-9 text-right">80%</span>
  </div>
  <div class="flex items-center gap-3 text-sm text-muted-foreground">
    <span>4 ★</span>
    <div class="h-2 flex-1 rounded-full bg-muted">
      <div class="h-2 w-[15%] rounded-full bg-warning"></div>
    </div>
    <span class="w-9 text-right">15%</span>
  </div>
  <div class="flex items-center gap-3 text-sm text-muted-foreground">
    <span>3 ★</span>
    <div class="h-2 flex-1 rounded-full bg-muted">
      <div class="h-2 w-[5%] rounded-full bg-warning"></div>
    </div>
    <span class="w-9 text-right">5%</span>
  </div>
</div>`,
        },
      ],
    },
    {
      slug: "social-buttons",
      name: "Social buttons",
      description: "Offer recognizable sign-in actions with monochrome brand marks.",
      variants: [
        {
          name: "Brand contrast",
          html: `<div class="flex w-full max-w-sm flex-col gap-3">
  <button type="button" class="inline-flex h-11 items-center justify-center gap-3 rounded-lg px-4 text-sm font-medium bg-primary text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M20 12h-8v3h4.8a5 5 0 1 1-1.3-6.9l2.2-2.2A8 8 0 1 0 20 12Z" />
    </svg>
    Continue with Google
  </button>
  <button type="button" class="inline-flex h-11 items-center justify-center gap-3 rounded-lg px-4 text-sm font-medium bg-primary text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M15 6c1-1 1.5-2.5 1.4-4-1.5.1-3 1-3.8 2.2-.7 1-1 2-.9 3.1M17 8c-2-1-3 .5-5 .5S9 7 7 8c-4 2-3 8 0 12 1 2 3 1 5 .5 2-.5 3 1.5 5-.5 1-1 2-3 2.5-4-3-1-4-5-.5-7Z" />
    </svg>
    Continue with Apple
  </button>
  <button type="button" class="inline-flex h-11 items-center justify-center gap-3 rounded-lg px-4 text-sm font-medium bg-primary text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M9 19c-5 1-5-2-7-2m14 5v-4c0-1-.3-2-1-2.5 4-.5 7-2 7-7 0-1.5-.5-3-1.5-4 .5-1 .5-2.5-.2-3.5-2 0-4 1.5-4 1.5a14 14 0 0 0-8 0S6.3 1 4.3 1c-.7 1-.7 2.5-.2 3.5C3 5.5 2.5 7 2.5 8.5c0 5 3 6.5 7 7-.7.5-1 1.5-1 2.5v4" />
    </svg>
    Continue with GitHub
  </button>
  <button type="button" class="inline-flex h-11 items-center justify-center gap-3 rounded-lg px-4 text-sm font-medium bg-primary text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M4 3h4l12 18h-4ZM20 3 4 21" />
    </svg>
    Continue with X
  </button>
  <button type="button" class="inline-flex h-11 items-center justify-center gap-3 rounded-lg px-4 text-sm font-medium bg-primary text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M14 21v-8h3l.5-4H14V7c0-1 .5-2 2-2h2V2h-3c-3 0-5 2-5 5v2H7v4h3v8" />
    </svg>
    Continue with Facebook
  </button>
</div>`,
        },
        {
          name: "Colour tint",
          html: `<div class="flex w-full max-w-sm flex-col gap-3">
  <button type="button" class="inline-flex h-11 items-center justify-center gap-3 rounded-lg px-4 text-sm font-medium border border-accent/20 bg-accent/10 text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M20 12h-8v3h4.8a5 5 0 1 1-1.3-6.9l2.2-2.2A8 8 0 1 0 20 12Z" />
    </svg>
    Continue with Google
  </button>
  <button type="button" class="inline-flex h-11 items-center justify-center gap-3 rounded-lg px-4 text-sm font-medium border border-accent/20 bg-accent/10 text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M15 6c1-1 1.5-2.5 1.4-4-1.5.1-3 1-3.8 2.2-.7 1-1 2-.9 3.1M17 8c-2-1-3 .5-5 .5S9 7 7 8c-4 2-3 8 0 12 1 2 3 1 5 .5 2-.5 3 1.5 5-.5 1-1 2-3 2.5-4-3-1-4-5-.5-7Z" />
    </svg>
    Continue with Apple
  </button>
  <button type="button" class="inline-flex h-11 items-center justify-center gap-3 rounded-lg px-4 text-sm font-medium border border-accent/20 bg-accent/10 text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M9 19c-5 1-5-2-7-2m14 5v-4c0-1-.3-2-1-2.5 4-.5 7-2 7-7 0-1.5-.5-3-1.5-4 .5-1 .5-2.5-.2-3.5-2 0-4 1.5-4 1.5a14 14 0 0 0-8 0S6.3 1 4.3 1c-.7 1-.7 2.5-.2 3.5C3 5.5 2.5 7 2.5 8.5c0 5 3 6.5 7 7-.7.5-1 1.5-1 2.5v4" />
    </svg>
    Continue with GitHub
  </button>
  <button type="button" class="inline-flex h-11 items-center justify-center gap-3 rounded-lg px-4 text-sm font-medium border border-accent/20 bg-accent/10 text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M4 3h4l12 18h-4ZM20 3 4 21" />
    </svg>
    Continue with X
  </button>
  <button type="button" class="inline-flex h-11 items-center justify-center gap-3 rounded-lg px-4 text-sm font-medium border border-accent/20 bg-accent/10 text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M14 21v-8h3l.5-4H14V7c0-1 .5-2 2-2h2V2h-3c-3 0-5 2-5 5v2H7v4h3v8" />
    </svg>
    Continue with Facebook
  </button>
</div>`,
        },
        {
          name: "Neutral gray",
          html: `<div class="flex w-full max-w-sm flex-col gap-3">
  <button type="button" class="inline-flex h-11 items-center justify-center gap-3 rounded-lg px-4 text-sm font-medium border border-border bg-muted text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M20 12h-8v3h4.8a5 5 0 1 1-1.3-6.9l2.2-2.2A8 8 0 1 0 20 12Z" />
    </svg>
    Continue with Google
  </button>
  <button type="button" class="inline-flex h-11 items-center justify-center gap-3 rounded-lg px-4 text-sm font-medium border border-border bg-muted text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M15 6c1-1 1.5-2.5 1.4-4-1.5.1-3 1-3.8 2.2-.7 1-1 2-.9 3.1M17 8c-2-1-3 .5-5 .5S9 7 7 8c-4 2-3 8 0 12 1 2 3 1 5 .5 2-.5 3 1.5 5-.5 1-1 2-3 2.5-4-3-1-4-5-.5-7Z" />
    </svg>
    Continue with Apple
  </button>
  <button type="button" class="inline-flex h-11 items-center justify-center gap-3 rounded-lg px-4 text-sm font-medium border border-border bg-muted text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M9 19c-5 1-5-2-7-2m14 5v-4c0-1-.3-2-1-2.5 4-.5 7-2 7-7 0-1.5-.5-3-1.5-4 .5-1 .5-2.5-.2-3.5-2 0-4 1.5-4 1.5a14 14 0 0 0-8 0S6.3 1 4.3 1c-.7 1-.7 2.5-.2 3.5C3 5.5 2.5 7 2.5 8.5c0 5 3 6.5 7 7-.7.5-1 1.5-1 2.5v4" />
    </svg>
    Continue with GitHub
  </button>
  <button type="button" class="inline-flex h-11 items-center justify-center gap-3 rounded-lg px-4 text-sm font-medium border border-border bg-muted text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M4 3h4l12 18h-4ZM20 3 4 21" />
    </svg>
    Continue with X
  </button>
  <button type="button" class="inline-flex h-11 items-center justify-center gap-3 rounded-lg px-4 text-sm font-medium border border-border bg-muted text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M14 21v-8h3l.5-4H14V7c0-1 .5-2 2-2h2V2h-3c-3 0-5 2-5 5v2H7v4h3v8" />
    </svg>
    Continue with Facebook
  </button>
</div>`,
        },
      ],
    },
    {
      slug: "app-store-buttons",
      name: "App store buttons",
      description: "Link to mobile apps with clear store download badges.",
      variants: [
        {
          name: "Dark badges",
          html: `<div class="flex flex-wrap items-center gap-3">
  <a href="https://apps.apple.com" class="inline-flex items-center gap-3 rounded-xl border border-primary bg-primary text-primary-foreground px-5 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-8" aria-hidden="true">
      <path d="M15 6c1-1 1.5-2.5 1.4-4-1.5.1-3 1-3.8 2.2-.7 1-1 2-.9 3.1M17 8c-2-1-3 .5-5 .5S9 7 7 8c-4 2-3 8 0 12 1 2 3 1 5 .5 2-.5 3 1.5 5-.5 1-1 2-3 2.5-4-3-1-4-5-.5-7Z" />
    </svg>
    <span>
      <span class="block text-xs">Download on the</span>
      <span class="block text-xl font-semibold leading-tight">App Store</span>
    </span>
  </a>
  <a href="https://play.google.com/store" class="inline-flex items-center gap-3 rounded-xl border border-primary bg-primary text-primary-foreground px-5 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-8" aria-hidden="true">
      <path d="m5 3 14 9-14 9ZM5 3l10 12M5 21 15 9" />
    </svg>
    <span>
      <span class="block text-xs">GET IT ON</span>
      <span class="block text-xl font-semibold leading-tight">Google Play</span>
    </span>
  </a>
</div>`,
        },
        {
          name: "Outline badges",
          html: `<div class="flex flex-wrap items-center gap-3">
  <a href="https://apps.apple.com" class="inline-flex items-center gap-3 rounded-xl border border-primary bg-background text-primary px-5 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-8" aria-hidden="true">
      <path d="M15 6c1-1 1.5-2.5 1.4-4-1.5.1-3 1-3.8 2.2-.7 1-1 2-.9 3.1M17 8c-2-1-3 .5-5 .5S9 7 7 8c-4 2-3 8 0 12 1 2 3 1 5 .5 2-.5 3 1.5 5-.5 1-1 2-3 2.5-4-3-1-4-5-.5-7Z" />
    </svg>
    <span>
      <span class="block text-xs">Download on the</span>
      <span class="block text-xl font-semibold leading-tight">App Store</span>
    </span>
  </a>
  <a href="https://play.google.com/store" class="inline-flex items-center gap-3 rounded-xl border border-primary bg-background text-primary px-5 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-8" aria-hidden="true">
      <path d="m5 3 14 9-14 9ZM5 3l10 12M5 21 15 9" />
    </svg>
    <span>
      <span class="block text-xs">GET IT ON</span>
      <span class="block text-xl font-semibold leading-tight">Google Play</span>
    </span>
  </a>
</div>`,
        },
        {
          name: "Mobile download panel",
          html: `<div class="rounded-2xl border border-border bg-card p-6">
  <h3 class="text-lg font-semibold text-card-foreground">Your workspace, anywhere</h3>
  <p class="mb-5 mt-1 text-sm text-muted-foreground">Download the Acme app for your phone.</p>
  <div class="flex flex-col gap-3 @sm:flex-row">
    <a href="https://apps.apple.com" class="inline-flex items-center gap-3 rounded-xl border border-primary bg-primary text-primary-foreground px-5 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-8" aria-hidden="true">
        <path d="M15 6c1-1 1.5-2.5 1.4-4-1.5.1-3 1-3.8 2.2-.7 1-1 2-.9 3.1M17 8c-2-1-3 .5-5 .5S9 7 7 8c-4 2-3 8 0 12 1 2 3 1 5 .5 2-.5 3 1.5 5-.5 1-1 2-3 2.5-4-3-1-4-5-.5-7Z" />
      </svg>
      <span>
        <span class="block text-xs">Download on the</span>
        <span class="block text-xl font-semibold leading-tight">App Store</span>
      </span>
    </a>
    <a href="https://play.google.com/store" class="inline-flex items-center gap-3 rounded-xl border border-primary bg-background text-primary px-5 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-8" aria-hidden="true">
        <path d="m5 3 14 9-14 9ZM5 3l10 12M5 21 15 9" />
      </svg>
      <span>
        <span class="block text-xs">GET IT ON</span>
        <span class="block text-xl font-semibold leading-tight">Google Play</span>
      </span>
    </a>
  </div>
</div>`,
        },
      ],
    },
    {
      slug: "utility-buttons",
      name: "Utility buttons",
      description: "Provide accessible icon actions for common interface tasks.",
      variants: [
        {
          name: "Outlined actions",
          html: `<div class="flex flex-wrap items-center gap-3">
  <button type="button" aria-label="Copy" class="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-background text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M9 9h12v12H9zM15 5V3H3v12h2" />
    </svg>
  </button>
  <button type="button" aria-label="More" class="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-background text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M5 12h.01M12 12h.01M19 12h.01" />
    </svg>
  </button>
  <button type="button" aria-label="Close" class="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-background text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="m6 6 12 12M6 18 18 6" />
    </svg>
  </button>
  <button type="button" aria-label="Settings" class="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-background text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1Z" />
    </svg>
  </button>
</div>`,
        },
        {
          name: "Quiet actions",
          html: `<div class="flex flex-wrap items-center gap-3">
  <button type="button" aria-label="Copy" class="inline-flex size-10 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M9 9h12v12H9zM15 5V3H3v12h2" />
    </svg>
  </button>
  <button type="button" aria-label="More" class="inline-flex size-10 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M5 12h.01M12 12h.01M19 12h.01" />
    </svg>
  </button>
  <button type="button" aria-label="Close" class="inline-flex size-10 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="m6 6 12 12M6 18 18 6" />
    </svg>
  </button>
  <button type="button" aria-label="Settings" class="inline-flex size-10 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1Z" />
    </svg>
  </button>
</div>`,
        },
        {
          name: "With tooltips",
          html: `<div class="flex flex-wrap items-center gap-3">
  <div class="group relative">
    <button type="button" aria-label="Copy" class="inline-flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
        <path d="M9 9h12v12H9zM15 5V3H3v12h2" />
      </svg>
    </button>
    <span role="tooltip" class="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-primary px-2 py-1 text-xs text-primary-foreground opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none">Copy</span>
  </div>
  <div class="group relative">
    <button type="button" aria-label="More" class="inline-flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
        <path d="M5 12h.01M12 12h.01M19 12h.01" />
      </svg>
    </button>
    <span role="tooltip" class="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-primary px-2 py-1 text-xs text-primary-foreground opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none">More</span>
  </div>
  <div class="group relative">
    <button type="button" aria-label="Close" class="inline-flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
        <path d="m6 6 12 12M6 18 18 6" />
      </svg>
    </button>
    <span role="tooltip" class="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-primary px-2 py-1 text-xs text-primary-foreground opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none">Close</span>
  </div>
  <div class="group relative">
    <button type="button" aria-label="Settings" class="inline-flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
        <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1Z" />
      </svg>
    </button>
    <span role="tooltip" class="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-primary px-2 py-1 text-xs text-primary-foreground opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none">Settings</span>
  </div>
</div>`,
        },
      ],
    },
    {
      slug: "credit-cards",
      name: "Credit cards",
      description: "Display payment card summaries without exposing full account numbers.",
      variants: [
        {
          name: "Everyday card",
          html: `<div aria-label="Everyday card ending in 4242" class="relative w-80 max-w-full overflow-hidden rounded-2xl border border-primary-foreground/20 bg-gradient-to-br from-primary to-accent p-6 text-primary-foreground shadow-xl shadow-foreground/10">
  <div class="flex items-center justify-between">
    <span class="text-sm font-semibold">Acme Business</span>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M8 8c3 2 3 6 0 8m4-11c5 4 5 10 0 14m4-17c7 6 7 14 0 20" />
    </svg>
  </div>
  <div class="my-6 grid h-8 w-11 grid-cols-2 gap-px overflow-hidden rounded-md border border-primary-foreground/40 bg-primary-foreground/20">
    <span class="border-r border-primary-foreground/40"></span>
    <span></span>
    <span class="border-t border-primary-foreground/40"></span>
    <span class="border-t border-primary-foreground/40"></span>
  </div>
  <p class="font-mono text-lg tracking-widest">•••• •••• •••• 4242</p>
  <div class="mt-5 flex items-end justify-between">
    <div>
      <p class="text-xs uppercase tracking-wider opacity-70">Cardholder</p>
      <p class="mt-1 text-sm font-medium">Olivia Rhye</p>
    </div>
    <div class="text-right">
      <p class="text-xs opacity-70">Valid thru</p>
      <p class="mt-1 text-sm">06/28</p>
    </div>
  </div>
</div>`,
        },
        {
          name: "Premium card",
          html: `<div aria-label="Premium card ending in 8080" class="relative w-80 max-w-full overflow-hidden rounded-2xl border border-primary-foreground/20 bg-gradient-to-br from-foreground via-primary to-accent p-6 text-primary-foreground shadow-xl shadow-foreground/10">
  <div class="flex items-center justify-between">
    <span class="text-sm font-semibold">Acme Platinum</span>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M8 8c3 2 3 6 0 8m4-11c5 4 5 10 0 14m4-17c7 6 7 14 0 20" />
    </svg>
  </div>
  <div class="my-6 grid h-8 w-11 grid-cols-2 gap-px overflow-hidden rounded-md border border-primary-foreground/40 bg-primary-foreground/20">
    <span class="border-r border-primary-foreground/40"></span>
    <span></span>
    <span class="border-t border-primary-foreground/40"></span>
    <span class="border-t border-primary-foreground/40"></span>
  </div>
  <p class="font-mono text-lg tracking-widest">•••• •••• •••• 8080</p>
  <div class="mt-5 flex items-end justify-between">
    <div>
      <p class="text-xs uppercase tracking-wider opacity-70">Cardholder</p>
      <p class="mt-1 text-sm font-medium">Olivia Rhye</p>
    </div>
    <div class="text-right">
      <p class="text-xs opacity-70">Valid thru</p>
      <p class="mt-1 text-sm">06/28</p>
    </div>
  </div>
</div>`,
        },
        {
          name: "Growth card",
          html: `<div aria-label="Growth card ending in 1234" class="relative w-80 max-w-full overflow-hidden rounded-2xl border border-primary-foreground/20 bg-gradient-to-br from-primary via-accent to-success p-6 text-primary-foreground shadow-xl shadow-foreground/10">
  <div class="flex items-center justify-between">
    <span class="text-sm font-semibold">Acme Growth</span>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M8 8c3 2 3 6 0 8m4-11c5 4 5 10 0 14m4-17c7 6 7 14 0 20" />
    </svg>
  </div>
  <div class="my-6 grid h-8 w-11 grid-cols-2 gap-px overflow-hidden rounded-md border border-primary-foreground/40 bg-primary-foreground/20">
    <span class="border-r border-primary-foreground/40"></span>
    <span></span>
    <span class="border-t border-primary-foreground/40"></span>
    <span class="border-t border-primary-foreground/40"></span>
  </div>
  <p class="font-mono text-lg tracking-widest">•••• •••• •••• 1234</p>
  <div class="mt-5 flex items-end justify-between">
    <div>
      <p class="text-xs uppercase tracking-wider opacity-70">Cardholder</p>
      <p class="mt-1 text-sm font-medium">Olivia Rhye</p>
    </div>
    <div class="text-right">
      <p class="text-xs opacity-70">Valid thru</p>
      <p class="mt-1 text-sm">06/28</p>
    </div>
  </div>
</div>`,
        },
        {
          name: "Minimal card",
          html: `<div aria-label="Minimal card ending in 9012" class="relative w-80 max-w-full overflow-hidden rounded-2xl border border-primary-foreground/20 bg-gradient-to-br from-muted-foreground to-primary p-6 text-primary-foreground shadow-xl shadow-foreground/10">
  <div class="flex items-center justify-between">
    <span class="text-sm font-semibold">Acme Corporate</span>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M8 8c3 2 3 6 0 8m4-11c5 4 5 10 0 14m4-17c7 6 7 14 0 20" />
    </svg>
  </div>
  <div class="my-6 grid h-8 w-11 grid-cols-2 gap-px overflow-hidden rounded-md border border-primary-foreground/40 bg-primary-foreground/20">
    <span class="border-r border-primary-foreground/40"></span>
    <span></span>
    <span class="border-t border-primary-foreground/40"></span>
    <span class="border-t border-primary-foreground/40"></span>
  </div>
  <p class="font-mono text-lg tracking-widest">•••• •••• •••• 9012</p>
  <div class="mt-5 flex items-end justify-between">
    <div>
      <p class="text-xs uppercase tracking-wider opacity-70">Cardholder</p>
      <p class="mt-1 text-sm font-medium">Olivia Rhye</p>
    </div>
    <div class="text-right">
      <p class="text-xs opacity-70">Valid thru</p>
      <p class="mt-1 text-sm">06/28</p>
    </div>
  </div>
</div>`,
        },
      ],
    },
    {
      slug: "tooltips",
      name: "Tooltips",
      description: "Reveal concise contextual help on hover or keyboard focus.",
      variants: [
        {
          name: "Above",
          html: `<div class="group relative inline-flex">
  <button type="button" aria-describedby="tooltips-1-help" class="rounded-lg border border-border bg-background px-4 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Hover for details</button>
  <span id="tooltips-1-help" role="tooltip" class="pointer-events-none absolute bottom-full mb-3 left-1/2 z-10 w-56 -translate-x-1/2 rounded-lg bg-primary px-3 py-2 text-xs text-primary-foreground opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none">Changes are saved automatically.</span>
</div>`,
        },
        {
          name: "Below",
          html: `<div class="group relative inline-flex">
  <button type="button" aria-describedby="tooltips-2-help" class="rounded-lg border border-border bg-background px-4 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Storage details</button>
  <span id="tooltips-2-help" role="tooltip" class="pointer-events-none absolute top-full mt-3 left-1/2 z-10 w-56 -translate-x-1/2 rounded-lg bg-primary px-3 py-2 text-xs text-primary-foreground opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none">Includes 100 GB of shared storage.</span>
</div>`,
        },
        {
          name: "With arrow",
          html: `<div class="group relative inline-flex">
  <button type="button" aria-describedby="tooltips-3-help" class="rounded-lg border border-border bg-background px-4 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Invite a teammate</button>
  <span id="tooltips-3-help" role="tooltip" class="pointer-events-none absolute bottom-full mb-3 left-1/2 z-10 w-56 -translate-x-1/2 rounded-lg bg-primary px-3 py-2 text-xs text-primary-foreground opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none">
    Invite people by email.
    <span class="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rotate-45 bg-primary"></span>
  </span>
</div>`,
        },
        {
          name: "Rich help",
          html: `<div class="group relative inline-flex">
  <button type="button" aria-describedby="tooltips-4-help" class="rounded-lg border border-border bg-background px-4 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">About permissions</button>
  <span id="tooltips-4-help" role="tooltip" class="pointer-events-none absolute bottom-full mb-3 left-1/2 z-10 w-56 -translate-x-1/2 rounded-lg bg-primary px-3 py-2 text-xs text-primary-foreground opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none">
    <span class="mb-1 block text-sm font-semibold">Workspace permissions</span>
    <span class="block opacity-80">Admins can manage members, billing, and workspace settings.</span>
  </span>
</div>`,
        },
      ],
    },
  ],
};
