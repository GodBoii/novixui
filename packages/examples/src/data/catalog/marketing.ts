import type { CatalogGroup } from "./types";

export const MARKETING: CatalogGroup = {
  key: "marketing",
  title: "Marketing sections",
  description: "Heroes, features, pricing and footers for landing pages that convert.",
  entries: [
    {
      slug: "hero-sections",
      name: "Hero sections",
      description: "Introduce your product with a clear promise and a compelling next step.",
      variants: [
        {
          name: "Centered product",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="mx-auto max-w-3xl text-center">
      <a href="#" class="inline-flex flex-wrap justify-center gap-2 rounded-full border border-border px-4 py-2 text-xs">
        <span class="font-semibold text-accent">
          New release
        </span>
        <span>
          Meet your new workspace →
        </span>
      </a>
      <div class="mt-7">
        <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
          Less busywork.
          <br />
          More meaningful work.
        </h2>
        <p class="mt-4 text-base leading-7 text-muted-foreground">
          A calmer way to plan, collaborate, and bring your best work to life.
        </p>
      </div>
      <div class="my-7">
        <div class="flex flex-col gap-3 @sm:flex-row @sm:justify-center">
          <a href="#" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Start free trial
          </a>
          <a href="#" class="inline-flex items-center justify-center rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Watch demo ↗
          </a>
        </div>
      </div>
    </div>
    <div class="mx-auto mt-10 max-w-4xl">
      <div aria-label="Project dashboard preview" class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5 bg-gradient-to-br from-accent/10 to-success/10">
        <div class="flex items-center justify-between border-b border-border pb-4">
          <span class="font-semibold">
            Workspace / Overview
          </span>
          <span class="rounded-full bg-success/15 px-3 py-1 text-xs text-success">
            On track
          </span>
        </div>
        <div class="my-5 grid grid-cols-3 gap-3">
          <div class="rounded-lg bg-background p-3">
            <p class="text-xs text-muted-foreground">
              Projects
            </p>
            <p class="text-2xl font-semibold">
              24
            </p>
          </div>
          <div class="rounded-lg bg-background p-3">
            <p class="text-xs text-muted-foreground">
              Complete
            </p>
            <p class="text-2xl font-semibold">
              86%
            </p>
          </div>
          <div class="rounded-lg bg-background p-3">
            <p class="text-xs text-muted-foreground">
              People
            </p>
            <p class="text-2xl font-semibold">
              12
            </p>
          </div>
        </div>
        <div class="flex h-32 items-end gap-3 rounded-lg bg-background p-4" aria-label="Weekly activity increasing">
          <div class="h-1/3 flex-1 rounded-t bg-accent/30">
          </div>
          <div class="h-2/3 flex-1 rounded-t bg-accent/50">
          </div>
          <div class="h-1/2 flex-1 rounded-t bg-accent/40">
          </div>
          <div class="h-full flex-1 rounded-t bg-accent">
          </div>
          <div class="h-4/5 flex-1 rounded-t bg-success/60">
          </div>
        </div>
        <p class="mt-4 text-xs text-muted-foreground">
          Your team shipped 18 milestones this week.
        </p>
      </div>
    </div>
  </div>
</section>`,
        },
        {
          name: "Split workspace",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="grid gap-5 @lg:grid-cols-2">
      <div class="self-center space-y-7">
        <p class="text-sm font-semibold text-accent">
          MADE FOR MOMENTUM
        </p>
        <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
          Great work starts with a clear plan.
        </h2>
        <p class="mt-4 text-base leading-7 text-muted-foreground">
          A calmer way to plan, collaborate, and bring your best work to life.
        </p>
        <a href="#" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          Start free trial
        </a>
      </div>
      <div aria-label="Project dashboard preview" class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5 bg-gradient-to-br from-accent/10 to-success/10">
        <div class="flex items-center justify-between border-b border-border pb-4">
          <span class="font-semibold">
            Workspace / Overview
          </span>
          <span class="rounded-full bg-success/15 px-3 py-1 text-xs text-success">
            On track
          </span>
        </div>
        <div class="my-5 grid grid-cols-3 gap-3">
          <div class="rounded-lg bg-background p-3">
            <p class="text-xs text-muted-foreground">
              Projects
            </p>
            <p class="text-2xl font-semibold">
              24
            </p>
          </div>
          <div class="rounded-lg bg-background p-3">
            <p class="text-xs text-muted-foreground">
              Complete
            </p>
            <p class="text-2xl font-semibold">
              86%
            </p>
          </div>
          <div class="rounded-lg bg-background p-3">
            <p class="text-xs text-muted-foreground">
              People
            </p>
            <p class="text-2xl font-semibold">
              12
            </p>
          </div>
        </div>
        <div class="flex h-32 items-end gap-3 rounded-lg bg-background p-4" aria-label="Weekly activity increasing">
          <div class="h-1/3 flex-1 rounded-t bg-accent/30">
          </div>
          <div class="h-2/3 flex-1 rounded-t bg-accent/50">
          </div>
          <div class="h-1/2 flex-1 rounded-t bg-accent/40">
          </div>
          <div class="h-full flex-1 rounded-t bg-accent">
          </div>
          <div class="h-4/5 flex-1 rounded-t bg-success/60">
          </div>
        </div>
        <p class="mt-4 text-xs text-muted-foreground">
          Your team shipped 18 milestones this week.
        </p>
      </div>
    </div>
  </div>
</section>`,
        },
        {
          name: "Email capture",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="mx-auto max-w-2xl text-center">
      <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
        Your next chapter starts here.
      </h2>
      <p class="mt-4 text-base leading-7 text-muted-foreground">
        A calmer way to plan, collaborate, and bring your best work to life.
      </p>
      <div class="mt-8">
        <form action="#" class="flex flex-col gap-3 @md:flex-row">
          <div class="min-w-0 flex-1">
            <label for="hero-sections-3-email" class="sr-only">
              Work email
            </label>
            <input id="hero-sections-3-email" name="email" type="email" autocomplete="email" required placeholder="you@company.com" class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
          </div>
          <button type="submit" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Join the waitlist
          </button>
        </form>
      </div>
      <p class="mt-3 text-xs text-muted-foreground">
        Early access. Thoughtful updates. No noise.
      </p>
    </div>
  </div>
</section>`,
        },
        {
          name: "Social proof",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="mx-auto max-w-3xl text-center">
      <div class="flex items-center justify-center gap-3">
        <div class="flex -space-x-2">
          <span class="flex size-9 items-center justify-center rounded-full border-2 border-background bg-accent/15 text-xs font-semibold text-accent">
            AM
          </span>
          <span class="flex size-9 items-center justify-center rounded-full border-2 border-background bg-accent/15 text-xs font-semibold text-accent">
            JL
          </span>
          <span class="flex size-9 items-center justify-center rounded-full border-2 border-background bg-accent/15 text-xs font-semibold text-accent">
            RT
          </span>
          <span class="flex size-9 items-center justify-center rounded-full border-2 border-background bg-accent/15 text-xs font-semibold text-accent">
            SK
          </span>
        </div>
        <span class="text-sm text-muted-foreground">
          Built for teams with big ideas
        </span>
      </div>
      <div class="my-8">
        <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
          Small teams. Extraordinary possibilities.
        </h2>
        <p class="mt-4 text-base leading-7 text-muted-foreground">
          A calmer way to plan, collaborate, and bring your best work to life.
        </p>
      </div>
      <div class="flex flex-col gap-3 @sm:flex-row @sm:justify-center">
        <a href="#" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          Start free trial
        </a>
        <a href="#" class="inline-flex items-center justify-center rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          Watch demo ↗
        </a>
      </div>
      <p class="mt-6 text-sm text-muted-foreground">
        Free for 14 days · No credit card required
      </p>
    </div>
  </div>
</section>`,
        },
      ],
    },
    {
      slug: "feature-sections",
      name: "Feature sections",
      description: "Explain the capabilities that make your product useful.",
      variants: [
        {
          name: "Icon grid",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="mb-10 max-w-2xl">
      <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
        Everything in its right place.
      </h2>
      <p class="mt-4 text-base leading-7 text-muted-foreground">
        A calmer way to plan, collaborate, and bring your best work to life.
      </p>
    </div>
    <div class="grid gap-5 @lg:grid-cols-3">
      <article class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
        <span class="mb-5 inline-flex rounded-lg bg-accent/10 p-3 text-accent">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true">
            <path d="m5 12 4 4L19 6" />
          </svg>
        </span>
        <h3 class="text-lg font-semibold">
          One shared source of truth
        </h3>
        <p class="mt-2 text-sm leading-6 text-muted-foreground">
          Bring plans, decisions, and project updates into one organized workspace.
        </p>
      </article>
      <article class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
        <span class="mb-5 inline-flex rounded-lg bg-accent/10 p-3 text-accent">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true">
            <path d="m5 12 4 4L19 6" />
          </svg>
        </span>
        <h3 class="text-lg font-semibold">
          Make progress visible
        </h3>
        <p class="mt-2 text-sm leading-6 text-muted-foreground">
          Turn ambitious goals into clear milestones everyone can follow.
        </p>
      </article>
      <article class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
        <span class="mb-5 inline-flex rounded-lg bg-accent/10 p-3 text-accent">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true">
            <path d="m5 12 4 4L19 6" />
          </svg>
        </span>
        <h3 class="text-lg font-semibold">
          Built around your workflow
        </h3>
        <p class="mt-2 text-sm leading-6 text-muted-foreground">
          Flexible views and thoughtful defaults keep your team moving.
        </p>
      </article>
    </div>
  </div>
</section>`,
        },
        {
          name: "Alternating stories",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="space-y-12">
      <div class="grid gap-5 @lg:grid-cols-2">
        <div class="self-center">
          <p class="mb-3 text-sm font-semibold text-accent">
            01 / WORK BETTER
          </p>
          <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
            One shared source of truth
          </h2>
          <p class="mt-4 text-base leading-7 text-muted-foreground">
            Bring plans, decisions, and project updates into one organized workspace.
          </p>
        </div>
        <div aria-label="Project dashboard preview" class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5 bg-gradient-to-br from-accent/10 to-success/10">
          <div class="flex items-center justify-between border-b border-border pb-4">
            <span class="font-semibold">
              Workspace / Overview
            </span>
            <span class="rounded-full bg-success/15 px-3 py-1 text-xs text-success">
              On track
            </span>
          </div>
          <div class="my-5 grid grid-cols-3 gap-3">
            <div class="rounded-lg bg-background p-3">
              <p class="text-xs text-muted-foreground">
                Projects
              </p>
              <p class="text-2xl font-semibold">
                24
              </p>
            </div>
            <div class="rounded-lg bg-background p-3">
              <p class="text-xs text-muted-foreground">
                Complete
              </p>
              <p class="text-2xl font-semibold">
                86%
              </p>
            </div>
            <div class="rounded-lg bg-background p-3">
              <p class="text-xs text-muted-foreground">
                People
              </p>
              <p class="text-2xl font-semibold">
                12
              </p>
            </div>
          </div>
          <div class="flex h-32 items-end gap-3 rounded-lg bg-background p-4" aria-label="Weekly activity increasing">
            <div class="h-1/3 flex-1 rounded-t bg-accent/30">
            </div>
            <div class="h-2/3 flex-1 rounded-t bg-accent/50">
            </div>
            <div class="h-1/2 flex-1 rounded-t bg-accent/40">
            </div>
            <div class="h-full flex-1 rounded-t bg-accent">
            </div>
            <div class="h-4/5 flex-1 rounded-t bg-success/60">
            </div>
          </div>
          <p class="mt-4 text-xs text-muted-foreground">
            Your team shipped 18 milestones this week.
          </p>
        </div>
      </div>
      <div class="grid gap-5 @lg:grid-cols-2">
        <div aria-label="Project dashboard preview" class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5 bg-gradient-to-br from-accent/10 to-success/10">
          <div class="flex items-center justify-between border-b border-border pb-4">
            <span class="font-semibold">
              Workspace / Overview
            </span>
            <span class="rounded-full bg-success/15 px-3 py-1 text-xs text-success">
              On track
            </span>
          </div>
          <div class="my-5 grid grid-cols-3 gap-3">
            <div class="rounded-lg bg-background p-3">
              <p class="text-xs text-muted-foreground">
                Projects
              </p>
              <p class="text-2xl font-semibold">
                24
              </p>
            </div>
            <div class="rounded-lg bg-background p-3">
              <p class="text-xs text-muted-foreground">
                Complete
              </p>
              <p class="text-2xl font-semibold">
                86%
              </p>
            </div>
            <div class="rounded-lg bg-background p-3">
              <p class="text-xs text-muted-foreground">
                People
              </p>
              <p class="text-2xl font-semibold">
                12
              </p>
            </div>
          </div>
          <div class="flex h-32 items-end gap-3 rounded-lg bg-background p-4" aria-label="Weekly activity increasing">
            <div class="h-1/3 flex-1 rounded-t bg-accent/30">
            </div>
            <div class="h-2/3 flex-1 rounded-t bg-accent/50">
            </div>
            <div class="h-1/2 flex-1 rounded-t bg-accent/40">
            </div>
            <div class="h-full flex-1 rounded-t bg-accent">
            </div>
            <div class="h-4/5 flex-1 rounded-t bg-success/60">
            </div>
          </div>
          <p class="mt-4 text-xs text-muted-foreground">
            Your team shipped 18 milestones this week.
          </p>
        </div>
        <div class="self-center">
          <p class="mb-3 text-sm font-semibold text-accent">
            02 / WORK BETTER
          </p>
          <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
            Make progress visible
          </h2>
          <p class="mt-4 text-base leading-7 text-muted-foreground">
            Turn ambitious goals into clear milestones everyone can follow.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>`,
        },
        {
          name: "Bento grid",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="mb-8">
      <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
        Room for every kind of work.
      </h2>
      <p class="mt-4 text-base leading-7 text-muted-foreground">
        A calmer way to plan, collaborate, and bring your best work to life.
      </p>
    </div>
    <div class="grid gap-5 @lg:grid-cols-3">
      <div class="@lg:col-span-2">
        <div aria-label="Project dashboard preview" class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5 bg-gradient-to-br from-accent/10 to-success/10">
          <div class="flex items-center justify-between border-b border-border pb-4">
            <span class="font-semibold">
              Workspace / Overview
            </span>
            <span class="rounded-full bg-success/15 px-3 py-1 text-xs text-success">
              On track
            </span>
          </div>
          <div class="my-5 grid grid-cols-3 gap-3">
            <div class="rounded-lg bg-background p-3">
              <p class="text-xs text-muted-foreground">
                Projects
              </p>
              <p class="text-2xl font-semibold">
                24
              </p>
            </div>
            <div class="rounded-lg bg-background p-3">
              <p class="text-xs text-muted-foreground">
                Complete
              </p>
              <p class="text-2xl font-semibold">
                86%
              </p>
            </div>
            <div class="rounded-lg bg-background p-3">
              <p class="text-xs text-muted-foreground">
                People
              </p>
              <p class="text-2xl font-semibold">
                12
              </p>
            </div>
          </div>
          <div class="flex h-32 items-end gap-3 rounded-lg bg-background p-4" aria-label="Weekly activity increasing">
            <div class="h-1/3 flex-1 rounded-t bg-accent/30">
            </div>
            <div class="h-2/3 flex-1 rounded-t bg-accent/50">
            </div>
            <div class="h-1/2 flex-1 rounded-t bg-accent/40">
            </div>
            <div class="h-full flex-1 rounded-t bg-accent">
            </div>
            <div class="h-4/5 flex-1 rounded-t bg-success/60">
            </div>
          </div>
          <p class="mt-4 text-xs text-muted-foreground">
            Your team shipped 18 milestones this week.
          </p>
        </div>
      </div>
      <article class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5 bg-accent/10">
        <span class="text-4xl">
          ↗
        </span>
        <h3 class="mt-12 text-2xl font-semibold">
          Stay in sync
        </h3>
        <p class="mt-3 text-sm leading-6 text-muted-foreground">
          Less checking in. More moving forward.
        </p>
      </article>
      <article class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5 @lg:col-span-3">
        <h3 class="text-xl font-semibold">
          A home for every idea
        </h3>
        <p class="mt-2 text-sm leading-6 text-muted-foreground">
          Notes, tasks, and decisions. Connected from day one.
        </p>
      </article>
    </div>
  </div>
</section>`,
        },
      ],
    },
    {
      slug: "pricing-sections",
      name: "Pricing sections",
      description: "Help customers compare plans and choose the right fit.",
      variants: [
        {
          name: "Three tiers",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="mb-10 text-center">
      <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
        Simple plans. Room to grow.
      </h2>
      <p class="mt-4 text-base leading-7 text-muted-foreground">
        Start small and upgrade when you need more. All prices in USD.
      </p>
    </div>
    <div class="grid gap-5 @lg:grid-cols-3">
      <article class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5 flex flex-col ">
        <p class="mb-4 text-xs text-muted-foreground">
          For individuals
        </p>
        <h3 class="text-xl font-semibold">
          Starter
        </h3>
        <p class="mt-2 text-sm leading-6 text-muted-foreground">
          Build your personal workflow.
        </p>
        <p class="my-6 text-4xl font-semibold">
          $12
          <span class="text-sm font-normal text-muted-foreground">
             / seat / month
          </span>
        </p>
        <ul class="mb-7 flex-1 space-y-3 text-sm">
          <li class="flex gap-2">
            <span class="text-success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true">
                <path d="m5 12 4 4L19 6" />
              </svg>
            </span>
            Unlimited tasks
          </li>
          <li class="flex gap-2">
            <span class="text-success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true">
                <path d="m5 12 4 4L19 6" />
              </svg>
            </span>
            5 shared workspaces
          </li>
          <li class="flex gap-2">
            <span class="text-success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true">
                <path d="m5 12 4 4L19 6" />
              </svg>
            </span>
            Community support
          </li>
        </ul>
        <a href="#" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          Choose Starter
        </a>
      </article>
      <article class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5 flex flex-col border-accent bg-accent/5">
        <p class="mb-4 w-fit rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
          Most popular
        </p>
        <h3 class="text-xl font-semibold">
          Team
        </h3>
        <p class="mt-2 text-sm leading-6 text-muted-foreground">
          Bring everyone together.
        </p>
        <p class="my-6 text-4xl font-semibold">
          $24
          <span class="text-sm font-normal text-muted-foreground">
             / seat / month
          </span>
        </p>
        <ul class="mb-7 flex-1 space-y-3 text-sm">
          <li class="flex gap-2">
            <span class="text-success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true">
                <path d="m5 12 4 4L19 6" />
              </svg>
            </span>
            Unlimited tasks
          </li>
          <li class="flex gap-2">
            <span class="text-success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true">
                <path d="m5 12 4 4L19 6" />
              </svg>
            </span>
            10 shared workspaces
          </li>
          <li class="flex gap-2">
            <span class="text-success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true">
                <path d="m5 12 4 4L19 6" />
              </svg>
            </span>
            Priority support
          </li>
        </ul>
        <a href="#" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          Choose Team
        </a>
      </article>
      <article class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5 flex flex-col ">
        <p class="mb-4 text-xs text-muted-foreground">
          For growing organizations
        </p>
        <h3 class="text-xl font-semibold">
          Business
        </h3>
        <p class="mt-2 text-sm leading-6 text-muted-foreground">
          Scale with confidence.
        </p>
        <p class="my-6 text-4xl font-semibold">
          $48
          <span class="text-sm font-normal text-muted-foreground">
             / seat / month
          </span>
        </p>
        <ul class="mb-7 flex-1 space-y-3 text-sm">
          <li class="flex gap-2">
            <span class="text-success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true">
                <path d="m5 12 4 4L19 6" />
              </svg>
            </span>
            Unlimited tasks
          </li>
          <li class="flex gap-2">
            <span class="text-success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true">
                <path d="m5 12 4 4L19 6" />
              </svg>
            </span>
            15 shared workspaces
          </li>
          <li class="flex gap-2">
            <span class="text-success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true">
                <path d="m5 12 4 4L19 6" />
              </svg>
            </span>
            Priority support
          </li>
        </ul>
        <a href="#" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          Choose Business
        </a>
      </article>
    </div>
  </div>
</section>`,
        },
        {
          name: "Billing toggle",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="group">
      <div class="mb-8 text-center">
        <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
          Invest in better work.
        </h2>
        <p class="mt-4 text-base leading-7 text-muted-foreground">
          Annual billing saves 20%. Prices shown per seat, per month in USD.
        </p>
        <label class="mt-6 inline-flex cursor-pointer items-center gap-3 rounded-full border border-border p-3 text-sm">
          <span>
            Monthly
          </span>
          <input type="checkbox" class="peer size-4 accent-primary" aria-label="Switch to annual billing" />
          <span class="font-semibold peer-checked:text-accent">
            Annual · save 20%
          </span>
        </label>
      </div>
      <div class="grid gap-5 @lg:grid-cols-3">
        <article class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5 flex flex-col ">
          <p class="mb-4 text-xs text-muted-foreground">
            For individuals
          </p>
          <h3 class="text-xl font-semibold">
            Starter
          </h3>
          <p class="mt-2 text-sm leading-6 text-muted-foreground">
            Build your personal workflow.
          </p>
          <p class="my-6 text-4xl font-semibold">
            <span class="group-has-[:checked]:hidden">
              $12
            </span>
            <span class="hidden group-has-[:checked]:inline">
              $9
            </span>
            <span class="text-sm font-normal text-muted-foreground">
               / seat / month
            </span>
          </p>
          <ul class="mb-7 flex-1 space-y-3 text-sm">
            <li class="flex gap-2">
              <span class="text-success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true">
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </span>
              Unlimited tasks
            </li>
            <li class="flex gap-2">
              <span class="text-success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true">
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </span>
              5 shared workspaces
            </li>
            <li class="flex gap-2">
              <span class="text-success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true">
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </span>
              Community support
            </li>
          </ul>
          <a href="#" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Choose Starter
          </a>
        </article>
        <article class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5 flex flex-col border-accent bg-accent/5">
          <p class="mb-4 w-fit rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
            Most popular
          </p>
          <h3 class="text-xl font-semibold">
            Team
          </h3>
          <p class="mt-2 text-sm leading-6 text-muted-foreground">
            Bring everyone together.
          </p>
          <p class="my-6 text-4xl font-semibold">
            <span class="group-has-[:checked]:hidden">
              $24
            </span>
            <span class="hidden group-has-[:checked]:inline">
              $19
            </span>
            <span class="text-sm font-normal text-muted-foreground">
               / seat / month
            </span>
          </p>
          <ul class="mb-7 flex-1 space-y-3 text-sm">
            <li class="flex gap-2">
              <span class="text-success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true">
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </span>
              Unlimited tasks
            </li>
            <li class="flex gap-2">
              <span class="text-success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true">
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </span>
              10 shared workspaces
            </li>
            <li class="flex gap-2">
              <span class="text-success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true">
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </span>
              Priority support
            </li>
          </ul>
          <a href="#" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Choose Team
          </a>
        </article>
        <article class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5 flex flex-col ">
          <p class="mb-4 text-xs text-muted-foreground">
            For growing organizations
          </p>
          <h3 class="text-xl font-semibold">
            Business
          </h3>
          <p class="mt-2 text-sm leading-6 text-muted-foreground">
            Scale with confidence.
          </p>
          <p class="my-6 text-4xl font-semibold">
            <span class="group-has-[:checked]:hidden">
              $48
            </span>
            <span class="hidden group-has-[:checked]:inline">
              $38
            </span>
            <span class="text-sm font-normal text-muted-foreground">
               / seat / month
            </span>
          </p>
          <ul class="mb-7 flex-1 space-y-3 text-sm">
            <li class="flex gap-2">
              <span class="text-success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true">
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </span>
              Unlimited tasks
            </li>
            <li class="flex gap-2">
              <span class="text-success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true">
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </span>
              15 shared workspaces
            </li>
            <li class="flex gap-2">
              <span class="text-success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5" aria-hidden="true">
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </span>
              Priority support
            </li>
          </ul>
          <a href="#" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Choose Business
          </a>
        </article>
      </div>
    </div>
  </div>
</section>`,
        },
        {
          name: "Comparison list",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="mb-8">
      <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
        Find your fit.
      </h2>
      <p class="mt-4 text-base leading-7 text-muted-foreground">
        Every plan includes secure hosting and unlimited personal tasks.
      </p>
    </div>
    <div class="overflow-x-auto rounded-xl border border-border">
      <table class="w-full min-w-96 text-left text-sm">
        <caption class="sr-only">
          Monthly plan comparison in USD
        </caption>
        <thead class="bg-subtle">
          <tr>
            <th scope="col" class="p-4">
              Included
            </th>
            <th scope="col" class="p-4">
              Starter · $12
            </th>
            <th scope="col" class="p-4">
              Team · $24
            </th>
            <th scope="col" class="p-4">
              Business · $48
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="border-t border-border">
            <th scope="row" class="p-4 font-medium">
              Shared workspaces
            </th>
            <td class="p-4">
              5
            </td>
            <td class="p-4">
              10
            </td>
            <td class="p-4">
              15
            </td>
          </tr>
          <tr class="border-t border-border">
            <th scope="row" class="p-4 font-medium">
              Guest access
            </th>
            <td class="p-4">
              Limited
            </td>
            <td class="p-4">
              Unlimited
            </td>
            <td class="p-4">
              Unlimited
            </td>
          </tr>
          <tr class="border-t border-border">
            <th scope="row" class="p-4 font-medium">
              Support
            </th>
            <td class="p-4">
              Community
            </td>
            <td class="p-4">
              Priority
            </td>
            <td class="p-4">
              Dedicated
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</section>`,
        },
      ],
    },
    {
      slug: "cta-sections",
      name: "Call to action sections",
      description: "Invite visitors to take the next step.",
      variants: [
        {
          name: "Centered card",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5 text-center">
      <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
        Your best work is ahead.
      </h2>
      <p class="mt-4 text-base leading-7 text-muted-foreground">
        Give your team the space to do its best work.
      </p>
      <div class="mt-7">
        <div class="flex flex-col gap-3 @sm:flex-row @sm:justify-center">
          <a href="#" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Start free trial
          </a>
          <a href="#" class="inline-flex items-center justify-center rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Watch demo ↗
          </a>
        </div>
      </div>
    </div>
  </div>
</section>`,
        },
        {
          name: "Split with actions",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5 @lg:flex @lg:items-center @lg:justify-between @lg:gap-8">
      <div>
        <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
          Ready when you are.
        </h2>
        <p class="mt-4 text-base leading-7 text-muted-foreground">
          Give your team the space to do its best work.
        </p>
      </div>
      <div class="mt-7">
        <div class="flex flex-col gap-3 @sm:flex-row @sm:justify-center">
          <a href="#" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Start free trial
          </a>
          <a href="#" class="inline-flex items-center justify-center rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Watch demo ↗
          </a>
        </div>
      </div>
    </div>
  </div>
</section>`,
        },
        {
          name: "Gradient panel",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5 bg-gradient-to-br from-accent/20 via-background to-success/15 text-center">
      <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
        Make room for what matters.
      </h2>
      <p class="mt-4 text-base leading-7 text-muted-foreground">
        Give your team the space to do its best work.
      </p>
      <div class="mt-7">
        <div class="flex flex-col gap-3 @sm:flex-row @sm:justify-center">
          <a href="#" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Start free trial
          </a>
          <a href="#" class="inline-flex items-center justify-center rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Watch demo ↗
          </a>
        </div>
      </div>
    </div>
  </div>
</section>`,
        },
      ],
    },
    {
      slug: "faq-sections",
      name: "FAQ sections",
      description: "Answer common questions and make it easy to get help.",
      variants: [
        {
          name: "Accordion",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="mx-auto max-w-3xl">
      <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
        Good questions. Clear answers.
      </h2>
      <p class="mt-4 text-base leading-7 text-muted-foreground">
        A calmer way to plan, collaborate, and bring your best work to life.
      </p>
      <div class="mt-6">
        <details class="group border-b border-border py-5">
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Can I try it before committing?
            <span class="text-xl group-open:hidden" aria-hidden="true">
              +
            </span>
            <span class="hidden text-xl group-open:inline" aria-hidden="true">
              −
            </span>
          </summary>
          <p class="mt-3 pr-6 text-sm leading-6 text-muted-foreground">
            Yes. Every plan includes a 14-day free trial with no credit card required.
          </p>
        </details>
        <details class="group border-b border-border py-5">
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Can I change plans later?
            <span class="text-xl group-open:hidden" aria-hidden="true">
              +
            </span>
            <span class="hidden text-xl group-open:inline" aria-hidden="true">
              −
            </span>
          </summary>
          <p class="mt-3 pr-6 text-sm leading-6 text-muted-foreground">
            Upgrade or downgrade whenever your team needs change. Your work stays with you.
          </p>
        </details>
        <details class="group border-b border-border py-5">
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            How does billing work?
            <span class="text-xl group-open:hidden" aria-hidden="true">
              +
            </span>
            <span class="hidden text-xl group-open:inline" aria-hidden="true">
              −
            </span>
          </summary>
          <p class="mt-3 pr-6 text-sm leading-6 text-muted-foreground">
            Choose monthly billing or save 20% with an annual subscription.
          </p>
        </details>
        <details class="group border-b border-border py-5">
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Can I invite guests?
            <span class="text-xl group-open:hidden" aria-hidden="true">
              +
            </span>
            <span class="hidden text-xl group-open:inline" aria-hidden="true">
              −
            </span>
          </summary>
          <p class="mt-3 pr-6 text-sm leading-6 text-muted-foreground">
            Yes. Invite collaborators to specific projects without sharing your entire workspace.
          </p>
        </details>
      </div>
    </div>
  </div>
</section>`,
        },
        {
          name: "Two columns",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="grid gap-5 @lg:grid-cols-2">
      <div>
        <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
          A little more clarity.
        </h2>
        <p class="mt-4 text-base leading-7 text-muted-foreground">
          Everything you need to know before getting started.
        </p>
      </div>
      <div>
        <details class="group border-b border-border py-5">
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Can I try it before committing?
            <span class="text-xl group-open:hidden" aria-hidden="true">
              +
            </span>
            <span class="hidden text-xl group-open:inline" aria-hidden="true">
              −
            </span>
          </summary>
          <p class="mt-3 pr-6 text-sm leading-6 text-muted-foreground">
            Yes. Every plan includes a 14-day free trial with no credit card required.
          </p>
        </details>
        <details class="group border-b border-border py-5">
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Can I change plans later?
            <span class="text-xl group-open:hidden" aria-hidden="true">
              +
            </span>
            <span class="hidden text-xl group-open:inline" aria-hidden="true">
              −
            </span>
          </summary>
          <p class="mt-3 pr-6 text-sm leading-6 text-muted-foreground">
            Upgrade or downgrade whenever your team needs change. Your work stays with you.
          </p>
        </details>
        <details class="group border-b border-border py-5">
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            How does billing work?
            <span class="text-xl group-open:hidden" aria-hidden="true">
              +
            </span>
            <span class="hidden text-xl group-open:inline" aria-hidden="true">
              −
            </span>
          </summary>
          <p class="mt-3 pr-6 text-sm leading-6 text-muted-foreground">
            Choose monthly billing or save 20% with an annual subscription.
          </p>
        </details>
        <details class="group border-b border-border py-5">
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Can I invite guests?
            <span class="text-xl group-open:hidden" aria-hidden="true">
              +
            </span>
            <span class="hidden text-xl group-open:inline" aria-hidden="true">
              −
            </span>
          </summary>
          <p class="mt-3 pr-6 text-sm leading-6 text-muted-foreground">
            Yes. Invite collaborators to specific projects without sharing your entire workspace.
          </p>
        </details>
      </div>
    </div>
  </div>
</section>`,
        },
        {
          name: "Contact card",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="grid gap-5 @lg:grid-cols-2">
      <div>
        <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
          Frequently asked questions
        </h2>
        <p class="mt-4 text-base leading-7 text-muted-foreground">
          A calmer way to plan, collaborate, and bring your best work to life.
        </p>
        <details class="group border-b border-border py-5">
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Can I try it before committing?
            <span class="text-xl group-open:hidden" aria-hidden="true">
              +
            </span>
            <span class="hidden text-xl group-open:inline" aria-hidden="true">
              −
            </span>
          </summary>
          <p class="mt-3 pr-6 text-sm leading-6 text-muted-foreground">
            Yes. Every plan includes a 14-day free trial with no credit card required.
          </p>
        </details>
        <details class="group border-b border-border py-5">
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Can I change plans later?
            <span class="text-xl group-open:hidden" aria-hidden="true">
              +
            </span>
            <span class="hidden text-xl group-open:inline" aria-hidden="true">
              −
            </span>
          </summary>
          <p class="mt-3 pr-6 text-sm leading-6 text-muted-foreground">
            Upgrade or downgrade whenever your team needs change. Your work stays with you.
          </p>
        </details>
        <details class="group border-b border-border py-5">
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            How does billing work?
            <span class="text-xl group-open:hidden" aria-hidden="true">
              +
            </span>
            <span class="hidden text-xl group-open:inline" aria-hidden="true">
              −
            </span>
          </summary>
          <p class="mt-3 pr-6 text-sm leading-6 text-muted-foreground">
            Choose monthly billing or save 20% with an annual subscription.
          </p>
        </details>
        <details class="group border-b border-border py-5">
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Can I invite guests?
            <span class="text-xl group-open:hidden" aria-hidden="true">
              +
            </span>
            <span class="hidden text-xl group-open:inline" aria-hidden="true">
              −
            </span>
          </summary>
          <p class="mt-3 pr-6 text-sm leading-6 text-muted-foreground">
            Yes. Invite collaborators to specific projects without sharing your entire workspace.
          </p>
        </details>
      </div>
      <aside class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5 self-start">
        <span class="inline-flex size-12 items-center justify-center rounded-full bg-accent/15 text-accent">
          ?
        </span>
        <h3 class="mt-5 text-xl font-semibold">
          Still have a question?
        </h3>
        <p class="my-4 text-sm leading-6 text-muted-foreground">
          Our friendly team can help you find the right fit.
        </p>
        <a href="mailto:hello@example.com" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          Contact us
        </a>
      </aside>
    </div>
  </div>
</section>`,
        },
      ],
    },
    {
      slug: "testimonial-sections",
      name: "Testimonial sections",
      description: "Share illustrative customer perspectives and product experiences.",
      variants: [
        {
          name: "Spotlight quote",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="mx-auto max-w-3xl">
      <figure class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
        <blockquote class="text-xl font-medium leading-8">
          “We finally spend more time doing the work than figuring out where it lives.”
        </blockquote>
        <figcaption class="mt-6 flex items-center gap-3">
          <span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm text-accent">
            ME
          </span>
          <span class="text-sm font-semibold">
            Mira Everbrook
            <span class="block font-normal text-muted-foreground">
              Designer at Paper Comet
            </span>
          </span>
        </figcaption>
      </figure>
      <p class="mt-4 text-xs text-muted-foreground">
        Illustrative testimonial. All people and companies are fictional.
      </p>
    </div>
  </div>
</section>`,
        },
        {
          name: "Quote grid",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="grid gap-5 @lg:grid-cols-3">
      <figure class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
        <blockquote class="text-xl font-medium leading-8">
          “We finally spend more time doing the work than figuring out where it lives.”
        </blockquote>
        <figcaption class="mt-6 flex items-center gap-3">
          <span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm text-accent">
            ME
          </span>
          <span class="text-sm font-semibold">
            Mira Everbrook
            <span class="block font-normal text-muted-foreground">
              Designer at Paper Comet
            </span>
          </span>
        </figcaption>
      </figure>
      <figure class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
        <blockquote class="text-xl font-medium leading-8">
          “A thoughtful workspace that makes every Monday feel a little more manageable.”
        </blockquote>
        <figcaption class="mt-6 flex items-center gap-3">
          <span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm text-accent">
            TC
          </span>
          <span class="text-sm font-semibold">
            Theo Cloudwell
            <span class="block font-normal text-muted-foreground">
              Founder at Fern Orbit
            </span>
          </span>
        </figcaption>
      </figure>
      <figure class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
        <blockquote class="text-xl font-medium leading-8">
          “Our handoffs are clearer, our meetings are shorter, and our team feels connected.”
        </blockquote>
        <figcaption class="mt-6 flex items-center gap-3">
          <span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm text-accent">
            NS
          </span>
          <span class="text-sm font-semibold">
            Nia Starlingvale
            <span class="block font-normal text-muted-foreground">
              Team lead at Pebble Atlas
            </span>
          </span>
        </figcaption>
      </figure>
    </div>
    <p class="mt-5 text-xs text-muted-foreground">
      Sample stories from fictional people and companies.
    </p>
  </div>
</section>`,
        },
        {
          name: "Rated reviews",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="mb-8">
      <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
        Made for the way teams work.
      </h2>
      <p class="mt-4 text-base leading-7 text-muted-foreground">
        Illustrative reviews featuring fictional people and companies.
      </p>
    </div>
    <div class="grid gap-5 @lg:grid-cols-3">
      <figure class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
        <p class="mb-5 tracking-widest text-accent" aria-label="5 out of 5 stars">
          ★★★★★
        </p>
        <blockquote class="text-xl font-medium leading-8">
          “We finally spend more time doing the work than figuring out where it lives.”
        </blockquote>
        <figcaption class="mt-6 flex items-center gap-3">
          <span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm text-accent">
            ME
          </span>
          <span class="text-sm font-semibold">
            Mira Everbrook
            <span class="block font-normal text-muted-foreground">
              Designer at Paper Comet
            </span>
          </span>
        </figcaption>
      </figure>
      <figure class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
        <p class="mb-5 tracking-widest text-accent" aria-label="5 out of 5 stars">
          ★★★★★
        </p>
        <blockquote class="text-xl font-medium leading-8">
          “A thoughtful workspace that makes every Monday feel a little more manageable.”
        </blockquote>
        <figcaption class="mt-6 flex items-center gap-3">
          <span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm text-accent">
            TC
          </span>
          <span class="text-sm font-semibold">
            Theo Cloudwell
            <span class="block font-normal text-muted-foreground">
              Founder at Fern Orbit
            </span>
          </span>
        </figcaption>
      </figure>
      <figure class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
        <p class="mb-5 tracking-widest text-accent" aria-label="5 out of 5 stars">
          ★★★★★
        </p>
        <blockquote class="text-xl font-medium leading-8">
          “Our handoffs are clearer, our meetings are shorter, and our team feels connected.”
        </blockquote>
        <figcaption class="mt-6 flex items-center gap-3">
          <span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm text-accent">
            NS
          </span>
          <span class="text-sm font-semibold">
            Nia Starlingvale
            <span class="block font-normal text-muted-foreground">
              Team lead at Pebble Atlas
            </span>
          </span>
        </figcaption>
      </figure>
    </div>
  </div>
</section>`,
        },
      ],
    },
    {
      slug: "logo-clouds",
      name: "Logo clouds",
      description: "Display sample company wordmarks as visual social proof.",
      variants: [
        {
          name: "Wordmark row",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <p class="mb-8 text-center text-sm leading-6 text-muted-foreground">
      A workspace for ambitious teams · Sample companies
    </p>
    <div class="flex flex-wrap items-center justify-center gap-x-12 gap-y-7 text-xl font-semibold tracking-tight text-muted-foreground">
      <span>
        ◈ Northstar
      </span>
      <span>
        orbit.
      </span>
      <span>
        PAPERWORK
      </span>
      <span>
        Layers
      </span>
      <span>
        ↗ Momentum
      </span>
      <span>
        Sonder
      </span>
    </div>
  </div>
</section>`,
        },
        {
          name: "Framed cloud",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
      <p class="mb-8 text-center text-xs uppercase tracking-widest text-muted-foreground">
        In good company · Illustrative brands
      </p>
      <div class="flex flex-wrap items-center justify-center gap-x-12 gap-y-7 text-xl font-semibold tracking-tight text-muted-foreground">
        <span>
          ◈ Northstar
        </span>
        <span>
          orbit.
        </span>
        <span>
          PAPERWORK
        </span>
        <span>
          Layers
        </span>
        <span>
          ↗ Momentum
        </span>
        <span>
          Sonder
        </span>
      </div>
    </div>
  </div>
</section>`,
        },
        {
          name: "Split introduction",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="grid gap-5 @lg:grid-cols-2">
      <div>
        <h2 class="text-2xl font-semibold">
          Big ideas come from everywhere.
        </h2>
        <p class="mt-3 text-sm leading-6 text-muted-foreground">
          Sample brands for your next customer story.
        </p>
      </div>
      <div class="flex flex-wrap items-center justify-center gap-x-12 gap-y-7 text-xl font-semibold tracking-tight text-muted-foreground">
        <span>
          ◈ Northstar
        </span>
        <span>
          orbit.
        </span>
        <span>
          PAPERWORK
        </span>
        <span>
          Layers
        </span>
        <span>
          ↗ Momentum
        </span>
        <span>
          Sonder
        </span>
      </div>
    </div>
  </div>
</section>`,
        },
      ],
    },
    {
      slug: "metrics-sections",
      name: "Metrics sections",
      description: "Highlight key outcomes and business milestones.",
      variants: [
        {
          name: "Big numbers",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="mb-10">
      <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
        Progress you can see.
      </h2>
      <p class="mt-4 text-base leading-7 text-muted-foreground">
        Illustrative metrics for your next product story.
      </p>
    </div>
    <div class="grid gap-5 @lg:grid-cols-3">
      <div class="border-l-2 border-accent/40 pl-6">
        <p class="text-5xl font-semibold tracking-tight text-accent">
          32k+
        </p>
        <h3 class="mt-3 font-medium">
          Projects organized
        </h3>
      </div>
      <div class="border-l-2 border-accent/40 pl-6">
        <p class="text-5xl font-semibold tracking-tight text-accent">
          98%
        </p>
        <h3 class="mt-3 font-medium">
          Customer satisfaction
        </h3>
      </div>
      <div class="border-l-2 border-accent/40 pl-6">
        <p class="text-5xl font-semibold tracking-tight text-accent">
          120+
        </p>
        <h3 class="mt-3 font-medium">
          Countries connected
        </h3>
      </div>
    </div>
  </div>
</section>`,
        },
        {
          name: "With descriptions",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="mb-10">
      <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
        Progress you can see.
      </h2>
      <p class="mt-4 text-base leading-7 text-muted-foreground">
        Illustrative metrics for your next product story.
      </p>
    </div>
    <div class="grid gap-5 @lg:grid-cols-3">
      <div class="border-l-2 border-accent/40 pl-6">
        <p class="text-5xl font-semibold tracking-tight text-accent">
          32k+
        </p>
        <h3 class="mt-3 font-medium">
          Projects organized
        </h3>
        <p class="mt-2 text-sm leading-6 text-muted-foreground">
          More space for ideas to become reality.
        </p>
      </div>
      <div class="border-l-2 border-accent/40 pl-6">
        <p class="text-5xl font-semibold tracking-tight text-accent">
          98%
        </p>
        <h3 class="mt-3 font-medium">
          Customer satisfaction
        </h3>
        <p class="mt-2 text-sm leading-6 text-muted-foreground">
          Based on our illustrative sample survey.
        </p>
      </div>
      <div class="border-l-2 border-accent/40 pl-6">
        <p class="text-5xl font-semibold tracking-tight text-accent">
          120+
        </p>
        <h3 class="mt-3 font-medium">
          Countries connected
        </h3>
        <p class="mt-2 text-sm leading-6 text-muted-foreground">
          Better collaboration across time zones.
        </p>
      </div>
    </div>
  </div>
</section>`,
        },
        {
          name: "Metric cards",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="mb-10">
      <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
        Progress you can see.
      </h2>
      <p class="mt-4 text-base leading-7 text-muted-foreground">
        Illustrative metrics for your next product story.
      </p>
    </div>
    <div class="grid gap-5 @lg:grid-cols-3">
      <div class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
        <p class="text-5xl font-semibold tracking-tight text-accent">
          32k+
        </p>
        <h3 class="mt-3 font-medium">
          Projects organized
        </h3>
        <p class="mt-2 text-sm leading-6 text-muted-foreground">
          More space for ideas to become reality.
        </p>
      </div>
      <div class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
        <p class="text-5xl font-semibold tracking-tight text-accent">
          98%
        </p>
        <h3 class="mt-3 font-medium">
          Customer satisfaction
        </h3>
        <p class="mt-2 text-sm leading-6 text-muted-foreground">
          Based on our illustrative sample survey.
        </p>
      </div>
      <div class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
        <p class="text-5xl font-semibold tracking-tight text-accent">
          120+
        </p>
        <h3 class="mt-3 font-medium">
          Countries connected
        </h3>
        <p class="mt-2 text-sm leading-6 text-muted-foreground">
          Better collaboration across time zones.
        </p>
      </div>
    </div>
  </div>
</section>`,
        },
      ],
    },
    {
      slug: "newsletter-sections",
      name: "Newsletter sections",
      description: "Collect email subscriptions with a clear value proposition.",
      variants: [
        {
          name: "Inline signup",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="grid gap-5 @lg:grid-cols-2">
      <div>
        <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
          A little perspective, delivered.
        </h2>
        <p class="mt-4 text-base leading-7 text-muted-foreground">
          Monthly ideas on building thoughtful teams and better workflows.
        </p>
      </div>
      <div class="self-center">
        <form action="#" class="flex flex-col gap-3 @md:flex-row">
          <div class="min-w-0 flex-1">
            <label for="newsletter-sections-1-email" class="sr-only">
              Work email
            </label>
            <input id="newsletter-sections-1-email" name="email" type="email" autocomplete="email" required placeholder="you@company.com" class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
          </div>
          <button type="submit" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Subscribe
          </button>
        </form>
      </div>
    </div>
  </div>
</section>`,
        },
        {
          name: "Privacy card",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="mx-auto max-w-2xl rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
      <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
        Good ideas. No noise.
      </h2>
      <p class="mt-4 text-base leading-7 text-muted-foreground">
        Join our monthly letter for practical advice and fresh perspectives.
      </p>
      <div class="mt-6">
        <form action="#" class="flex flex-col gap-3 @md:flex-row">
          <div class="min-w-0 flex-1">
            <label for="newsletter-sections-2-email" class="sr-only">
              Work email
            </label>
            <input id="newsletter-sections-2-email" name="email" type="email" autocomplete="email" required placeholder="you@company.com" class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
          </div>
          <button type="submit" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Subscribe
          </button>
        </form>
      </div>
      <p class="mt-4 text-xs text-muted-foreground">
        By subscribing, you agree to our 
        <a href="#" class="underline">
          privacy policy
        </a>
        . Unsubscribe anytime.
      </p>
    </div>
  </div>
</section>`,
        },
        {
          name: "Editorial signup",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <div class="border-y border-border py-10">
      <p class="mb-3 text-xs font-semibold tracking-widest text-accent">
        THE FIELD NOTES
      </p>
      <div class="grid gap-5 @lg:grid-cols-2">
        <div>
          <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
            Stay curious.
          </h2>
          <p class="mt-4 text-base leading-7 text-muted-foreground">
            One thoughtful email on the first Tuesday of every month.
          </p>
        </div>
        <div class="self-center">
          <form action="#" class="flex flex-col gap-3 @md:flex-row">
            <div class="min-w-0 flex-1">
              <label for="newsletter-sections-3-email" class="sr-only">
                Work email
              </label>
              <input id="newsletter-sections-3-email" name="email" type="email" autocomplete="email" required placeholder="you@company.com" class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
            </div>
            <button type="submit" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
              Count me in
            </button>
          </form>
          <p class="mt-3 text-sm leading-6 text-muted-foreground">
            Free to read. Easy to leave.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>`,
        },
      ],
    },
    {
      slug: "footers",
      name: "Footers",
      description: "Close your pages with useful links and brand information.",
      variants: [
        {
          name: "Links and newsletter",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <footer>
      <div class="grid gap-10 @3xl:grid-cols-2">
        <div>
          <a href="#" class="text-xl font-bold tracking-tight">
            ◈ Forma
          </a>
          <p class="my-5 text-sm leading-6 text-muted-foreground">
            A little less friction. A lot more possibility.
          </p>
          <form action="#" class="flex flex-col gap-3 @md:flex-row">
            <div class="min-w-0 flex-1">
              <label for="footers-1-email" class="sr-only">
                Work email
              </label>
              <input id="footers-1-email" name="email" type="email" autocomplete="email" required placeholder="you@company.com" class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
            </div>
            <button type="submit" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
              Subscribe
            </button>
          </form>
        </div>
        <div class="grid grid-cols-3 gap-4">
          <div>
            <h3 class="mb-4 text-sm font-semibold">
              Product
            </h3>
            <ul class="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="#" class="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                  Overview
                </a>
              </li>
              <li>
                <a href="#" class="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                  Features
                </a>
              </li>
              <li>
                <a href="#" class="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                  Pricing
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 class="mb-4 text-sm font-semibold">
              Company
            </h3>
            <ul class="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="#" class="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                  About
                </a>
              </li>
              <li>
                <a href="#" class="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" class="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 class="mb-4 text-sm font-semibold">
              Resources
            </h3>
            <ul class="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="#" class="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                  Help center
                </a>
              </li>
              <li>
                <a href="#" class="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                  Guides
                </a>
              </li>
              <li>
                <a href="#" class="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                  Privacy
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <p class="mt-10 border-t border-border pt-6 text-xs text-muted-foreground">
        © 2026 Forma. All rights reserved.
      </p>
    </footer>
  </div>
</section>`,
        },
        {
          name: "Simple centered",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <footer class="space-y-6 text-center">
      <a href="#" class="text-xl font-bold tracking-tight">
        ◈ Forma
      </a>
      <nav aria-label="Footer" class="flex flex-wrap justify-center gap-6 text-sm">
        <a href="#">
          About
        </a>
        <a href="#">
          Privacy
        </a>
        <a href="#">
          Terms
        </a>
        <a href="mailto:hello@example.com">
          Contact
        </a>
      </nav>
      <p class="text-xs text-muted-foreground">
        © 2026 Forma. Made for meaningful work.
      </p>
    </footer>
  </div>
</section>`,
        },
        {
          name: "Big wordmark",
          layout: "full",
          html: `<section class="bg-background px-5 py-14 text-foreground @md:px-10 @3xl:px-16 ">
  <div class="mx-auto max-w-6xl">
    <footer>
      <div class="grid grid-cols-3 gap-5">
        <div>
          <h3 class="mb-4 text-sm font-semibold">
            Product
          </h3>
          <ul class="space-y-3 text-sm text-muted-foreground">
            <li>
              <a href="#" class="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                Overview
              </a>
            </li>
            <li>
              <a href="#" class="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                Features
              </a>
            </li>
            <li>
              <a href="#" class="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                Pricing
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 class="mb-4 text-sm font-semibold">
            Company
          </h3>
          <ul class="space-y-3 text-sm text-muted-foreground">
            <li>
              <a href="#" class="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                About
              </a>
            </li>
            <li>
              <a href="#" class="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                Careers
              </a>
            </li>
            <li>
              <a href="#" class="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 class="mb-4 text-sm font-semibold">
            Resources
          </h3>
          <ul class="space-y-3 text-sm text-muted-foreground">
            <li>
              <a href="#" class="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                Help center
              </a>
            </li>
            <li>
              <a href="#" class="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                Guides
              </a>
            </li>
            <li>
              <a href="#" class="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                Privacy
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p class="mt-12 text-center text-7xl font-bold tracking-tighter text-foreground/10 @lg:text-9xl">
        forma.
      </p>
      <p class="mt-4 text-center text-xs text-muted-foreground">
        © 2026 Forma · A clearer way forward.
      </p>
    </footer>
  </div>
</section>`,
        },
      ],
    },
    {
      slug: "header-navigations",
      name: "Header navigations",
      description: "Give visitors a clear path through your website.",
      variants: [
        {
          name: "Classic navigation",
          layout: "full",
          html: `<header class="border-b border-border bg-background px-5 py-5 text-foreground @md:px-10">
  <nav aria-label="Main navigation" class="flex flex-wrap items-center justify-between gap-4">
    <a href="#" class="text-xl font-bold tracking-tight">
      ◈ Forma
    </a>
    <div class="hidden items-center gap-7 text-sm text-muted-foreground @lg:flex">
      <a href="#">
        Product
      </a>
      <a href="#">
        Solutions
      </a>
      <a href="#">
        Pricing
      </a>
    </div>
    <a href="#" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      Get started
    </a>
  </nav>
</header>`,
        },
        {
          name: "With announcement",
          layout: "full",
          html: `<header class="bg-background text-foreground">
  <a href="#" class="block bg-accent px-5 py-3 text-center text-xs font-medium text-accent-foreground">
    Introducing Forma 2.0 · See what’s new →
  </a>
  <div class="border-b border-border px-5 py-5 @md:px-10">
    <nav aria-label="Main navigation" class="flex flex-wrap items-center justify-between gap-4">
      <a href="#" class="text-xl font-bold tracking-tight">
        ◈ Forma
      </a>
      <div class="hidden items-center gap-7 text-sm text-muted-foreground @lg:flex">
        <a href="#">
          Product
        </a>
        <a href="#">
          Solutions
        </a>
        <a href="#">
          Pricing
        </a>
      </div>
      <a href="#" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        Get started
      </a>
    </nav>
  </div>
</header>`,
        },
        {
          name: "Collapsed menu",
          layout: "full",
          html: `<header class="border-b border-border bg-background px-5 py-5 text-foreground @md:px-10">
  <nav aria-label="Main navigation" class="flex flex-wrap items-center justify-between gap-4">
    <a href="#" class="text-xl font-bold tracking-tight">
      ◈ Forma
    </a>
    <details class="relative">
      <summary class="cursor-pointer rounded-lg border border-border px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        ☰ Menu
      </summary>
      <div class="absolute right-0 top-full z-10 mt-3 w-56 space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
        <a href="#" class="block">
          Product
        </a>
        <a href="#" class="block">
          Pricing
        </a>
        <a href="#" class="block">
          Resources
        </a>
        <a href="#" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          Get started
        </a>
      </div>
    </details>
  </nav>
</header>`,
        },
      ],
    },
    {
      slug: "banners",
      name: "Banners",
      description: "Surface timely announcements and consent choices.",
      variants: [
        {
          name: "Dismissible announcement",
          layout: "full",
          html: `<div class="bg-background text-foreground">
  <input type="checkbox" id="banners-1-dismiss" class="peer sr-only" />
  <aside class="flex items-center justify-center gap-5 bg-accent px-5 py-4 text-accent-foreground peer-checked:hidden">
    <p class="text-sm">
      A fresh start for your workflow. 
      <a href="#" class="font-semibold underline">
        Explore the new release →
      </a>
    </p>
    <label for="banners-1-dismiss" class="cursor-pointer rounded p-2 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
      <span class="sr-only">
        Dismiss announcement
      </span>
      <input type="checkbox" aria-label="Dismiss announcement" class="sr-only" tabindex="-1" />
      <span aria-hidden="true">
        ×
      </span>
    </label>
  </aside>
</div>`,
        },
        {
          name: "Cookie consent",
          layout: "full",
          html: `<div class="bg-subtle p-5 text-foreground @md:p-10">
  <fieldset class="group">
    <legend class="sr-only">
      Cookie preferences
    </legend>
    <div class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5 ml-auto max-w-md group-has-[:checked]:hidden">
      <h2 class="text-lg font-semibold">
        Your privacy matters
      </h2>
      <p class="my-4 text-sm leading-6 text-muted-foreground">
        We use essential cookies to keep things running. Optional analytics help us improve your experience.
      </p>
      <a href="#" class="text-sm underline">
        Read our cookie policy
      </a>
      <div class="mt-6 flex flex-wrap gap-3">
        <label class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer">
          <input type="radio" name="banners-2-consent" value="all" class="sr-only" />
          Accept all
        </label>
        <label class="inline-flex items-center justify-center rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer">
          <input type="radio" name="banners-2-consent" value="essential" class="sr-only" />
          Essential only
        </label>
      </div>
    </div>
  </fieldset>
</div>`,
        },
        {
          name: "Promo strip",
          layout: "full",
          html: `<aside class="flex flex-col items-start justify-between gap-5 border-y border-border bg-gradient-to-r from-accent/15 to-success/10 px-6 py-7 text-foreground @lg:flex-row @lg:items-center">
  <div>
    <p class="text-xs font-semibold uppercase tracking-widest text-accent">
      A little head start
    </p>
    <h2 class="mt-2 text-xl font-semibold">
      Your next big idea deserves a home.
    </h2>
    <p class="mt-1 text-sm leading-6 text-muted-foreground">
      Try every feature, free for 14 days.
    </p>
  </div>
  <a href="#" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
    Start exploring
  </a>
</aside>`,
        },
      ],
    },
  ],
};
