import type { CatalogGroup } from "./types";

export const PAGE_EXAMPLES: CatalogGroup = {
  key: "pages",
  title: "Page examples",
  description: "Complete sign-in, sign-up, 404 and email pages you can drop straight in.",
  entries: [
    {
      slug: "log-in-pages",
      name: "Log in pages",
      description: "Welcome returning users with a focused sign-in experience.",
      variants: [
        {
          name: "Centered sign in",
          layout: "full",
          html: `<main class="grid min-h-[560px] bg-background text-foreground ">
  <div class="flex items-center justify-center px-5 py-12 @md:px-10">
    <div class="w-full max-w-sm">
      <a href="#" class="text-xl font-bold tracking-tight">
        ◈ Forma
      </a>
      <div class="mt-8">
        <div class="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
          <h1 class="text-3xl font-semibold tracking-tight">
            Welcome back
          </h1>
          <p class="mt-3 text-sm leading-6 text-muted-foreground">
            Sign in to pick up where you left off.
          </p>
          <form action="#" class="mt-7 space-y-5">
            <div>
              <label for="log-in-pages-1-email" class="mb-2 block text-sm font-medium">
                Email
              </label>
              <input id="log-in-pages-1-email" name="log-in-pages-1-email" type="email" autocomplete="email" required class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
            </div>
            <div>
              <label for="log-in-pages-1-password" class="mb-2 block text-sm font-medium">
                Password
              </label>
              <input id="log-in-pages-1-password" name="log-in-pages-1-password" type="password" autocomplete="current-password" required class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
            </div>
            <div class="flex items-center justify-between gap-3 text-sm">
              <label class="flex items-center gap-2">
                <input type="checkbox" name="remember" class="size-4 accent-primary" />
                Remember me
              </label>
              <a href="#" class="text-accent">
                Forgot password?
              </a>
            </div>
            <button type="submit" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background w-full">
              Sign in
            </button>
          </form>
          <p class="mt-6 text-center text-sm leading-6 text-muted-foreground">
            New here? 
            <a href="#" class="font-medium text-accent">
              Create an account
            </a>
          </p>
        </div>
      </div>
    </div>
  </div>
</main>`,
        },
        {
          name: "Split workspace",
          layout: "full",
          html: `<main class="grid min-h-[560px] bg-background text-foreground @3xl:grid-cols-2">
  <div class="flex items-center justify-center px-5 py-12 @md:px-10">
    <div class="w-full max-w-sm">
      <a href="#" class="text-xl font-bold tracking-tight">
        ◈ Forma
      </a>
      <div class="mt-8">
        <h1 class="text-3xl font-semibold tracking-tight">
          Good to see you again
        </h1>
        <p class="mt-3 text-sm leading-6 text-muted-foreground">
          Your workspace is ready when you are.
        </p>
        <form action="#" class="mt-7 space-y-5">
          <div>
            <label for="log-in-pages-2-email" class="mb-2 block text-sm font-medium">
              Email
            </label>
            <input id="log-in-pages-2-email" name="log-in-pages-2-email" type="email" autocomplete="email" required class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
          </div>
          <div>
            <label for="log-in-pages-2-password" class="mb-2 block text-sm font-medium">
              Password
            </label>
            <input id="log-in-pages-2-password" name="log-in-pages-2-password" type="password" autocomplete="current-password" required class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
          </div>
          <div class="flex items-center justify-between gap-3 text-sm">
            <label class="flex items-center gap-2">
              <input type="checkbox" name="remember" class="size-4 accent-primary" />
              Remember me
            </label>
            <a href="#" class="text-accent">
              Forgot password?
            </a>
          </div>
          <button type="submit" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background w-full">
            Sign in
          </button>
        </form>
        <p class="mt-6 text-center text-sm leading-6 text-muted-foreground">
          New here? 
          <a href="#" class="font-medium text-accent">
            Create an account
          </a>
        </p>
      </div>
    </div>
  </div>
  <aside class="flex flex-col justify-center bg-gradient-to-br from-accent/15 to-success/10 p-8 @md:p-12">
    <h2 class="text-3xl font-semibold tracking-tight @lg:text-5xl">
      A clearer view of what’s next.
    </h2>
    <p class="mt-4 text-base leading-7 text-muted-foreground">
      A calmer way to plan, collaborate, and bring your best work to life.
    </p>
    <div class="mt-8">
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
  </aside>
</main>`,
        },
        {
          name: "Social sign in",
          layout: "full",
          html: `<main class="grid min-h-[560px] bg-background text-foreground ">
  <div class="flex items-center justify-center px-5 py-12 @md:px-10">
    <div class="w-full max-w-sm">
      <a href="#" class="text-xl font-bold tracking-tight">
        ◈ Forma
      </a>
      <div class="mt-8">
        <h1 class="text-3xl font-semibold tracking-tight">
          Sign in to Forma
        </h1>
        <p class="mt-3 text-sm leading-6 text-muted-foreground">
          One workspace for everything you’re building.
        </p>
        <div class="mt-6 grid gap-3">
          <a href="#" class="inline-flex items-center justify-center rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Continue with Google
          </a>
          <a href="#" class="inline-flex items-center justify-center rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Continue with Apple
          </a>
        </div>
        <p class="mt-6 text-center text-xs text-muted-foreground">
          Or continue with email
        </p>
        <form action="#" class="mt-7 space-y-5">
          <div>
            <label for="log-in-pages-3-email" class="mb-2 block text-sm font-medium">
              Email
            </label>
            <input id="log-in-pages-3-email" name="log-in-pages-3-email" type="email" autocomplete="email" required class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
          </div>
          <div>
            <label for="log-in-pages-3-password" class="mb-2 block text-sm font-medium">
              Password
            </label>
            <input id="log-in-pages-3-password" name="log-in-pages-3-password" type="password" autocomplete="current-password" required class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
          </div>
          <div class="flex items-center justify-between gap-3 text-sm">
            <label class="flex items-center gap-2">
              <input type="checkbox" name="remember" class="size-4 accent-primary" />
              Remember me
            </label>
            <a href="#" class="text-accent">
              Forgot password?
            </a>
          </div>
          <button type="submit" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background w-full">
            Sign in
          </button>
        </form>
        <p class="mt-6 text-center text-sm leading-6 text-muted-foreground">
          New here? 
          <a href="#" class="font-medium text-accent">
            Create an account
          </a>
        </p>
      </div>
    </div>
  </div>
</main>`,
        },
      ],
    },
    {
      slug: "sign-up-pages",
      name: "Sign up pages",
      description: "Guide new customers through creating an account.",
      variants: [
        {
          name: "Password checklist",
          layout: "full",
          html: `<main class="grid min-h-[560px] bg-background text-foreground ">
  <div class="flex items-center justify-center px-5 py-12 @md:px-10">
    <div class="w-full max-w-sm">
      <a href="#" class="text-xl font-bold tracking-tight">
        ◈ Forma
      </a>
      <div class="mt-8">
        <h1 class="text-3xl font-semibold tracking-tight">
          Make space for good work
        </h1>
        <p class="mt-3 text-sm leading-6 text-muted-foreground">
          Start your free 14-day trial. No credit card needed.
        </p>
        <form action="#" class="mt-7 space-y-5">
          <div>
            <label for="sign-up-pages-1-name" class="mb-2 block text-sm font-medium">
              Full name
            </label>
            <input id="sign-up-pages-1-name" name="sign-up-pages-1-name" type="text" autocomplete="name" required class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
          </div>
          <div>
            <label for="sign-up-pages-1-email" class="mb-2 block text-sm font-medium">
              Work email
            </label>
            <input id="sign-up-pages-1-email" name="sign-up-pages-1-email" type="email" autocomplete="email" required class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
          </div>
          <div>
            <label for="sign-up-pages-1-password" class="mb-2 block text-sm font-medium">
              Password
            </label>
            <input id="sign-up-pages-1-password" name="password" type="password" autocomplete="new-password" minlength="12" required aria-describedby="sign-up-pages-1-requirements" class="w-full rounded-lg border border-input bg-background px-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
            <ul id="sign-up-pages-1-requirements" class="mt-3 space-y-1 text-xs text-muted-foreground">
              <li>
                Use at least 12 characters.
              </li>
              <li>
                Try a memorable phrase with spaces.
              </li>
              <li>
                Avoid names or common passwords.
              </li>
            </ul>
          </div>
          <button type="submit" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background w-full">
            Create account
          </button>
          <p class="text-xs leading-5 text-muted-foreground">
            By continuing, you agree to our 
            <a href="#" class="underline">
              Terms
            </a>
             and 
            <a href="#" class="underline">
              Privacy Policy
            </a>
            .
          </p>
        </form>
      </div>
    </div>
  </div>
</main>`,
        },
        {
          name: "Split testimonial",
          layout: "full",
          html: `<main class="grid min-h-[560px] bg-background text-foreground @3xl:grid-cols-2">
  <div class="flex items-center justify-center px-5 py-12 @md:px-10">
    <div class="w-full max-w-sm">
      <a href="#" class="text-xl font-bold tracking-tight">
        ◈ Forma
      </a>
      <div class="mt-8">
        <h1 class="text-3xl font-semibold tracking-tight">
          Your next chapter starts here
        </h1>
        <p class="mt-3 text-sm leading-6 text-muted-foreground">
          Create your account in just a minute.
        </p>
        <form action="#" class="mt-7 space-y-5">
          <div>
            <label for="sign-up-pages-2-name" class="mb-2 block text-sm font-medium">
              Full name
            </label>
            <input id="sign-up-pages-2-name" name="sign-up-pages-2-name" type="text" autocomplete="name" required class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
          </div>
          <div>
            <label for="sign-up-pages-2-email" class="mb-2 block text-sm font-medium">
              Work email
            </label>
            <input id="sign-up-pages-2-email" name="sign-up-pages-2-email" type="email" autocomplete="email" required class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
          </div>
          <div>
            <label for="sign-up-pages-2-password" class="mb-2 block text-sm font-medium">
              Password
            </label>
            <input id="sign-up-pages-2-password" name="password" type="password" autocomplete="new-password" minlength="12" required aria-describedby="sign-up-pages-2-requirements" class="w-full rounded-lg border border-input bg-background px-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
            <ul id="sign-up-pages-2-requirements" class="mt-3 space-y-1 text-xs text-muted-foreground">
              <li>
                Use at least 12 characters.
              </li>
              <li>
                Try a memorable phrase with spaces.
              </li>
              <li>
                Avoid names or common passwords.
              </li>
            </ul>
          </div>
          <button type="submit" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background w-full">
            Create account
          </button>
          <p class="text-xs leading-5 text-muted-foreground">
            By continuing, you agree to our 
            <a href="#" class="underline">
              Terms
            </a>
             and 
            <a href="#" class="underline">
              Privacy Policy
            </a>
            .
          </p>
        </form>
      </div>
    </div>
  </div>
  <aside class="flex flex-col justify-center bg-gradient-to-br from-accent/15 to-success/10 p-8 @md:p-12">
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
    <p class="mt-4 text-xs text-muted-foreground">
      Fictional customer story for illustration.
    </p>
  </aside>
</main>`,
        },
        {
          name: "Two-step onboarding",
          layout: "full",
          html: `<main class="grid min-h-[560px] bg-background text-foreground ">
  <div class="flex items-center justify-center px-5 py-12 @md:px-10">
    <div class="w-full max-w-sm">
      <a href="#" class="text-xl font-bold tracking-tight">
        ◈ Forma
      </a>
      <div class="mt-8">
        <h1 class="text-3xl font-semibold tracking-tight">
          Let’s get you set up
        </h1>
        <p class="mt-3 text-sm leading-6 text-muted-foreground">
          Two small steps to your new workspace.
        </p>
        <form action="#" class="mt-7">
          <input type="checkbox" id="sign-up-pages-3-step" class="peer sr-only" />
          <div class="space-y-5 peer-checked:hidden">
            <p class="text-xs font-semibold text-accent">
              STEP 1 OF 2 · ABOUT YOU
            </p>
            <div>
              <label for="sign-up-pages-3-name" class="mb-2 block text-sm font-medium">
                Full name
              </label>
              <input id="sign-up-pages-3-name" name="sign-up-pages-3-name" type="text" autocomplete="name" required class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
            </div>
            <div>
              <label for="sign-up-pages-3-email" class="mb-2 block text-sm font-medium">
                Work email
              </label>
              <input id="sign-up-pages-3-email" name="sign-up-pages-3-email" type="email" autocomplete="email" required class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
            </div>
            <label for="sign-up-pages-3-step" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background w-full cursor-pointer">
              Continue →
            </label>
          </div>
          <div class="hidden space-y-5 peer-checked:block">
            <p class="text-xs font-semibold text-accent">
              STEP 2 OF 2 · YOUR WORKSPACE
            </p>
            <div>
              <label for="sign-up-pages-3-workspace" class="mb-2 block text-sm font-medium">
                Workspace name
              </label>
              <input id="sign-up-pages-3-workspace" name="sign-up-pages-3-workspace" type="text" autocomplete="organization" required class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
            </div>
            <div>
              <label for="sign-up-pages-3-password" class="mb-2 block text-sm font-medium">
                Create password
              </label>
              <input id="sign-up-pages-3-password" name="sign-up-pages-3-password" type="password" autocomplete="new-password" required class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
            </div>
            <p class="text-xs text-muted-foreground">
              Use a unique passphrase of at least 12 characters.
            </p>
            <button type="submit" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background w-full">
              Create workspace
            </button>
            <label for="sign-up-pages-3-step" class="block cursor-pointer text-center text-sm text-accent">
              ← Back
            </label>
          </div>
        </form>
      </div>
    </div>
  </div>
</main>`,
        },
      ],
    },
    {
      slug: "forgot-password-pages",
      name: "Forgot password pages",
      description: "Help people securely recover access to their account.",
      variants: [
        {
          name: "Request reset",
          layout: "full",
          html: `<main class="grid min-h-[560px] bg-background text-foreground ">
  <div class="flex items-center justify-center px-5 py-12 @md:px-10">
    <div class="w-full max-w-sm">
      <a href="#" class="text-xl font-bold tracking-tight">
        ◈ Forma
      </a>
      <div class="mt-8">
        <h1 class="text-3xl font-semibold tracking-tight">
          Forgot your password?
        </h1>
        <p class="mt-3 text-sm leading-6 text-muted-foreground">
          It happens. Enter your email and we’ll send a reset link.
        </p>
        <form action="#" class="mt-7 space-y-5">
          <div>
            <label for="forgot-password-pages-1-email" class="mb-2 block text-sm font-medium">
              Email
            </label>
            <input id="forgot-password-pages-1-email" name="forgot-password-pages-1-email" type="email" autocomplete="email" required class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
          </div>
          <button type="submit" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background w-full">
            Send reset link
          </button>
        </form>
        <a href="#" class="mt-6 block text-center text-sm text-accent">
          ← Back to sign in
        </a>
      </div>
    </div>
  </div>
</main>`,
        },
        {
          name: "Check your email",
          layout: "full",
          html: `<main class="grid min-h-[560px] bg-background text-foreground ">
  <div class="flex items-center justify-center px-5 py-12 @md:px-10">
    <div class="w-full max-w-sm">
      <a href="#" class="text-xl font-bold tracking-tight">
        ◈ Forma
      </a>
      <div class="mt-8">
        <div class="mb-6 flex size-14 items-center justify-center rounded-xl bg-accent/15 text-2xl text-accent" aria-hidden="true">
          ✉
        </div>
        <h1 class="text-3xl font-semibold tracking-tight">
          Check your inbox
        </h1>
        <p class="mt-3 text-sm leading-6 text-muted-foreground">
          If an account matches your email, a reset link will arrive shortly. It expires in 30 minutes.
        </p>
        <div class="mt-7">
          <a href="#" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Return to sign in
          </a>
        </div>
        <details class="mt-6 text-sm">
          <summary class="cursor-pointer font-medium">
            Didn’t get an email?
          </summary>
          <p class="mt-3 text-sm leading-6 text-muted-foreground">
            Check your spam folder, or return to the reset form to try another address.
          </p>
          <a href="#" class="mt-3 inline-block text-accent">
            Try again →
          </a>
        </details>
      </div>
    </div>
  </div>
</main>`,
        },
        {
          name: "Set new password",
          layout: "full",
          html: `<main class="grid min-h-[560px] bg-background text-foreground ">
  <div class="flex items-center justify-center px-5 py-12 @md:px-10">
    <div class="w-full max-w-sm">
      <a href="#" class="text-xl font-bold tracking-tight">
        ◈ Forma
      </a>
      <div class="mt-8">
        <h1 class="text-3xl font-semibold tracking-tight">
          Choose a fresh password
        </h1>
        <p class="mt-3 text-sm leading-6 text-muted-foreground">
          Use a unique passphrase you haven’t used before.
        </p>
        <form action="#" class="mt-7 space-y-5">
          <div>
            <label for="forgot-password-pages-3-password" class="mb-2 block text-sm font-medium">
              New password
            </label>
            <input id="forgot-password-pages-3-password" name="forgot-password-pages-3-password" type="password" autocomplete="new-password" required class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
          </div>
          <div>
            <label for="forgot-password-pages-3-confirm" class="mb-2 block text-sm font-medium">
              Confirm password
            </label>
            <input id="forgot-password-pages-3-confirm" name="forgot-password-pages-3-confirm" type="password" autocomplete="new-password" required class="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
          </div>
          <p class="text-xs text-muted-foreground">
            Use at least 12 characters. A password manager can help.
          </p>
          <button type="submit" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background w-full">
            Reset password
          </button>
        </form>
      </div>
    </div>
  </div>
</main>`,
        },
      ],
    },
    {
      slug: "not-found-pages",
      name: "Not found pages",
      description: "Help visitors find their way back when a page is missing.",
      variants: [
        {
          name: "Centered with search",
          layout: "full",
          html: `<main class="grid min-h-[560px] bg-background text-foreground ">
  <div class="flex items-center justify-center px-5 py-12 @md:px-10">
    <div class="w-full max-w-sm">
      <a href="#" class="text-xl font-bold tracking-tight">
        ◈ Forma
      </a>
      <div class="mt-8">
        <p class="mb-4 text-6xl font-semibold text-accent">
          404
        </p>
        <h1 class="text-3xl font-semibold tracking-tight">
          A little off the map
        </h1>
        <p class="mt-3 text-sm leading-6 text-muted-foreground">
          We couldn’t find that page. Let’s help you find something useful.
        </p>
        <form action="#" class="mt-7 flex gap-2">
          <label for="not-found-pages-1-search" class="sr-only">
            Search the site
          </label>
          <input id="not-found-pages-1-search" name="q" type="search" placeholder="Search for a page" class="min-w-0 flex-1 rounded-lg border border-input bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
          <button type="submit" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Search
          </button>
        </form>
        <a href="#" class="mt-6 block text-sm text-accent">
          ← Back to home
        </a>
      </div>
    </div>
  </div>
</main>`,
        },
        {
          name: "Token illustration",
          layout: "full",
          html: `<main class="grid min-h-[560px] bg-background text-foreground ">
  <div class="flex items-center justify-center px-5 py-12 @md:px-10">
    <div class="w-full max-w-sm">
      <a href="#" class="text-xl font-bold tracking-tight">
        ◈ Forma
      </a>
      <div class="mt-8">
        <div aria-hidden="true" class="relative mb-8 flex h-40 items-center justify-center overflow-hidden rounded-2xl bg-accent/5">
          <div class="absolute left-8 top-5 size-20 rounded-full bg-accent/20">
          </div>
          <div class="absolute bottom-4 right-8 size-24 rotate-12 rounded-2xl border border-accent/30 bg-success/15">
          </div>
          <span class="relative text-7xl font-bold tracking-tighter text-accent">
            404
          </span>
        </div>
        <h1 class="text-3xl font-semibold tracking-tight">
          This page took a detour
        </h1>
        <p class="mt-3 text-sm leading-6 text-muted-foreground">
          The link may have moved, or the address might have a typo.
        </p>
        <div class="mt-7">
          <a href="#" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Take me home
          </a>
        </div>
      </div>
    </div>
  </div>
</main>`,
        },
        {
          name: "Split with useful links",
          layout: "full",
          html: `<main class="grid min-h-[560px] bg-background text-foreground @3xl:grid-cols-2">
  <div class="flex items-center justify-center px-5 py-12 @md:px-10">
    <div class="w-full max-w-sm">
      <a href="#" class="text-xl font-bold tracking-tight">
        ◈ Forma
      </a>
      <div class="mt-8">
        <p class="mb-4 text-sm font-semibold text-accent">
          404 · PAGE NOT FOUND
        </p>
        <h1 class="text-3xl font-semibold tracking-tight">
          Not here. But not far.
        </h1>
        <p class="mt-3 text-sm leading-6 text-muted-foreground">
          There’s plenty more to explore. Let’s get you pointed in the right direction.
        </p>
        <div class="mt-7">
          <a href="#" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Back to home
          </a>
        </div>
      </div>
    </div>
  </div>
  <aside class="flex flex-col justify-center bg-gradient-to-br from-accent/15 to-success/10 p-8 @md:p-12">
    <h2 class="text-2xl font-semibold">
      Try one of these instead
    </h2>
    <div class="mt-7 space-y-4">
      <a href="#" class="block rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
        <h3 class="font-semibold">
          Product overview ↗
        </h3>
        <p class="mt-2 text-sm leading-6 text-muted-foreground">
          See what Forma can do for your team.
        </p>
      </a>
      <a href="#" class="block rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
        <h3 class="font-semibold">
          Help center ↗
        </h3>
        <p class="mt-2 text-sm leading-6 text-muted-foreground">
          Find practical answers and helpful guides.
        </p>
      </a>
      <a href="#" class="block rounded-2xl border border-border bg-card p-6 shadow-sm shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
        <h3 class="font-semibold">
          Contact support ↗
        </h3>
        <p class="mt-2 text-sm leading-6 text-muted-foreground">
          Talk with a real person about what you need.
        </p>
      </a>
    </div>
  </aside>
</main>`,
        },
      ],
    },
    {
      slug: "email-templates",
      name: "Email templates",
      description: "Preview clear transactional messages in an email-style canvas.",
      variants: [
        {
          name: "Welcome email",
          layout: "full",
          html: `<main class="min-h-[560px] bg-subtle px-4 py-10 text-foreground @md:px-8">
  <article class="mx-auto max-w-xl overflow-hidden rounded-xl border border-border bg-card shadow-sm">
    <header class="border-b border-border px-6 py-6 @md:px-10">
      <a href="#" class="text-xl font-bold tracking-tight">
        ◈ Forma
      </a>
    </header>
    <div class="px-6 py-8 @md:px-10">
      <p class="mb-4 text-xs font-medium uppercase tracking-widest text-accent">
        WELCOME ABOARD
      </p>
      <h1 class="text-3xl font-semibold tracking-tight">
        A fresh start, together.
      </h1>
      <p class="mt-3 text-sm leading-6 text-muted-foreground">
        Hi Alex, welcome to Forma. Your workspace is ready for its first big idea.
      </p>
      <div class="my-7 rounded-xl bg-accent/10 p-5">
        <h2 class="font-semibold">
          Three small steps to get going
        </h2>
        <ol class="mt-3 list-inside list-decimal space-y-2 text-sm leading-6">
          <li>
            Create your first project.
          </li>
          <li>
            Invite the people you work with.
          </li>
          <li>
            Celebrate your first milestone.
          </li>
        </ol>
      </div>
      <a href="#" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        Open your workspace
      </a>
      <p class="mt-7 text-sm leading-6 text-muted-foreground">
        We’re glad you’re here.
        <br />
        The Forma team
      </p>
    </div>
    <footer class="border-t border-border bg-surface px-6 py-6 text-xs leading-6 text-muted-foreground @md:px-10">
      Forma · 123 Example Street · Sample City
      <br />
      You’re receiving this message about your Forma account.
      <br />
      <a href="#" class="underline">
        Help center
      </a>
       · 
      <a href="#" class="underline">
        Privacy policy
      </a>
    </footer>
  </article>
</main>`,
        },
        {
          name: "Payment receipt",
          layout: "full",
          html: `<main class="min-h-[560px] bg-subtle px-4 py-10 text-foreground @md:px-8">
  <article class="mx-auto max-w-xl overflow-hidden rounded-xl border border-border bg-card shadow-sm">
    <header class="border-b border-border px-6 py-6 @md:px-10">
      <a href="#" class="text-xl font-bold tracking-tight">
        ◈ Forma
      </a>
    </header>
    <div class="px-6 py-8 @md:px-10">
      <p class="mb-4 text-xs font-medium uppercase tracking-widest text-accent">
        PAYMENT RECEIPT
      </p>
      <h1 class="text-3xl font-semibold tracking-tight">
        Thanks for your payment
      </h1>
      <p class="mt-3 text-sm leading-6 text-muted-foreground">
        Your Team plan is ready for another month of good work.
      </p>
      <dl class="my-6 grid grid-cols-2 gap-3 text-sm">
        <dt class="text-muted-foreground">
          Invoice number
        </dt>
        <dd class="text-right">
          INV-2026-0042
        </dd>
        <dt class="text-muted-foreground">
          Paid on
        </dt>
        <dd class="text-right">
          June 1, 2026
        </dd>
        <dt class="text-muted-foreground">
          Payment method
        </dt>
        <dd class="text-right">
          Visa ending 4242
        </dd>
      </dl>
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <caption class="sr-only">
            Receipt line items in USD
          </caption>
          <thead>
            <tr class="border-y border-border">
              <th scope="col" class="py-3">
                Description
              </th>
              <th scope="col" class="py-3 text-right">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="py-4">
                Team plan · 5 seats × $24
                <br />
                <span class="text-xs text-muted-foreground">
                  June 1–30, 2026
                </span>
              </td>
              <td class="text-right">
                $120.00
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr class="border-t border-border font-semibold">
              <th scope="row" class="py-4">
                Total paid (USD)
              </th>
              <td class="text-right">
                $120.00
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      <p class="mt-4 text-sm leading-6 text-muted-foreground">
        Questions about this charge? 
        <a href="mailto:billing@example.com" class="underline">
          Contact billing
        </a>
        .
      </p>
    </div>
    <footer class="border-t border-border bg-surface px-6 py-6 text-xs leading-6 text-muted-foreground @md:px-10">
      Forma · 123 Example Street · Sample City
      <br />
      You’re receiving this message about your Forma account.
      <br />
      <a href="#" class="underline">
        Help center
      </a>
       · 
      <a href="#" class="underline">
        Privacy policy
      </a>
    </footer>
  </article>
</main>`,
        },
        {
          name: "Password reset email",
          layout: "full",
          html: `<main class="min-h-[560px] bg-subtle px-4 py-10 text-foreground @md:px-8">
  <article class="mx-auto max-w-xl overflow-hidden rounded-xl border border-border bg-card shadow-sm">
    <header class="border-b border-border px-6 py-6 @md:px-10">
      <a href="#" class="text-xl font-bold tracking-tight">
        ◈ Forma
      </a>
    </header>
    <div class="px-6 py-8 @md:px-10">
      <p class="mb-4 text-xs font-medium uppercase tracking-widest text-accent">
        ACCOUNT SECURITY
      </p>
      <h1 class="text-3xl font-semibold tracking-tight">
        Let’s get you back in
      </h1>
      <p class="mt-3 text-sm leading-6 text-muted-foreground">
        We received a request to reset the password for your Forma account.
      </p>
      <div class="my-7">
        <a href="#" class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          Reset your password
        </a>
      </div>
      <p class="text-sm leading-6 text-muted-foreground">
        This link expires in 30 minutes and can only be used once. If you didn’t request a reset, you can safely ignore this email. Your password will stay the same.
      </p>
      <div class="mt-7 rounded-lg border border-border bg-subtle p-4">
        <h2 class="text-sm font-semibold">
          A quick security reminder
        </h2>
        <p class="mt-2 text-xs leading-6 text-muted-foreground">
          We’ll never ask you to share your password or verification codes by email.
        </p>
      </div>
    </div>
    <footer class="border-t border-border bg-surface px-6 py-6 text-xs leading-6 text-muted-foreground @md:px-10">
      Forma · 123 Example Street · Sample City
      <br />
      You’re receiving this message about your Forma account.
      <br />
      <a href="#" class="underline">
        Help center
      </a>
       · 
      <a href="#" class="underline">
        Privacy policy
      </a>
    </footer>
  </article>
</main>`,
        },
      ],
    },
  ],
};
