import type { CatalogGroup } from "./types";

export const APP_UI: CatalogGroup = {
  key: "app",
  title: "Application UI",
  description: "Alerts, tables, modals and the patterns that make dashboards and apps feel finished.",
  entries: [
    {
      slug: "alerts",
      name: "Alerts",
      description: "Communicate important updates and actionable feedback.",
      variants: [
        {
          name: "Information",
          html: `<div class="w-full max-w-lg rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-sm shadow-foreground/5 border-accent/30 ">
  <div class="flex items-start gap-3 text-accent">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
      <path d="M12 11v6M12 7h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0" />
    </svg>
    <div class="flex-1">
      <h3 class="font-semibold">
        Scheduled maintenance
      </h3>
      <p class="mt-1 text-muted-foreground">
        We will be back online by 10:00 UTC.
      </p>
      <div class="mt-3 flex gap-2">
        <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          View details
        </button>
        <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          Learn more
        </button>
      </div>
    </div>
    <button type="button" aria-label="Dismiss notification" class="rounded-md p-1 text-muted-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="m6 6 12 12M6 18 18 6" />
      </svg>
    </button>
  </div>
</div>`,
        },
        {
          name: "Success",
          html: `<div class="w-full max-w-lg rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-sm shadow-foreground/5 border-success/30 ">
  <div class="flex items-start gap-3 text-success">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
      <path d="M12 11v6M12 7h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0" />
    </svg>
    <div class="flex-1">
      <h3 class="font-semibold">
        Project published
      </h3>
      <p class="mt-1 text-muted-foreground">
        Your workspace can now access the latest release.
      </p>
      <div class="mt-3 flex gap-2">
        <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          View details
        </button>
        <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          Learn more
        </button>
      </div>
    </div>
    <button type="button" aria-label="Dismiss notification" class="rounded-md p-1 text-muted-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="m6 6 12 12M6 18 18 6" />
      </svg>
    </button>
  </div>
</div>`,
        },
        {
          name: "Warning banner",
          html: `<div class="w-full max-w-lg rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-sm shadow-foreground/5 border-warning/30 ">
  <div class="flex items-start gap-3 text-warning">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
      <path d="M12 11v6M12 7h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0" />
    </svg>
    <div class="flex-1">
      <h3 class="font-semibold">
        Your trial ends in 3 days
      </h3>
      <p class="mt-1 text-muted-foreground">
        Choose a plan to keep your team connected.
      </p>
      <div class="mt-3 flex gap-2">
        <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          View details
        </button>
        <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          Learn more
        </button>
      </div>
    </div>
    <button type="button" aria-label="Dismiss notification" class="rounded-md p-1 text-muted-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="m6 6 12 12M6 18 18 6" />
      </svg>
    </button>
  </div>
</div>`,
        },
        {
          name: "Danger toast",
          html: `<div class="w-full max-w-lg rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-sm shadow-foreground/5 border-danger/30 shadow-lg">
  <div class="flex items-start gap-3 text-danger">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
      <path d="M12 11v6M12 7h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0" />
    </svg>
    <div class="flex-1">
      <h3 class="font-semibold">
        Upload interrupted
      </h3>
      <p class="mt-1 text-muted-foreground">
        Check your connection and try again.
      </p>
      <div class="mt-3 flex gap-2">
        <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          View details
        </button>
        <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          Try again
        </button>
      </div>
    </div>
    <button type="button" aria-label="Dismiss notification" class="rounded-md p-1 text-muted-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="m6 6 12 12M6 18 18 6" />
      </svg>
    </button>
  </div>
</div>`,
        },
      ],
    },
    {
      slug: "breadcrumbs",
      name: "Breadcrumbs",
      description: "Show the current location within a workspace hierarchy.",
      variants: [
        {
          name: "Text",
          html: `<nav aria-label="Breadcrumb" class="">
  <ol class="flex items-center gap-3 text-sm text-muted-foreground">
    <li class="flex items-center gap-2">
      <a href="#" class="hover:text-foreground">
        Workspace
      </a>
    </li>
    <li class="flex items-center gap-2">
      <span aria-hidden="true">
        /
      </span>
      <a href="#" class="hover:text-foreground">
        Projects
      </a>
    </li>
    <li class="flex items-center gap-2">
      <span aria-hidden="true">
        /
      </span>
      <span aria-current="page" class="font-medium text-foreground">
        Website redesign
      </span>
    </li>
  </ol>
</nav>`,
        },
        {
          name: "Icon chevrons",
          html: `<nav aria-label="Breadcrumb" class="">
  <ol class="flex items-center gap-3 text-sm text-muted-foreground">
    <li class="flex items-center gap-2">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
      </svg>
      <a href="#" class="hover:text-foreground">
        Workspace
      </a>
    </li>
    <li class="flex items-center gap-2">
      <span aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
          <path d="m9 5 7 7-7 7" />
        </svg>
      </span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
      </svg>
      <a href="#" class="hover:text-foreground">
        Projects
      </a>
    </li>
    <li class="flex items-center gap-2">
      <span aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
          <path d="m9 5 7 7-7 7" />
        </svg>
      </span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
      </svg>
      <span aria-current="page" class="font-medium text-foreground">
        Website redesign
      </span>
    </li>
  </ol>
</nav>`,
        },
        {
          name: "Pill trail",
          html: `<nav aria-label="Breadcrumb" class="rounded-full border border-border bg-subtle px-4 py-2">
  <ol class="flex items-center gap-3 text-sm text-muted-foreground">
    <li class="flex items-center gap-2">
      <a href="#" class="hover:text-foreground">
        Workspace
      </a>
    </li>
    <li class="flex items-center gap-2">
      <span aria-hidden="true">
        /
      </span>
      <a href="#" class="hover:text-foreground">
        Projects
      </a>
    </li>
    <li class="flex items-center gap-2">
      <span aria-hidden="true">
        /
      </span>
      <span aria-current="page" class="font-medium text-foreground">
        Website redesign
      </span>
    </li>
  </ol>
</nav>`,
        },
      ],
    },
    {
      slug: "tabs",
      name: "Tabs",
      description: "Switch between related views within the same context.",
      variants: [
        {
          name: "Underline",
          html: `<div class="flex w-full max-w-lg border-b border-border" role="group" aria-label="Project views">
  <label class="cursor-pointer px-4 py-2 text-sm text-muted-foreground has-[:checked]:text-foreground has-[:checked]:border-b-2 has-[:checked]:border-primary">
    <input type="radio" name="tabs-0" class="sr-only" checked />
     Overview
  </label>
  <label class="cursor-pointer px-4 py-2 text-sm text-muted-foreground has-[:checked]:text-foreground has-[:checked]:border-b-2 has-[:checked]:border-primary">
    <input type="radio" name="tabs-0" class="sr-only" />
     Activity
  </label>
  <label class="cursor-pointer px-4 py-2 text-sm text-muted-foreground has-[:checked]:text-foreground has-[:checked]:border-b-2 has-[:checked]:border-primary">
    <input type="radio" name="tabs-0" class="sr-only" />
     Settings
  </label>
</div>`,
        },
        {
          name: "Pills",
          html: `<div class="flex w-full max-w-lg gap-2" role="group" aria-label="Project views">
  <label class="cursor-pointer px-4 py-2 text-sm text-muted-foreground has-[:checked]:text-foreground has-[:checked]:border-b-2 has-[:checked]:border-primary">
    <input type="radio" name="tabs-1" class="sr-only" checked />
     Overview
  </label>
  <label class="cursor-pointer px-4 py-2 text-sm text-muted-foreground has-[:checked]:text-foreground has-[:checked]:border-b-2 has-[:checked]:border-primary">
    <input type="radio" name="tabs-1" class="sr-only" />
     Activity
  </label>
  <label class="cursor-pointer px-4 py-2 text-sm text-muted-foreground has-[:checked]:text-foreground has-[:checked]:border-b-2 has-[:checked]:border-primary">
    <input type="radio" name="tabs-1" class="sr-only" />
     Settings
  </label>
</div>`,
        },
        {
          name: "Segmented",
          html: `<div class="flex w-full max-w-lg rounded-lg bg-subtle p-1" role="group" aria-label="Project views">
  <label class="cursor-pointer px-4 py-2 text-sm text-muted-foreground has-[:checked]:text-foreground has-[:checked]:bg-card has-[:checked]:shadow-sm rounded-md">
    <input type="radio" name="tabs-2" class="sr-only" checked />
     Overview
  </label>
  <label class="cursor-pointer px-4 py-2 text-sm text-muted-foreground has-[:checked]:text-foreground has-[:checked]:bg-card has-[:checked]:shadow-sm rounded-md">
    <input type="radio" name="tabs-2" class="sr-only" />
     Activity
  </label>
  <label class="cursor-pointer px-4 py-2 text-sm text-muted-foreground has-[:checked]:text-foreground has-[:checked]:bg-card has-[:checked]:shadow-sm rounded-md">
    <input type="radio" name="tabs-2" class="sr-only" />
     Settings
  </label>
</div>`,
        },
        {
          name: "With badges",
          html: `<div class="flex w-full max-w-lg border-b border-border" role="group" aria-label="Project views">
  <label class="cursor-pointer px-4 py-2 text-sm text-muted-foreground has-[:checked]:text-foreground has-[:checked]:border-b-2 has-[:checked]:border-primary">
    <input type="radio" name="tabs-3" class="sr-only" checked />
     Overview
  </label>
  <label class="cursor-pointer px-4 py-2 text-sm text-muted-foreground has-[:checked]:text-foreground has-[:checked]:border-b-2 has-[:checked]:border-primary">
    <input type="radio" name="tabs-3" class="sr-only" />
     Activity 
    <span class="rounded-full bg-subtle px-2 text-xs">
      12
    </span>
  </label>
  <label class="cursor-pointer px-4 py-2 text-sm text-muted-foreground has-[:checked]:text-foreground has-[:checked]:border-b-2 has-[:checked]:border-primary">
    <input type="radio" name="tabs-3" class="sr-only" />
     Settings
  </label>
</div>`,
        },
      ],
    },
    {
      slug: "pagination",
      name: "Pagination",
      description: "Navigate through multiple pages of results.",
      variants: [
        {
          name: "Numbered",
          html: `<nav aria-label="Pagination" class="flex flex-wrap items-center justify-between gap-4 text-sm">
  <div class="flex items-center gap-2">
    <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      Previous
    </button>
    <button type="button" aria-label="Page 1" aria-current="page" class="size-9 rounded-lg bg-primary text-primary-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      1
    </button>
    <button type="button" aria-label="Page 2" class="size-9 rounded-lg bg-subtle text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      2
    </button>
    <button type="button" aria-label="Page 3" class="size-9 rounded-lg bg-subtle text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      3
    </button>
    <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      Next
    </button>
  </div>
</nav>`,
        },
        {
          name: "Previous and next",
          html: `<nav aria-label="Pagination" class="flex flex-wrap items-center justify-between gap-4 text-sm">
  <div class="flex items-center gap-2">
    <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      Previous
    </button>
    <button type="button" aria-label="Page 1" aria-current="page" class="size-9 rounded-lg bg-primary text-primary-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      1
    </button>
    <button type="button" aria-label="Page 2" class="size-9 rounded-lg bg-subtle text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      2
    </button>
    <button type="button" aria-label="Page 3" class="size-9 rounded-lg bg-subtle text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      3
    </button>
    <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      Next
    </button>
  </div>
</nav>`,
        },
        {
          name: "Card footer",
          html: `<div class="w-full max-w-lg rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-sm shadow-foreground/5 ">
  <nav aria-label="Pagination" class="flex flex-wrap items-center justify-between gap-4 text-sm">
    <p class="text-muted-foreground">
      Showing 1–10 of 84 results
    </p>
    <div class="flex items-center gap-2">
      <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        Previous
      </button>
      <button type="button" aria-label="Page 1" aria-current="page" class="size-9 rounded-lg bg-primary text-primary-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        1
      </button>
      <button type="button" aria-label="Page 2" class="size-9 rounded-lg bg-subtle text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        2
      </button>
      <button type="button" aria-label="Page 3" class="size-9 rounded-lg bg-subtle text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        3
      </button>
      <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        Next
      </button>
    </div>
  </nav>
</div>`,
        },
        {
          name: "Minimal dots",
          html: `<nav aria-label="Pagination" class="flex flex-wrap items-center justify-between gap-4 text-sm">
  <div class="flex items-center gap-2">
    <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      Previous
    </button>
    <span class="size-2 rounded-full bg-primary" aria-label="Page 1, current page">
    </span>
    <span class="size-2 rounded-full bg-muted" aria-label="Page 2">
    </span>
    <span class="size-2 rounded-full bg-muted" aria-label="Page 3">
    </span>
    <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      Next
    </button>
  </div>
</nav>`,
        },
      ],
    },
    {
      slug: "tables",
      name: "Tables",
      description: "Organize workspace records into scannable rows and columns.",
      variants: [
        {
          name: "Team members",
          layout: "full",
          html: `<div class="w-full overflow-x-auto rounded-xl border border-border bg-card text-sm">
  <table class="w-full text-left">
    <caption class="p-4 text-left font-semibold">
      Workspace members
    </caption>
    <thead class="border-y border-border bg-subtle text-muted-foreground">
      <tr>
        <th scope="col" class="px-4 py-3 font-medium">
          Member
        </th>
        <th scope="col" class="px-4 py-3 font-medium">
          Role
        </th>
        <th scope="col" class="px-4 py-3 font-medium">
          Status
        </th>
        <th scope="col" class="px-4 py-3 font-medium">
          Actions
        </th>
      </tr>
    </thead>
    <tbody class="divide-y divide-border">
      <tr>
        <td class="px-4 py-4">
          <div class="flex items-center gap-3">
            <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
              OR
            </span>
            <div>
              <p class="font-medium">
                Olivia Rhye
              </p>
              <p class="text-xs text-muted-foreground">
                olivia@acme.com
              </p>
            </div>
          </div>
        </td>
        <td class="px-4 py-4">
          Owner
        </td>
        <td class="px-4 py-4">
          <span class="rounded-full bg-success/10 px-2 py-1 text-xs font-medium text-success">
            Active
          </span>
        </td>
        <td class="px-4 py-4">
          <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Manage
          </button>
        </td>
      </tr>
      <tr>
        <td class="px-4 py-4">
          <div class="flex items-center gap-3">
            <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
              PB
            </span>
            <div>
              <p class="font-medium">
                Phoenix Baker
              </p>
              <p class="text-xs text-muted-foreground">
                phoenix@acme.com
              </p>
            </div>
          </div>
        </td>
        <td class="px-4 py-4">
          Editor
        </td>
        <td class="px-4 py-4">
          <span class="rounded-full bg-success/10 px-2 py-1 text-xs font-medium text-success">
            Active
          </span>
        </td>
        <td class="px-4 py-4">
          <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Manage
          </button>
        </td>
      </tr>
      <tr>
        <td class="px-4 py-4">
          <div class="flex items-center gap-3">
            <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
              LS
            </span>
            <div>
              <p class="font-medium">
                Lana Steiner
              </p>
              <p class="text-xs text-muted-foreground">
                lana@acme.com
              </p>
            </div>
          </div>
        </td>
        <td class="px-4 py-4">
          Viewer
        </td>
        <td class="px-4 py-4">
          <span class="rounded-full bg-success/10 px-2 py-1 text-xs font-medium text-success">
            Active
          </span>
        </td>
        <td class="px-4 py-4">
          <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Manage
          </button>
        </td>
      </tr>
    </tbody>
  </table>
</div>`,
        },
        {
          name: "Invoices",
          layout: "full",
          html: `<div class="w-full overflow-x-auto rounded-xl border border-border bg-card text-sm">
  <table class="w-full text-left">
    <caption class="p-4 text-left font-semibold">
      Billing history
    </caption>
    <thead class="border-y border-border bg-subtle text-muted-foreground">
      <tr>
        <th scope="col" class="px-4 py-3 font-medium">
          Invoice
        </th>
        <th scope="col" class="px-4 py-3 font-medium">
          Date
        </th>
        <th scope="col" class="px-4 py-3 font-medium">
          Amount
        </th>
        <th scope="col" class="px-4 py-3 font-medium">
          Status
        </th>
      </tr>
    </thead>
    <tbody class="divide-y divide-border">
      <tr>
        <td class="px-4 py-4">
          INV-2025-001
        </td>
        <td class="px-4 py-4">
          Jun 1, 2025
        </td>
        <td class="px-4 py-4">
          $240.00
        </td>
        <td class="px-4 py-4">
          <span class="rounded-full bg-success/10 px-2 py-1 text-xs font-medium text-success">
            Paid
          </span>
        </td>
      </tr>
      <tr>
        <td class="px-4 py-4">
          INV-2025-002
        </td>
        <td class="px-4 py-4">
          Jun 1, 2025
        </td>
        <td class="px-4 py-4">
          $320.00
        </td>
        <td class="px-4 py-4">
          <span class="rounded-full bg-success/10 px-2 py-1 text-xs font-medium text-success">
            Paid
          </span>
        </td>
      </tr>
      <tr>
        <td class="px-4 py-4">
          INV-2025-003
        </td>
        <td class="px-4 py-4">
          Jun 1, 2025
        </td>
        <td class="px-4 py-4">
          $400.00
        </td>
        <td class="px-4 py-4">
          <span class="rounded-full bg-success/10 px-2 py-1 text-xs font-medium text-success">
            Paid
          </span>
        </td>
      </tr>
    </tbody>
  </table>
</div>`,
        },
        {
          name: "Compact selection",
          layout: "full",
          html: `<div class="w-full overflow-x-auto rounded-xl border border-border bg-card text-sm">
  <table class="w-full text-left">
    <caption class="p-4 text-left font-semibold">
      Workspace members
    </caption>
    <thead class="border-y border-border bg-subtle text-muted-foreground">
      <tr>
        <th scope="col" class="px-4 py-3 font-medium">
          Member
        </th>
        <th scope="col" class="px-4 py-3 font-medium">
          Role
        </th>
        <th scope="col" class="px-4 py-3 font-medium">
          Status
        </th>
        <th scope="col" class="px-4 py-3 font-medium">
          Actions
        </th>
      </tr>
    </thead>
    <tbody class="divide-y divide-border">
      <tr>
        <td class="px-4 py-2">
          <div class="flex items-center gap-3">
            <input type="checkbox" aria-label="Select Olivia Rhye" class="size-4 accent-primary" />
            <div>
              <p class="font-medium">
                Olivia Rhye
              </p>
              <p class="text-xs text-muted-foreground">
                olivia@acme.com
              </p>
            </div>
          </div>
        </td>
        <td class="px-4 py-2">
          Owner
        </td>
        <td class="px-4 py-2">
          <span class="rounded-full bg-success/10 px-2 py-1 text-xs font-medium text-success">
            Active
          </span>
        </td>
        <td class="px-4 py-2">
          <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Manage
          </button>
        </td>
      </tr>
      <tr>
        <td class="px-4 py-2">
          <div class="flex items-center gap-3">
            <input type="checkbox" aria-label="Select Phoenix Baker" class="size-4 accent-primary" />
            <div>
              <p class="font-medium">
                Phoenix Baker
              </p>
              <p class="text-xs text-muted-foreground">
                phoenix@acme.com
              </p>
            </div>
          </div>
        </td>
        <td class="px-4 py-2">
          Editor
        </td>
        <td class="px-4 py-2">
          <span class="rounded-full bg-success/10 px-2 py-1 text-xs font-medium text-success">
            Active
          </span>
        </td>
        <td class="px-4 py-2">
          <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Manage
          </button>
        </td>
      </tr>
      <tr>
        <td class="px-4 py-2">
          <div class="flex items-center gap-3">
            <input type="checkbox" aria-label="Select Lana Steiner" class="size-4 accent-primary" />
            <div>
              <p class="font-medium">
                Lana Steiner
              </p>
              <p class="text-xs text-muted-foreground">
                lana@acme.com
              </p>
            </div>
          </div>
        </td>
        <td class="px-4 py-2">
          Viewer
        </td>
        <td class="px-4 py-2">
          <span class="rounded-full bg-success/10 px-2 py-1 text-xs font-medium text-success">
            Active
          </span>
        </td>
        <td class="px-4 py-2">
          <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Manage
          </button>
        </td>
      </tr>
    </tbody>
  </table>
</div>`,
        },
      ],
    },
    {
      slug: "modals",
      name: "Modals",
      description: "Focus attention on a decision or a short task.",
      variants: [
        {
          name: "Confirm deletion",
          html: `<div class="relative flex h-[420px] w-full items-center justify-center overflow-auto rounded-xl bg-foreground/40 p-4">
  <section role="dialog" aria-modal="true" aria-labelledby="modals-0-title" class="relative w-full max-w-sm rounded-xl border border-border bg-card p-6 text-sm text-card-foreground shadow-xl">
    <div class="absolute right-3 top-3">
      <button type="button" aria-label="Dismiss notification" class="rounded-md p-1 text-muted-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
          <path d="m6 6 12 12M6 18 18 6" />
        </svg>
      </button>
    </div>
    <div class="mb-4 flex size-11 items-center justify-center rounded-full bg-danger/10 text-danger">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M12 11v6M12 7h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0" />
      </svg>
    </div>
    <h2 id="modals-0-title" class="text-lg font-semibold">
      Delete project?
    </h2>
    <p class="mt-2 text-muted-foreground">
      This permanently removes Website redesign and its files. This action cannot be undone.
    </p>
    <div class="mt-6 flex justify-end gap-2">
      <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        Cancel
      </button>
      <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-primary text-primary-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        Delete project
      </button>
    </div>
  </section>
</div>`,
        },
        {
          name: "Create project",
          html: `<div class="relative flex h-[420px] w-full items-center justify-center overflow-auto rounded-xl bg-foreground/40 p-4">
  <section role="dialog" aria-modal="true" aria-labelledby="modals-1-title" class="relative w-full max-w-sm rounded-xl border border-border bg-card p-6 text-sm text-card-foreground shadow-xl">
    <div class="absolute right-3 top-3">
      <button type="button" aria-label="Dismiss notification" class="rounded-md p-1 text-muted-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
          <path d="m6 6 12 12M6 18 18 6" />
        </svg>
      </button>
    </div>
    <div class="mb-4 flex size-11 items-center justify-center rounded-full bg-accent/10 text-accent">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M12 11v6M12 7h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0" />
      </svg>
    </div>
    <h2 id="modals-1-title" class="text-lg font-semibold">
      Create a project
    </h2>
    <form class="mt-5 space-y-4">
      <div>
        <label for="modals-1-name" class="mb-2 block font-medium">
          Project name
        </label>
        <input id="modals-1-name" required placeholder="Website redesign" class="w-full rounded-lg border border-input bg-background p-2.5" />
      </div>
      <div>
        <label for="modals-1-description" class="mb-2 block font-medium">
          Description
        </label>
        <textarea id="modals-1-description" rows="2" class="w-full rounded-lg border border-input bg-background p-2.5">
        </textarea>
      </div>
      <button type="submit" class="w-full rounded-lg bg-primary p-2.5 text-primary-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        Create project
      </button>
    </form>
  </section>
</div>`,
        },
        {
          name: "Success",
          html: `<div class="relative flex h-[420px] w-full items-center justify-center overflow-auto rounded-xl bg-foreground/40 p-4">
  <section role="dialog" aria-modal="true" aria-labelledby="modals-2-title" class="relative w-full max-w-sm rounded-xl border border-border bg-card p-6 text-sm text-card-foreground shadow-xl">
    <div class="absolute right-3 top-3">
      <button type="button" aria-label="Dismiss notification" class="rounded-md p-1 text-muted-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
          <path d="m6 6 12 12M6 18 18 6" />
        </svg>
      </button>
    </div>
    <div class="mb-4 flex size-11 items-center justify-center rounded-full bg-success/10 text-success">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="m5 12 4 4L19 6" />
      </svg>
    </div>
    <h2 id="modals-2-title" class="text-lg font-semibold">
      You are all set
    </h2>
    <p class="mt-2 text-muted-foreground">
      Your project is ready. Invite your team to start collaborating.
    </p>
    <div class="mt-6">
      <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-primary text-primary-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        Open project
      </button>
    </div>
  </section>
</div>`,
        },
      ],
    },
    {
      slug: "empty-states",
      name: "Empty states",
      description: "Guide users toward a useful next action when a view is empty.",
      variants: [
        {
          name: "No projects yet",
          html: `<div class="w-full max-w-lg rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-sm shadow-foreground/5 ">
  <div class="flex flex-col items-center py-8 text-center">
    <span class="mb-4 rounded-xl bg-subtle p-4">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
      </svg>
    </span>
    <h3 class="text-lg font-semibold">
      No projects yet
    </h3>
    <p class="mb-6 mt-2 max-w-xs text-muted-foreground">
      Create your first project and bring your team together.
    </p>
    <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-primary text-primary-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      Create project
    </button>
  </div>
</div>`,
        },
        {
          name: "No search results",
          html: `<div class="w-full max-w-lg rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-sm shadow-foreground/5 ">
  <div class="flex flex-col items-center py-8 text-center">
    <span class="mb-4 rounded-xl bg-subtle p-4">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="m21 21-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0" />
      </svg>
    </span>
    <h3 class="text-lg font-semibold">
      No search results
    </h3>
    <p class="mb-6 mt-2 max-w-xs text-muted-foreground">
      Try another keyword or remove a filter to broaden your search.
    </p>
    <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-primary text-primary-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      Clear filters
    </button>
  </div>
</div>`,
        },
        {
          name: "Upload your first file",
          html: `<div class="w-full max-w-lg rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-sm shadow-foreground/5 ">
  <div class="flex flex-col items-center py-8 text-center">
    <span class="mb-4 rounded-xl bg-subtle p-4">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
      </svg>
    </span>
    <h3 class="text-lg font-semibold">
      Upload your first file
    </h3>
    <p class="mb-6 mt-2 max-w-xs text-muted-foreground">
      Add design files, documents, or images up to 20 MB.
    </p>
    <label class="cursor-pointer rounded-lg border border-dashed border-border-strong p-4">
      Choose a file
      <input type="file" class="mt-2 block w-full text-sm" />
    </label>
  </div>
</div>`,
        },
      ],
    },
    {
      slug: "activity-feeds",
      name: "Activity feeds",
      description: "Present recent workspace changes and conversations in chronological order.",
      variants: [
        {
          name: "Team timeline",
          html: `<div class="w-full max-w-lg rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-sm shadow-foreground/5 ">
  <ol class="space-y-5">
    <li class="flex gap-3">
      <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
        OR
      </span>
      <div class="flex-1 border-b border-border pb-5">
        <p class="font-medium">
          Olivia Rhye
        </p>
        <p class="text-xs text-muted-foreground">
          10 minutes ago
        </p>
        <p class="mt-2 text-muted-foreground">
          updated the project status to In progress.
        </p>
      </div>
    </li>
    <li class="flex gap-3">
      <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
        PB
      </span>
      <div class="flex-1 border-b border-border pb-5">
        <p class="font-medium">
          Phoenix Baker
        </p>
        <p class="text-xs text-muted-foreground">
          35 minutes ago
        </p>
        <p class="mt-2 text-muted-foreground">
          updated the project status to In progress.
        </p>
      </div>
    </li>
    <li class="flex gap-3">
      <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
        LS
      </span>
      <div class="flex-1 border-b border-border pb-5">
        <p class="font-medium">
          Lana Steiner
        </p>
        <p class="text-xs text-muted-foreground">
          1 hour ago
        </p>
        <p class="mt-2 text-muted-foreground">
          updated the project status to In progress.
        </p>
      </div>
    </li>
  </ol>
</div>`,
        },
        {
          name: "Comments",
          html: `<div class="w-full max-w-lg rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-sm shadow-foreground/5 ">
  <ol class="space-y-5">
    <li class="flex gap-3">
      <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
        OR
      </span>
      <div class="flex-1 border-b border-border pb-5">
        <p class="font-medium">
          Olivia Rhye
        </p>
        <p class="text-xs text-muted-foreground">
          10 minutes ago
        </p>
        <p class="mt-2 text-muted-foreground">
          The revised direction looks great. Let’s share it with the team.
        </p>
        <div class="mt-3">
          <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Reply
          </button>
        </div>
      </div>
    </li>
    <li class="flex gap-3">
      <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
        PB
      </span>
      <div class="flex-1 border-b border-border pb-5">
        <p class="font-medium">
          Phoenix Baker
        </p>
        <p class="text-xs text-muted-foreground">
          35 minutes ago
        </p>
        <p class="mt-2 text-muted-foreground">
          The revised direction looks great. Let’s share it with the team.
        </p>
        <div class="mt-3">
          <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Reply
          </button>
        </div>
      </div>
    </li>
    <li class="flex gap-3">
      <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
        LS
      </span>
      <div class="flex-1 border-b border-border pb-5">
        <p class="font-medium">
          Lana Steiner
        </p>
        <p class="text-xs text-muted-foreground">
          1 hour ago
        </p>
        <p class="mt-2 text-muted-foreground">
          The revised direction looks great. Let’s share it with the team.
        </p>
        <div class="mt-3">
          <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Reply
          </button>
        </div>
      </div>
    </li>
  </ol>
</div>`,
        },
        {
          name: "File attachments",
          html: `<div class="w-full max-w-lg rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-sm shadow-foreground/5 ">
  <ol class="space-y-5">
    <li class="flex gap-3">
      <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
        OR
      </span>
      <div class="flex-1 border-b border-border pb-5">
        <p class="font-medium">
          Olivia Rhye
        </p>
        <p class="text-xs text-muted-foreground">
          10 minutes ago
        </p>
        <p class="mt-2 text-muted-foreground">
          uploaded a new file.
        </p>
        <a href="#" class="mt-3 flex items-center gap-3 rounded-lg border border-border p-3">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
            <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
          </svg>
          Brand guidelines.pdf 
          <span class="ml-auto text-xs text-muted-foreground">
            2.4 MB
          </span>
        </a>
      </div>
    </li>
    <li class="flex gap-3">
      <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
        PB
      </span>
      <div class="flex-1 border-b border-border pb-5">
        <p class="font-medium">
          Phoenix Baker
        </p>
        <p class="text-xs text-muted-foreground">
          35 minutes ago
        </p>
        <p class="mt-2 text-muted-foreground">
          uploaded a new file.
        </p>
        <a href="#" class="mt-3 flex items-center gap-3 rounded-lg border border-border p-3">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
            <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
          </svg>
          Brand guidelines.pdf 
          <span class="ml-auto text-xs text-muted-foreground">
            2.4 MB
          </span>
        </a>
      </div>
    </li>
    <li class="flex gap-3">
      <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
        LS
      </span>
      <div class="flex-1 border-b border-border pb-5">
        <p class="font-medium">
          Lana Steiner
        </p>
        <p class="text-xs text-muted-foreground">
          1 hour ago
        </p>
        <p class="mt-2 text-muted-foreground">
          uploaded a new file.
        </p>
        <a href="#" class="mt-3 flex items-center gap-3 rounded-lg border border-border p-3">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
            <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
          </svg>
          Brand guidelines.pdf 
          <span class="ml-auto text-xs text-muted-foreground">
            2.4 MB
          </span>
        </a>
      </div>
    </li>
  </ol>
</div>`,
        },
      ],
    },
    {
      slug: "notifications",
      name: "Notifications",
      description: "Keep users informed about relevant events and updates.",
      variants: [
        {
          name: "Notification panel",
          html: `<div class="w-full max-w-md space-y-3">
  <h3 class="text-sm font-semibold">
    Notifications 
    <span class="text-muted-foreground">
      2 unread
    </span>
  </h3>
  <div class="w-full max-w-lg rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-sm shadow-foreground/5 ">
    <div class="flex items-start gap-3">
      <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
        PB
      </span>
      <div class="flex-1">
        <p class="font-medium">
          Phoenix mentioned you
        </p>
        <p class="mt-1 text-muted-foreground">
          In Website redesign · 5 minutes ago
        </p>
      </div>
      <button type="button" aria-label="Dismiss notification" class="rounded-md p-1 text-muted-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
          <path d="m6 6 12 12M6 18 18 6" />
        </svg>
      </button>
    </div>
  </div>
  <div class="w-full max-w-lg rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-sm shadow-foreground/5 ">
    <div class="flex items-start gap-3">
      <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
        PB
      </span>
      <div class="flex-1">
        <p class="font-medium">
          Phoenix mentioned you
        </p>
        <p class="mt-1 text-muted-foreground">
          In Website redesign · 5 minutes ago
        </p>
      </div>
      <button type="button" aria-label="Dismiss notification" class="rounded-md p-1 text-muted-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
          <path d="m6 6 12 12M6 18 18 6" />
        </svg>
      </button>
    </div>
  </div>
  <div class="w-full max-w-lg rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-sm shadow-foreground/5 ">
    <div class="flex items-start gap-3">
      <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
        PB
      </span>
      <div class="flex-1">
        <p class="font-medium">
          Phoenix mentioned you
        </p>
        <p class="mt-1 text-muted-foreground">
          In Website redesign · 5 minutes ago
        </p>
      </div>
      <button type="button" aria-label="Dismiss notification" class="rounded-md p-1 text-muted-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
          <path d="m6 6 12 12M6 18 18 6" />
        </svg>
      </button>
    </div>
  </div>
</div>`,
        },
        {
          name: "Toast stack",
          html: `<div class="w-full max-w-md space-y-3">
  <div class="w-full max-w-lg rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-sm shadow-foreground/5 shadow-lg">
    <div class="flex items-start gap-3">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="m5 12 4 4L19 6" />
      </svg>
      <div class="flex-1">
        <p class="font-medium">
          Changes saved
        </p>
        <p class="mt-1 text-muted-foreground">
          Your workspace is up to date.
        </p>
      </div>
      <button type="button" aria-label="Dismiss notification" class="rounded-md p-1 text-muted-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
          <path d="m6 6 12 12M6 18 18 6" />
        </svg>
      </button>
    </div>
  </div>
  <div class="w-full max-w-lg rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-sm shadow-foreground/5 shadow-lg">
    <div class="flex items-start gap-3">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="m5 12 4 4L19 6" />
      </svg>
      <div class="flex-1">
        <p class="font-medium">
          Changes saved
        </p>
        <p class="mt-1 text-muted-foreground">
          Your workspace is up to date.
        </p>
      </div>
      <button type="button" aria-label="Dismiss notification" class="rounded-md p-1 text-muted-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
          <path d="m6 6 12 12M6 18 18 6" />
        </svg>
      </button>
    </div>
  </div>
  <div class="w-full max-w-lg rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-sm shadow-foreground/5 shadow-lg">
    <div class="flex items-start gap-3">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="m5 12 4 4L19 6" />
      </svg>
      <div class="flex-1">
        <p class="font-medium">
          Changes saved
        </p>
        <p class="mt-1 text-muted-foreground">
          Your workspace is up to date.
        </p>
      </div>
      <button type="button" aria-label="Dismiss notification" class="rounded-md p-1 text-muted-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
          <path d="m6 6 12 12M6 18 18 6" />
        </svg>
      </button>
    </div>
  </div>
</div>`,
        },
        {
          name: "Inline action",
          html: `<div class="w-full max-w-md space-y-3">
  <div class="w-full max-w-lg rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-sm shadow-foreground/5 ">
    <div class="flex items-start gap-3">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="m5 12 4 4L19 6" />
      </svg>
      <div class="flex-1">
        <p class="font-medium">
          Changes saved
        </p>
        <p class="mt-1 text-muted-foreground">
          Your workspace is up to date.
        </p>
        <div class="mt-3 flex gap-2">
          <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Review
          </button>
          <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Dismiss
          </button>
        </div>
      </div>
      <button type="button" aria-label="Dismiss notification" class="rounded-md p-1 text-muted-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
          <path d="m6 6 12 12M6 18 18 6" />
        </svg>
      </button>
    </div>
  </div>
</div>`,
        },
      ],
    },
    {
      slug: "metric-cards",
      name: "Metric cards",
      description: "Summarize key performance indicators and progress toward goals.",
      variants: [
        {
          name: "Trend summary",
          html: `<div class="w-full max-w-lg rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-sm shadow-foreground/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none">
  <div class="flex items-center justify-between">
    <p class="text-muted-foreground">
      Monthly revenue
    </p>
    <span class="rounded-full bg-success/10 px-2 py-1 text-xs font-medium text-success">
      ↑ 12.8%
    </span>
  </div>
  <p class="mt-3 text-3xl font-semibold tracking-tight">
    $48,290
  </p>
  <p class="mt-1 text-xs text-muted-foreground">
    Compared to $42,810 last month
  </p>
</div>`,
        },
        {
          name: "Revenue sparkline",
          html: `<div class="w-full max-w-lg rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-sm shadow-foreground/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none">
  <div class="flex items-center justify-between">
    <p class="text-muted-foreground">
      Monthly revenue
    </p>
    <span class="rounded-full bg-success/10 px-2 py-1 text-xs font-medium text-success">
      ↑ 12.8%
    </span>
  </div>
  <p class="mt-3 text-3xl font-semibold tracking-tight">
    $48,290
  </p>
  <p class="mt-1 text-xs text-muted-foreground">
    Compared to $42,810 last month
  </p>
  <svg viewBox="0 0 240 64" fill="none" stroke="currentColor" stroke-width="2" class="mt-5 h-16 w-full text-success" role="img" aria-label="Revenue trending upward">
    <polyline points="0,54 24,42 48,47 72,26 96,35 120,20 144,30 168,12 192,20 216,7 240,3" />
  </svg>
</div>`,
        },
        {
          name: "Goal progress",
          html: `<div class="w-full max-w-lg rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-sm shadow-foreground/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none">
  <div class="flex items-center justify-between">
    <p class="text-muted-foreground">
      Quarterly target
    </p>
    <span class="rounded-full bg-success/10 px-2 py-1 text-xs font-medium text-success">
      ↑ 12.8%
    </span>
  </div>
  <p class="mt-3 text-3xl font-semibold tracking-tight">
    $48,290
  </p>
  <p class="mt-1 text-xs text-muted-foreground">
    Compared to $42,810 last month
  </p>
  <div class="mt-5 h-2 overflow-hidden rounded-full bg-subtle" role="progressbar" aria-label="Quarterly revenue target" aria-valuenow="72" aria-valuemin="0" aria-valuemax="100">
    <div class="h-full w-[72%] rounded-full bg-primary">
    </div>
  </div>
  <p class="mt-2 text-xs text-muted-foreground">
    72% of $67,000 goal
  </p>
</div>`,
        },
      ],
    },
    {
      slug: "command-menus",
      name: "Command menus",
      description: "Offer searchable shortcuts to workspace navigation and actions.",
      variants: [
        {
          name: "Quick navigation",
          html: `<div class="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-card text-sm shadow-xl">
  <div class="flex items-center gap-3 border-b border-border p-4">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
      <path d="m21 21-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0" />
    </svg>
    <input aria-label="Search commands" placeholder="Search commands…" class="min-w-0 flex-1 bg-transparent outline-none" />
    <kbd class="rounded border border-border px-1.5 text-xs text-muted-foreground">
      ⌘K
    </kbd>
  </div>
  <div class="p-2">
    <p class="px-3 py-2 text-xs font-medium text-muted-foreground">
      Navigation
    </p>
    <button type="button" class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left bg-accent/10 text-accent transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
      </svg>
      <span class="flex-1">
        Go to dashboard
      </span>
      <kbd class="text-xs text-muted-foreground">
        ⌘1
      </kbd>
    </button>
    <button type="button" class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-foreground hover:bg-subtle transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
      </svg>
      <span class="flex-1">
        Open projects
      </span>
      <kbd class="text-xs text-muted-foreground">
        ⌘2
      </kbd>
    </button>
    <p class="px-3 py-2 text-xs font-medium text-muted-foreground">
      Actions
    </p>
    <button type="button" class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-foreground hover:bg-subtle transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
      </svg>
      <span class="flex-1">
        Create project
      </span>
      <kbd class="text-xs text-muted-foreground">
        ⌘1
      </kbd>
    </button>
    <button type="button" class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-foreground hover:bg-subtle transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
      </svg>
      <span class="flex-1">
        Invite teammate
      </span>
      <kbd class="text-xs text-muted-foreground">
        ⌘2
      </kbd>
    </button>
  </div>
  <div class="border-t border-border px-4 py-3 text-xs text-muted-foreground">
    ↑ ↓ Navigate · Enter to select · Esc to close
  </div>
</div>`,
        },
        {
          name: "Project search",
          html: `<div class="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-card text-sm shadow-xl">
  <div class="flex items-center gap-3 border-b border-border p-4">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
      <path d="m21 21-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0" />
    </svg>
    <input aria-label="Search commands" placeholder="Search projects…" class="min-w-0 flex-1 bg-transparent outline-none" />
    <kbd class="rounded border border-border px-1.5 text-xs text-muted-foreground">
      ⌘K
    </kbd>
  </div>
  <div class="p-2">
    <p class="px-3 py-2 text-xs font-medium text-muted-foreground">
      Projects
    </p>
    <button type="button" class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left bg-accent/10 text-accent transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
      </svg>
      <span class="flex-1">
        Website redesign
      </span>
      <kbd class="text-xs text-muted-foreground">
        ⌘1
      </kbd>
    </button>
    <button type="button" class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-foreground hover:bg-subtle transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
      </svg>
      <span class="flex-1">
        Mobile app
      </span>
      <kbd class="text-xs text-muted-foreground">
        ⌘2
      </kbd>
    </button>
    <p class="px-3 py-2 text-xs font-medium text-muted-foreground">
      Actions
    </p>
    <button type="button" class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-foreground hover:bg-subtle transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
      </svg>
      <span class="flex-1">
        Create project
      </span>
      <kbd class="text-xs text-muted-foreground">
        ⌘1
      </kbd>
    </button>
    <button type="button" class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-foreground hover:bg-subtle transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
      </svg>
      <span class="flex-1">
        Invite teammate
      </span>
      <kbd class="text-xs text-muted-foreground">
        ⌘2
      </kbd>
    </button>
  </div>
  <div class="border-t border-border px-4 py-3 text-xs text-muted-foreground">
    ↑ ↓ Navigate · Enter to select · Esc to close
  </div>
</div>`,
        },
        {
          name: "Actions palette",
          html: `<div class="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-card text-sm shadow-xl">
  <div class="flex items-center gap-3 border-b border-border p-4">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
      <path d="m21 21-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0" />
    </svg>
    <input aria-label="Search commands" placeholder="Search commands…" class="min-w-0 flex-1 bg-transparent outline-none" />
    <kbd class="rounded border border-border px-1.5 text-xs text-muted-foreground">
      ⌘K
    </kbd>
  </div>
  <div class="p-2">
    <p class="px-3 py-2 text-xs font-medium text-muted-foreground">
      Navigation
    </p>
    <button type="button" class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left bg-accent/10 text-accent transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
      </svg>
      <span class="flex-1">
        Go to dashboard
      </span>
      <kbd class="text-xs text-muted-foreground">
        ⌘1
      </kbd>
    </button>
    <button type="button" class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-foreground hover:bg-subtle transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
      </svg>
      <span class="flex-1">
        Open projects
      </span>
      <kbd class="text-xs text-muted-foreground">
        ⌘2
      </kbd>
    </button>
    <p class="px-3 py-2 text-xs font-medium text-muted-foreground">
      Actions
    </p>
    <button type="button" class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-foreground hover:bg-subtle transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
      </svg>
      <span class="flex-1">
        Create project
      </span>
      <kbd class="text-xs text-muted-foreground">
        ⌘1
      </kbd>
    </button>
    <button type="button" class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-foreground hover:bg-subtle transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
      </svg>
      <span class="flex-1">
        Invite teammate
      </span>
      <kbd class="text-xs text-muted-foreground">
        ⌘2
      </kbd>
    </button>
  </div>
  <div class="border-t border-border px-4 py-3 text-xs text-muted-foreground">
    ↑ ↓ Navigate · Enter to select · Esc to close
  </div>
</div>`,
        },
      ],
    },
    {
      slug: "code-snippets",
      name: "Code snippets",
      description: "Present readable installation commands and implementation examples.",
      variants: [
        {
          name: "Terminal",
          html: `<div class="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-primary font-mono text-sm text-primary-foreground">
  <div class="flex items-center justify-between border-b border-primary-foreground/15 px-4 py-3">
    <span>
      Terminal
    </span>
    <button type="button" aria-label="Copy code" class="rounded p-1 transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M9 9h12v12H9zM5 15H3V3h12v2" />
      </svg>
    </button>
  </div>
  <pre class="overflow-x-auto p-4 leading-7">
    <code>
      $ npm install @acme/ui
      $ npm run dev
      Ready on localhost:3000
    </code>
  </pre>
</div>`,
        },
        {
          name: "Tabbed code",
          html: `<div class="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-primary font-mono text-sm text-primary-foreground">
  <div class="flex items-center justify-between border-b border-primary-foreground/15 px-4 py-3">
    <div class="flex gap-4">
      <span class="border-b border-primary-foreground pb-1">
        HTML
      </span>
      <span class="opacity-60">
        CSS
      </span>
    </div>
    <button type="button" aria-label="Copy code" class="rounded p-1 transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M9 9h12v12H9zM5 15H3V3h12v2" />
      </svg>
    </button>
  </div>
  <pre class="overflow-x-auto p-4 leading-7">
    <code>
      &lt;button type="button"&gt;
        Create project
      &lt;/button&gt;
    </code>
  </pre>
</div>`,
        },
        {
          name: "Numbered markup",
          html: `<div class="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-primary font-mono text-sm text-primary-foreground">
  <div class="flex items-center justify-between border-b border-primary-foreground/15 px-4 py-3">
    <span>
      index.html
    </span>
    <button type="button" aria-label="Copy code" class="rounded p-1 transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
        <path d="M9 9h12v12H9zM5 15H3V3h12v2" />
      </svg>
    </button>
  </div>
  <pre class="overflow-x-auto p-4 leading-7">
    <code>
      <span class="mr-4 opacity-50">
        1
      </span>
      &lt;main&gt;
      <span class="mr-4 opacity-50">
        2
      </span>
        &lt;h1&gt;Workspace&lt;/h1&gt;
      <span class="mr-4 opacity-50">
        3
      </span>
      &lt;/main&gt;
    </code>
  </pre>
</div>`,
        },
      ],
    },
    {
      slug: "steppers",
      name: "Steppers",
      description: "Clarify a multi-step workflow and the current stage.",
      variants: [
        {
          name: "Horizontal steps",
          html: `<ol aria-label="Project setup progress" class="flex w-full flex-wrap gap-5 text-sm">
  <li class="flex-1">
    <div class="flex items-start gap-3">
      <span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
          <path d="m5 12 4 4L19 6" />
        </svg>
      </span>
      <div>
        <p class="font-medium">
          Project details
        </p>
      </div>
    </div>
  </li>
  <li aria-current="step" class="flex-1">
    <div class="flex items-start gap-3">
      <span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
        2
      </span>
      <div>
        <p class="font-medium">
          Invite team
        </p>
      </div>
    </div>
  </li>
  <li class="flex-1">
    <div class="flex items-start gap-3">
      <span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-subtle text-muted-foreground">
        3
      </span>
      <div>
        <p class="font-medium">
          Review
        </p>
      </div>
    </div>
  </li>
</ol>`,
        },
        {
          name: "Vertical detail",
          html: `<ol aria-label="Project setup progress" class="w-full max-w-md space-y-6 text-sm">
  <li class="flex-1">
    <div class="flex items-start gap-3">
      <span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
          <path d="m5 12 4 4L19 6" />
        </svg>
      </span>
      <div>
        <p class="font-medium">
          Project details
        </p>
        <p class="mt-1 text-muted-foreground">
          Name your project and choose a workspace.
        </p>
      </div>
    </div>
  </li>
  <li aria-current="step" class="flex-1">
    <div class="flex items-start gap-3">
      <span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
        2
      </span>
      <div>
        <p class="font-medium">
          Invite team
        </p>
        <p class="mt-1 text-muted-foreground">
          Add the people you work with.
        </p>
      </div>
    </div>
  </li>
  <li class="flex-1">
    <div class="flex items-start gap-3">
      <span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-subtle text-muted-foreground">
        3
      </span>
      <div>
        <p class="font-medium">
          Review
        </p>
        <p class="mt-1 text-muted-foreground">
          Confirm your setup and launch.
        </p>
      </div>
    </div>
  </li>
</ol>`,
        },
        {
          name: "Progress segments",
          html: `<ol aria-label="Project setup progress" class="flex w-full flex-wrap gap-5 text-sm">
  <li class="flex-1">
    <div class="mb-3 h-1.5 rounded-full bg-primary">
    </div>
    <div class="flex items-start gap-3">
      <span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
          <path d="m5 12 4 4L19 6" />
        </svg>
      </span>
      <div>
        <p class="font-medium">
          Project details
        </p>
      </div>
    </div>
  </li>
  <li aria-current="step" class="flex-1">
    <div class="mb-3 h-1.5 rounded-full bg-primary">
    </div>
    <div class="flex items-start gap-3">
      <span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
        2
      </span>
      <div>
        <p class="font-medium">
          Invite team
        </p>
      </div>
    </div>
  </li>
  <li class="flex-1">
    <div class="mb-3 h-1.5 rounded-full bg-muted">
    </div>
    <div class="flex items-start gap-3">
      <span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-subtle text-muted-foreground">
        3
      </span>
      <div>
        <p class="font-medium">
          Review
        </p>
      </div>
    </div>
  </li>
</ol>`,
        },
      ],
    },
    {
      slug: "page-headers",
      name: "Page headers",
      description: "Introduce a page with context and its primary actions.",
      variants: [
        {
          name: "Title and actions",
          layout: "full",
          html: `<header class="w-full border-b border-border bg-card p-6 text-sm">
  <div class="flex flex-col justify-between gap-4 @md:flex-row @md:items-center">
    <div class="flex items-center gap-4">
      <div>
        <h1 class="text-2xl font-semibold tracking-tight">
          Projects
        </h1>
        <p class="mt-1 text-muted-foreground">
          Manage your team’s work, from first idea to final delivery.
        </p>
      </div>
    </div>
    <div class="flex gap-2">
      <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        Import
      </button>
      <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-primary text-primary-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        Create project
      </button>
    </div>
  </div>
</header>`,
        },
        {
          name: "Breadcrumb and tabs",
          layout: "full",
          html: `<header class="w-full border-b border-border bg-card p-6 text-sm">
  <nav aria-label="Breadcrumb" class="mb-5 text-muted-foreground">
    Workspace 
    <span aria-hidden="true">
      /
    </span>
     Projects
  </nav>
  <div class="flex flex-col justify-between gap-4 @md:flex-row @md:items-center">
    <div class="flex items-center gap-4">
      <div>
        <h1 class="text-2xl font-semibold tracking-tight">
          Projects
        </h1>
        <p class="mt-1 text-muted-foreground">
          Manage your team’s work, from first idea to final delivery.
        </p>
      </div>
    </div>
    <div class="flex gap-2">
      <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        Import
      </button>
      <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-primary text-primary-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        Create project
      </button>
    </div>
  </div>
  <nav aria-label="Project views" class="mt-6 flex gap-6">
    <a href="#" aria-current="page" class="border-b-2 border-primary pb-3 font-medium">
      All projects
    </a>
    <a href="#" class="text-muted-foreground">
      Archived
    </a>
    <a href="#" class="text-muted-foreground">
      Shared with me
    </a>
  </nav>
</header>`,
        },
        {
          name: "Profile header",
          layout: "full",
          html: `<header class="w-full border-b border-border bg-card p-6 text-sm">
  <div class="flex flex-col justify-between gap-4 @md:flex-row @md:items-center">
    <div class="flex items-center gap-4">
      <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
        OR
      </span>
      <div>
        <h1 class="text-2xl font-semibold tracking-tight">
          Olivia Rhye
        </h1>
        <p class="mt-1 text-muted-foreground">
          Product designer · Acme Inc.
        </p>
      </div>
    </div>
    <div class="flex gap-2">
      <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        Edit profile
      </button>
      <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-primary text-primary-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        Message
      </button>
    </div>
  </div>
</header>`,
        },
      ],
    },
    {
      slug: "sidebar-navigations",
      name: "Sidebar navigations",
      description: "Provide persistent access to workspace destinations and account controls.",
      variants: [
        {
          name: "Workspace navigation",
          layout: "full",
          html: `<aside class="flex h-[480px] w-full max-w-xs flex-col rounded-xl border border-border bg-card text-sm">
  <div class="flex items-center gap-3 border-b border-border p-5">
    <span class="flex size-8 items-center justify-center rounded-lg bg-primary font-semibold text-primary-foreground">
      A
    </span>
    <span class="font-semibold">
      Acme workspace
    </span>
  </div>
  <nav aria-label="Workspace navigation" class="flex-1 space-y-5 overflow-auto p-3">
    <div>
      <p class="mb-2 px-3 text-xs font-medium text-muted-foreground">
        Workspace
      </p>
      <ul class="space-y-1">
        <li>
          <a href="#" aria-current="page" class="flex items-center gap-3 rounded-lg px-3 py-2.5 bg-accent/10 text-accent transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
              <path d="m5 12 4 4L19 6" />
            </svg>
            <span class="flex-1">
              Overview
            </span>
          </a>
        </li>
        <li>
          <a href="#" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-subtle hover:text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
              <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
            </svg>
            <span class="flex-1">
              Projects
            </span>
          </a>
        </li>
        <li>
          <a href="#" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-subtle hover:text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
              <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
            </svg>
            <span class="flex-1">
              Inbox
            </span>
            <span class="rounded-full bg-subtle px-2 py-0.5 text-xs text-foreground">
              12
            </span>
          </a>
        </li>
      </ul>
    </div>
    <div>
      <p class="mb-2 px-3 text-xs font-medium text-muted-foreground">
        Manage
      </p>
      <ul class="space-y-1">
        <li>
          <a href="#" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-subtle hover:text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
              <path d="m5 12 4 4L19 6" />
            </svg>
            <span class="flex-1">
              Members
            </span>
          </a>
        </li>
        <li>
          <a href="#" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-subtle hover:text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
              <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
            </svg>
            <span class="flex-1">
              Settings
            </span>
          </a>
        </li>
      </ul>
    </div>
  </nav>
  <div class="flex items-center gap-3 border-t border-border p-4">
    <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
      OR
    </span>
    <div class="flex-1">
      <p class="font-medium">
        Olivia Rhye
      </p>
      <p class="text-xs text-muted-foreground">
        olivia@acme.com
      </p>
    </div>
    <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      Account
    </button>
  </div>
</aside>`,
        },
        {
          name: "Project navigation",
          layout: "full",
          html: `<aside class="flex h-[480px] w-full max-w-xs flex-col rounded-xl border border-border bg-card text-sm">
  <div class="flex items-center gap-3 border-b border-border p-5">
    <span class="flex size-8 items-center justify-center rounded-lg bg-primary font-semibold text-primary-foreground">
      A
    </span>
    <span class="font-semibold">
      Acme workspace
    </span>
  </div>
  <nav aria-label="Project navigation" class="flex-1 space-y-5 overflow-auto p-3">
    <div>
      <p class="mb-2 px-3 text-xs font-medium text-muted-foreground">
        Website redesign
      </p>
      <ul class="space-y-1">
        <li>
          <a href="#" aria-current="page" class="flex items-center gap-3 rounded-lg px-3 py-2.5 bg-accent/10 text-accent transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
              <path d="m5 12 4 4L19 6" />
            </svg>
            <span class="flex-1">
              Overview
            </span>
          </a>
        </li>
        <li>
          <a href="#" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-subtle hover:text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
              <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
            </svg>
            <span class="flex-1">
              Tasks
            </span>
          </a>
        </li>
        <li>
          <a href="#" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-subtle hover:text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
              <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
            </svg>
            <span class="flex-1">
              Files
            </span>
            <span class="rounded-full bg-subtle px-2 py-0.5 text-xs text-foreground">
              12
            </span>
          </a>
        </li>
      </ul>
    </div>
    <div>
      <p class="mb-2 px-3 text-xs font-medium text-muted-foreground">
        Workspace
      </p>
      <ul class="space-y-1">
        <li>
          <a href="#" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-subtle hover:text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
              <path d="m5 12 4 4L19 6" />
            </svg>
            <span class="flex-1">
              All projects
            </span>
          </a>
        </li>
        <li>
          <a href="#" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-subtle hover:text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
              <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
            </svg>
            <span class="flex-1">
              Members
            </span>
          </a>
        </li>
      </ul>
    </div>
  </nav>
  <div class="flex items-center gap-3 border-t border-border p-4">
    <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
      OR
    </span>
    <div class="flex-1">
      <p class="font-medium">
        Olivia Rhye
      </p>
      <p class="text-xs text-muted-foreground">
        olivia@acme.com
      </p>
    </div>
    <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      Account
    </button>
  </div>
</aside>`,
        },
        {
          name: "Settings navigation",
          layout: "full",
          html: `<aside class="flex h-[480px] w-full max-w-xs flex-col rounded-xl border border-border bg-card text-sm">
  <div class="flex items-center gap-3 border-b border-border p-5">
    <span class="flex size-8 items-center justify-center rounded-lg bg-primary font-semibold text-primary-foreground">
      A
    </span>
    <span class="font-semibold">
      Acme workspace
    </span>
  </div>
  <nav aria-label="Settings navigation" class="flex-1 space-y-5 overflow-auto p-3">
    <div>
      <p class="mb-2 px-3 text-xs font-medium text-muted-foreground">
        Settings
      </p>
      <ul class="space-y-1">
        <li>
          <a href="#" aria-current="page" class="flex items-center gap-3 rounded-lg px-3 py-2.5 bg-accent/10 text-accent transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
              <path d="m5 12 4 4L19 6" />
            </svg>
            <span class="flex-1">
              Profile
            </span>
          </a>
        </li>
        <li>
          <a href="#" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-subtle hover:text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
              <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
            </svg>
            <span class="flex-1">
              Preferences
            </span>
          </a>
        </li>
        <li>
          <a href="#" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-subtle hover:text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
              <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
            </svg>
            <span class="flex-1">
              Security
            </span>
            <span class="rounded-full bg-subtle px-2 py-0.5 text-xs text-foreground">
              12
            </span>
          </a>
        </li>
      </ul>
    </div>
    <div>
      <p class="mb-2 px-3 text-xs font-medium text-muted-foreground">
        Organization
      </p>
      <ul class="space-y-1">
        <li>
          <a href="#" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-subtle hover:text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
              <path d="m5 12 4 4L19 6" />
            </svg>
            <span class="flex-1">
              Members
            </span>
          </a>
        </li>
        <li>
          <a href="#" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-subtle hover:text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 shrink-0" aria-hidden="true">
              <path d="M14 2H6v20h12V6l-4-4ZM14 2v6h4" />
            </svg>
            <span class="flex-1">
              Billing
            </span>
          </a>
        </li>
      </ul>
    </div>
  </nav>
  <div class="flex items-center gap-3 border-t border-border p-4">
    <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
      OR
    </span>
    <div class="flex-1">
      <p class="font-medium">
        Olivia Rhye
      </p>
      <p class="text-xs text-muted-foreground">
        olivia@acme.com
      </p>
    </div>
    <button type="button" class="rounded-lg border border-border px-3 py-2 text-sm font-medium bg-card text-foreground transition duration-300 motion-reduce:transition-none active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      Account
    </button>
  </div>
</aside>`,
        },
      ],
    },
  ],
};
