import type { CatalogVariant } from "../types";

/* Three extra variants per component (chunk 9). */
export const MORE_9: Record<string, CatalogVariant[]> = {
  "log-in-pages": [
    {
      name: "Workspace gateway",
      layout: "full",
      html: `<main class="@container min-h-[600px] bg-background px-5 py-12 text-foreground @lg:px-10">
<div class="mx-auto grid w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-card @3xl:grid-cols-2"><aside class="flex flex-col justify-between gap-12 bg-accent/10 p-8"><p class="text-xs font-semibold uppercase tracking-widest text-accent">Northstar for teams</p>
<h1 class="mt-3 text-3xl font-semibold tracking-tight">One door.<br />Your whole team.</h1>
<p class="mt-3 text-sm leading-6 text-muted-foreground">Projects, decisions, and people. All in the right place.</p><p class="text-xs text-muted-foreground">Enterprise-grade access · SAML 2.0</p></aside><section class="p-8"><p class="text-xs font-semibold uppercase tracking-widest text-accent">Your organization</p>
<h1 class="mt-3 text-3xl font-semibold tracking-tight">Find your workspace</h1>
<p class="mt-3 text-sm leading-6 text-muted-foreground">Use your team’s address to continue with single sign-on.</p><div class="mt-7 space-y-5">
<label class="block text-sm font-medium">Workspace URL<span class="mt-2 flex items-center rounded-lg border border-input bg-background pr-3"><input type="text" placeholder="acme" aria-label="Workspace subdomain" class="min-w-0 flex-1 rounded-lg bg-background p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /><span class="text-sm text-muted-foreground">.northstar.app</span></span></label>
<button type="button" class="w-full rounded-lg border border-border bg-primary text-primary-foreground px-4 py-3 text-sm font-semibold transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Continue with SSO</button>
<p class="text-xs leading-5 text-muted-foreground">Your organization manages your sign-in securely.</p>
<a href="#" class="font-medium text-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Use a personal account instead</a>
</div></section></div>
</main>`,
    },
    {
      name: "Passkey welcome",
      layout: "full",
      html: `<main class="@container min-h-[600px] bg-background px-5 py-12 text-foreground @lg:px-10">
<div class="mx-auto w-full max-w-md"><p class="mb-8 text-center text-lg font-semibold">◈ Northstar</p><div class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-7 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><p class="text-xs font-semibold uppercase tracking-widest text-accent">Secure by design</p>
<h1 class="mt-3 text-3xl font-semibold tracking-tight">A familiar face.<br />A faster way in.</h1>
<p class="mt-3 text-sm leading-6 text-muted-foreground">Use your fingerprint, face, or screen lock. No password to remember.</p><div class="mt-7 space-y-5">
<div class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-7 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><div class="flex items-center gap-3"><span class="grid size-11 place-items-center rounded-full bg-accent/10 font-semibold text-accent">AL</span><div><p class="text-sm font-semibold">Alex Lee</p><p class="text-xs text-muted-foreground">alex@linear.studio</p></div></div></div>
<button type="button" class="w-full rounded-lg border border-border bg-primary text-primary-foreground px-4 py-3 text-sm font-semibold transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Sign in with a passkey</button>
<button type="button" class="w-full rounded-lg border border-border bg-background text-foreground px-4 py-3 text-sm font-semibold transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Use another account</button>
<p class="text-center text-xs text-muted-foreground">Your biometric data never leaves your device.</p>
</div></div></div>
</main>`,
    },
    {
      name: "Email link access",
      layout: "full",
      html: `<main class="@container min-h-[600px] bg-background px-5 py-12 text-foreground @lg:px-10">
<div class="mx-auto w-full max-w-3xl"><header class="mb-10 flex items-center justify-between border-b border-border pb-5"><span class="font-semibold">◈ Northstar</span><span class="text-xs text-muted-foreground">A little more clarity.</span></header><div class="grid gap-8 @2xl:grid-cols-2"><div><p class="text-xs font-semibold uppercase tracking-widest text-accent">Less friction</p>
<h1 class="mt-3 text-3xl font-semibold tracking-tight">Skip the password.</h1>
<p class="mt-3 text-sm leading-6 text-muted-foreground">We’ll email you a secure, one-time sign-in link.</p><p class="mt-6 text-sm text-muted-foreground">New to Northstar? <a href="#" class="font-medium text-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Explore the workspace</a></p></div><div class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-7 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><div class="mt-7 space-y-5">
<label class="block text-sm font-medium">Work email<input type="email" autocomplete="email" placeholder="you@company.com" class="mt-2 w-full rounded-lg border border-input bg-background px-3 py-3 font-normal text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /></label>
<button type="button" class="w-full rounded-lg border border-border bg-primary text-primary-foreground px-4 py-3 text-sm font-semibold transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Email me a sign-in link</button>
<p class="text-xs leading-5 text-muted-foreground">The link expires in 15 minutes and can only be used once.</p>
</div></div></div></div>
</main>`,
    },
  ],
  "sign-up-pages": [
    {
      name: "Invitation acceptance",
      layout: "full",
      html: `<main class="@container min-h-[600px] bg-background px-5 py-12 text-foreground @lg:px-10">
<div class="mx-auto w-full max-w-md"><p class="mb-8 text-center text-lg font-semibold">◈ Northstar</p><div class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-7 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><div class="mb-6 rounded-xl border border-accent/20 bg-accent/10 p-4 text-sm"><strong>Maya Chen</strong> invited you to join <strong>Fieldwork Studio</strong>.</div><p class="text-xs font-semibold uppercase tracking-widest text-accent">You’re invited</p>
<h1 class="mt-3 text-3xl font-semibold tracking-tight">Great work starts here.</h1>
<p class="mt-3 text-sm leading-6 text-muted-foreground">Create your profile to join 12 teammates.</p><div class="mt-7 space-y-5">
<label class="block text-sm font-medium">Full name<input type="text" placeholder="Alex Morgan" class="mt-2 w-full rounded-lg border border-input bg-background px-3 py-3 font-normal text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /></label>
<label class="block text-sm font-medium">Work email<input type="email" autocomplete="email" value="alex@fieldwork.studio" placeholder="" class="mt-2 w-full rounded-lg border border-input bg-background px-3 py-3 font-normal text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /></label>
<button type="button" class="w-full rounded-lg border border-border bg-primary text-primary-foreground px-4 py-3 text-sm font-semibold transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Accept invitation</button>
<p class="text-xs leading-5 text-muted-foreground">By joining, you agree to our <a href="#" class="font-medium text-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Terms</a> and <a href="#" class="font-medium text-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Privacy Policy</a>.</p>
</div></div></div>
</main>`,
    },
    {
      name: "Founders trial",
      layout: "full",
      html: `<main class="@container min-h-[600px] bg-background px-5 py-12 text-foreground @lg:px-10">
<div class="mx-auto grid w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-card @3xl:grid-cols-2"><aside class="flex flex-col justify-between gap-12 bg-accent/10 p-8"><div><p class="text-sm font-semibold">◈ Northstar Plus</p><p class="mt-8 text-4xl font-semibold">Small team.<br />Big possibilities.</p><ul class="mt-8 space-y-4 text-sm"><li>✓ Unlimited projects and documents</li><li>✓ Shared team calendar</li><li>✓ Priority support from real people</li></ul></div><div class="rounded-xl border border-border bg-background/70 p-5"><p class="text-xs text-muted-foreground">AFTER YOUR TRIAL</p><p class="mt-2 text-2xl font-semibold">$12 <span class="text-sm font-normal text-muted-foreground">/ member / month</span></p></div></aside><section class="p-8"><p class="text-xs font-semibold uppercase tracking-widest text-accent">Start your 14-day trial</p>
<h1 class="mt-3 text-3xl font-semibold tracking-tight">Build your next big thing.</h1>
<p class="mt-3 text-sm leading-6 text-muted-foreground">Everything your team needs. Room to grow.</p><div class="mt-7 space-y-5">
<label class="block text-sm font-medium">Your name<input type="text" placeholder="Sam Rivera" class="mt-2 w-full rounded-lg border border-input bg-background px-3 py-3 font-normal text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /></label>
<label class="block text-sm font-medium">Work email<input type="email" autocomplete="email" placeholder="sam@studio.co" class="mt-2 w-full rounded-lg border border-input bg-background px-3 py-3 font-normal text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /></label>
<button type="button" class="w-full rounded-lg border border-border bg-primary text-primary-foreground px-4 py-3 text-sm font-semibold transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Start my free trial</button>
<p class="text-center text-xs text-muted-foreground">No credit card. Cancel anytime.</p>
</div></section></div>
</main>`,
    },
    {
      name: "Community membership",
      layout: "full",
      html: `<main class="@container min-h-[600px] bg-background px-5 py-12 text-foreground @lg:px-10">
<div class="mx-auto w-full max-w-3xl"><header class="mb-10 flex items-center justify-between border-b border-border pb-5"><span class="font-semibold">◈ Northstar</span><span class="text-xs text-muted-foreground">A little more clarity.</span></header><div class="mx-auto max-w-lg text-center"><p class="text-xs font-semibold uppercase tracking-widest text-accent">The Northstar community</p>
<h1 class="mt-3 text-3xl font-semibold tracking-tight">Find your people.</h1>
<p class="mt-3 text-sm leading-6 text-muted-foreground">Join designers, builders, and thoughtful teams sharing what works.</p></div><div class="mx-auto mt-8 max-w-lg"><div class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-7 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><div class="mt-7 space-y-5">
<button type="button" class="w-full rounded-lg border border-border bg-background text-foreground px-4 py-3 text-sm font-semibold transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Join with your work account</button>
<div class="flex items-center gap-3 text-xs text-muted-foreground"><span class="h-px flex-1 bg-border"></span>or join by email<span class="h-px flex-1 bg-border"></span></div>
<label class="block text-sm font-medium">Email address<input type="email" autocomplete="email" placeholder="you@studio.co" class="mt-2 w-full rounded-lg border border-input bg-background px-3 py-3 font-normal text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /></label>
<label class="flex items-start gap-3 text-sm text-muted-foreground"><input type="checkbox" class="mt-1 size-4 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />Send me the monthly community digest.</label>
<button type="button" class="w-full rounded-lg border border-border bg-primary text-primary-foreground px-4 py-3 text-sm font-semibold transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Create my membership</button>
<p class="text-xs text-muted-foreground">By continuing, you accept the <a href="#" class="font-medium text-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">community guidelines</a>.</p>
</div></div></div></div>
</main>`,
    },
  ],
  "forgot-password-pages": [
    {
      name: "Recovery method chooser",
      layout: "full",
      html: `<main class="@container min-h-[600px] bg-background px-5 py-12 text-foreground @lg:px-10">
<div class="mx-auto w-full max-w-md"><p class="mb-8 text-center text-lg font-semibold">◈ Northstar</p><div class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-7 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><p class="text-xs font-semibold uppercase tracking-widest text-accent">Account recovery</p>
<h1 class="mt-3 text-3xl font-semibold tracking-tight">Let’s get you back in.</h1>
<p class="mt-3 text-sm leading-6 text-muted-foreground">Choose a recovery method for your Northstar account.</p><div class="mt-7 space-y-5">
<fieldset class="space-y-3"><legend class="sr-only">Recovery method</legend><label class="flex gap-3 rounded-xl border border-accent bg-accent/5 p-4"><input type="radio" name="mv9-recovery" checked class="mt-1 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /><span class="text-sm font-medium">Email a recovery link<span class="mt-1 block text-xs font-normal text-muted-foreground">a•••@fieldwork.studio</span></span></label><label class="flex gap-3 rounded-xl border border-border p-4"><input type="radio" name="mv9-recovery" class="mt-1 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /><span class="text-sm font-medium">Use a backup code<span class="mt-1 block text-xs font-normal text-muted-foreground">One of your saved recovery codes</span></span></label></fieldset>
<button type="button" class="w-full rounded-lg border border-border bg-primary text-primary-foreground px-4 py-3 text-sm font-semibold transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Continue</button>
<a href="#" class="font-medium text-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Back to sign in</a>
</div></div></div>
</main>`,
    },
    {
      name: "Backup code recovery",
      layout: "full",
      html: `<main class="@container min-h-[600px] bg-background px-5 py-12 text-foreground @lg:px-10">
<div class="mx-auto grid w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-card @3xl:grid-cols-2"><aside class="flex flex-col justify-between gap-12 bg-accent/10 p-8"><p class="text-xs font-semibold uppercase tracking-widest text-accent">Here to help</p>
<h1 class="mt-3 text-3xl font-semibold tracking-tight">Your work is safe.</h1>
<p class="mt-3 text-sm leading-6 text-muted-foreground">Recovering your account won’t change your projects or team permissions.</p><p class="text-sm text-muted-foreground">Still stuck? <a href="#" class="font-medium text-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Contact support</a></p></aside><section class="p-8"><p class="text-xs font-semibold uppercase tracking-widest text-accent">A second way in</p>
<h1 class="mt-3 text-3xl font-semibold tracking-tight">Use a recovery code</h1>
<p class="mt-3 text-sm leading-6 text-muted-foreground">Enter one of the backup codes you saved when setting up your account.</p><div class="mt-7 space-y-5">
<label class="block text-sm font-medium">Recovery code<input type="text" placeholder="XXXX-XXXX-XXXX" class="mt-2 w-full rounded-lg border border-input bg-background px-3 py-3 font-normal text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" /></label>
<button type="button" class="w-full rounded-lg border border-border bg-primary text-primary-foreground px-4 py-3 text-sm font-semibold transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Verify recovery code</button>
<p class="rounded-lg bg-muted p-4 text-xs leading-5 text-muted-foreground">Each code works only once. Your remaining codes will stay valid.</p>
<a href="#" class="font-medium text-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Try another method</a>
</div></section></div>
</main>`,
    },
    {
      name: "Recovery complete",
      layout: "full",
      html: `<main class="@container min-h-[600px] bg-background px-5 py-12 text-foreground @lg:px-10">
<div class="mx-auto w-full max-w-3xl"><header class="mb-10 flex items-center justify-between border-b border-border pb-5"><span class="font-semibold">◈ Northstar</span><span class="text-xs text-muted-foreground">A little more clarity.</span></header><div class="grid gap-8 @2xl:grid-cols-2"><div><span class="grid size-14 place-items-center rounded-2xl border border-success/20 bg-success/10 text-2xl text-success" aria-hidden="true">✓</span><p class="text-xs font-semibold uppercase tracking-widest text-accent">All set</p>
<h1 class="mt-3 text-3xl font-semibold tracking-tight">A fresh start.</h1>
<p class="mt-3 text-sm leading-6 text-muted-foreground">Your password has been updated. You can sign in with your new credentials.</p></div><div class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-7 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><p class="text-sm font-semibold">Your account is protected</p><ul class="mt-5 space-y-4 text-sm text-muted-foreground"><li>✓ New password saved securely</li><li>✓ Other sessions signed out</li><li>✓ Confirmation sent to your email</li></ul><div class="mt-7 space-y-5">
<button type="button" class="w-full rounded-lg border border-border bg-primary text-primary-foreground px-4 py-3 text-sm font-semibold transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Return to sign in</button>
<p class="text-xs leading-5 text-muted-foreground">Didn’t make this change? <a href="#" class="font-medium text-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Secure your account</a></p>
</div></div></div></div>
</main>`,
    },
  ],
  "not-found-pages": [
    {
      name: "Archive index",
      layout: "full",
      html: `<main class="@container min-h-[600px] bg-background px-5 py-12 text-foreground @lg:px-10">
<div class="mx-auto w-full max-w-3xl"><header class="mb-10 flex items-center justify-between border-b border-border pb-5"><span class="font-semibold">◈ Northstar</span><span class="text-xs text-muted-foreground">A little more clarity.</span></header><div class="grid gap-10 @2xl:grid-cols-2"><div><p class="font-mono text-7xl font-medium tracking-tighter text-muted-foreground/40">404</p><p class="text-xs font-semibold uppercase tracking-widest text-accent">Not in the index</p>
<h1 class="mt-3 text-3xl font-semibold tracking-tight">A page out of place.</h1>
<p class="mt-3 text-sm leading-6 text-muted-foreground">It may have moved, or the address might be a little off.</p><div class="mt-7 space-y-5">
<button type="button" class="w-full rounded-lg border border-border bg-primary text-primary-foreground px-4 py-3 text-sm font-semibold transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Go to dashboard</button>
</div></div><nav aria-label="Suggested destinations" class="divide-y divide-border rounded-2xl border border-border bg-card px-6"><a href="#" class="block py-6 transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span class="flex justify-between font-semibold">Your projects<span aria-hidden="true">↗</span></span><span class="mt-2 block text-sm text-muted-foreground">Pick up where you left off.</span></a><a href="#" class="block py-6 transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span class="flex justify-between font-semibold">Documentation<span aria-hidden="true">↗</span></span><span class="mt-2 block text-sm text-muted-foreground">Find a helpful answer.</span></a><a href="#" class="block py-6 transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span class="flex justify-between font-semibold">Contact support<span aria-hidden="true">↗</span></span><span class="mt-2 block text-sm text-muted-foreground">We’ll help you find your way.</span></a></nav></div></div>
</main>`,
    },
    {
      name: "Quiet coordinates",
      layout: "full",
      html: `<main class="@container min-h-[600px] bg-background px-5 py-12 text-foreground @lg:px-10">
<div class="mx-auto w-full max-w-3xl"><header class="mb-10 flex items-center justify-between border-b border-border pb-5"><span class="font-semibold">◈ Northstar</span><span class="text-xs text-muted-foreground">A little more clarity.</span></header><div class="mx-auto max-w-xl text-center"><div aria-hidden="true" class="mx-auto mb-8 grid size-40 place-items-center rounded-full border border-dashed border-border-strong bg-gradient-to-b from-surface-elevated to-surface"><div class="grid size-24 place-items-center rounded-full border border-border font-mono text-3xl text-muted-foreground">404</div></div><p class="text-xs font-semibold uppercase tracking-widest text-accent">Outside the map</p>
<h1 class="mt-3 text-3xl font-semibold tracking-tight">Nothing here. Yet.</h1>
<p class="mt-3 text-sm leading-6 text-muted-foreground">Even good explorers take a wrong turn. Let’s get you back to somewhere familiar.</p><div class="mt-7 space-y-5">
<button type="button" class="w-full rounded-lg border border-border bg-primary text-primary-foreground px-4 py-3 text-sm font-semibold transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Back to Northstar</button>
<a href="#" class="font-medium text-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Report a broken link</a>
</div><p class="mt-10 font-mono text-xs text-muted-foreground">ERROR / PAGE_NOT_FOUND</p></div></div>
</main>`,
    },
    {
      name: "Missing document",
      layout: "full",
      html: `<main class="@container min-h-[600px] bg-background px-5 py-12 text-foreground @lg:px-10">
<div class="mx-auto w-full max-w-md"><p class="mb-8 text-center text-lg font-semibold">◈ Northstar</p><div class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-7 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><p class="mb-6 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Northstar / Documents</p><p class="text-xs font-semibold uppercase tracking-widest text-accent">Error 404</p>
<h1 class="mt-3 text-3xl font-semibold tracking-tight">This chapter is missing.</h1>
<p class="mt-3 text-sm leading-6 text-muted-foreground">The document you’re looking for may have been deleted or made private.</p><div class="mt-7 space-y-5">
<div class="rounded-xl border border-border bg-background p-5"><p class="text-sm font-medium">Looking for a shared document?</p><p class="mt-2 text-sm leading-6 text-muted-foreground">Check that you’re signed into the right workspace, or ask the owner for a new link.</p></div>
<button type="button" class="w-full rounded-lg border border-border bg-primary text-primary-foreground px-4 py-3 text-sm font-semibold transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Open my documents</button>
<button type="button" class="w-full rounded-lg border border-border bg-background text-foreground px-4 py-3 text-sm font-semibold transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Switch workspace</button>
</div></div></div>
</main>`,
    },
  ],
  "email-templates": [
    {
      name: "Weekly project digest",
      layout: "full",
      html: `<main class="@container min-h-[600px] bg-background px-5 py-12 text-foreground @lg:px-10">
<div class="mx-auto w-full max-w-3xl"><header class="mb-10 flex items-center justify-between border-b border-border pb-5"><span class="font-semibold">◈ Northstar</span><span class="text-xs text-muted-foreground">A little more clarity.</span></header><div class="mx-auto max-w-xl"><p class="mb-5 text-center text-xs text-muted-foreground">Your weekly snapshot is ready</p><div class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-7 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><header class="border-b border-border pb-6 text-lg font-semibold">◈ Northstar</header><article class="py-7"><p class="text-xs font-semibold uppercase tracking-widest text-accent">Your week in focus</p>
<h1 class="mt-3 text-3xl font-semibold tracking-tight">Good momentum, Alex.</h1>
<p class="mt-3 text-sm leading-6 text-muted-foreground">Here’s what your team moved forward this week, June 10–14.</p><dl class="my-6 grid grid-cols-3 divide-x divide-border rounded-xl border border-border bg-background py-5 text-center"><div><dt class="text-xs text-muted-foreground">Completed</dt><dd class="mt-2 text-2xl font-semibold">24</dd></div><div><dt class="text-xs text-muted-foreground">Milestones</dt><dd class="mt-2 text-2xl font-semibold">3</dd></div><div><dt class="text-xs text-muted-foreground">On track</dt><dd class="mt-2 text-2xl font-semibold">92%</dd></div></dl><h2 class="text-sm font-semibold">One thing to celebrate</h2><p class="mt-2 text-sm leading-6 text-muted-foreground">Website refresh is ready for review, two days ahead of schedule. Nice work, team.</p><div class="mt-7 space-y-5">
<button type="button" class="w-full rounded-lg border border-border bg-primary text-primary-foreground px-4 py-3 text-sm font-semibold transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">See your weekly report</button>
</div></article><footer class="border-t border-border pt-5 text-xs leading-6 text-muted-foreground">Northstar, 548 Market Street, San Francisco, CA<br /><a href="#" class="font-medium text-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Notification preferences</a> · <a href="#" class="font-medium text-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Help center</a></footer></div><p class="mt-5 text-center text-xs text-muted-foreground">Thoughtfully sent. Built for better work.</p></div></div>
</main>`,
    },
    {
      name: "Team invitation letter",
      layout: "full",
      html: `<main class="@container min-h-[600px] bg-background px-5 py-12 text-foreground @lg:px-10">
<div class="mx-auto w-full max-w-3xl"><header class="mb-10 flex items-center justify-between border-b border-border pb-5"><span class="font-semibold">◈ Northstar</span><span class="text-xs text-muted-foreground">A little more clarity.</span></header><div class="mx-auto max-w-xl"><p class="mb-5 text-center text-xs text-muted-foreground">Maya saved you a seat at Fieldwork Studio</p><div class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-7 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><header class="border-b border-border pb-6 text-lg font-semibold">◈ Northstar</header><article class="py-7"><p class="text-xs font-semibold uppercase tracking-widest text-accent">A seat at the table</p>
<h1 class="mt-3 text-3xl font-semibold tracking-tight">You’re on the list.</h1>
<p class="mt-3 text-sm leading-6 text-muted-foreground">Maya Chen invited you to collaborate in Fieldwork Studio on Northstar.</p><div class="mt-7 space-y-5">
<div class="flex items-center gap-4 rounded-xl border border-border bg-background p-5"><span class="grid size-12 place-items-center rounded-xl bg-accent/10 font-semibold text-accent">FS</span><div><h2 class="text-sm font-semibold">Fieldwork Studio</h2><p class="mt-1 text-xs text-muted-foreground">12 people · Design &amp; strategy</p></div></div>
<blockquote class="border-l-2 border-accent pl-4 text-sm leading-6 text-muted-foreground">“Come join us! We’ve put the brand launch brief in your project space.”</blockquote>
<button type="button" class="w-full rounded-lg border border-border bg-primary text-primary-foreground px-4 py-3 text-sm font-semibold transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Accept your invitation</button>
<p class="text-xs leading-5 text-muted-foreground">This invitation expires in 7 days. If you weren’t expecting it, you can safely ignore this email.</p>
</div></article><footer class="border-t border-border pt-5 text-xs leading-6 text-muted-foreground">Northstar, 548 Market Street, San Francisco, CA<br /><a href="#" class="font-medium text-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Notification preferences</a> · <a href="#" class="font-medium text-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Help center</a></footer></div><p class="mt-5 text-center text-xs text-muted-foreground">Thoughtfully sent. Built for better work.</p></div></div>
</main>`,
    },
    {
      name: "Security sign-in alert",
      layout: "full",
      html: `<main class="@container min-h-[600px] bg-background px-5 py-12 text-foreground @lg:px-10">
<div class="mx-auto w-full max-w-3xl"><header class="mb-10 flex items-center justify-between border-b border-border pb-5"><span class="font-semibold">◈ Northstar</span><span class="text-xs text-muted-foreground">A little more clarity.</span></header><div class="mx-auto max-w-xl"><p class="mb-5 text-center text-xs text-muted-foreground">Was this you? Review a recent sign-in</p><div class="rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-7 shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]"><header class="border-b border-border pb-6 text-lg font-semibold">◈ Northstar</header><article class="py-7"><p class="text-xs font-semibold uppercase tracking-widest text-accent">Security notification</p>
<h1 class="mt-3 text-3xl font-semibold tracking-tight">A new sign-in to your account.</h1>
<p class="mt-3 text-sm leading-6 text-muted-foreground">Hi Alex, we noticed a sign-in from a device we haven’t seen before.</p><dl class="mt-6 divide-y divide-border rounded-xl border border-border bg-background px-5 text-sm"><div class="flex justify-between gap-4 py-4"><dt class="text-muted-foreground">Device</dt><dd class="font-medium">Safari on macOS</dd></div><div class="flex justify-between gap-4 py-4"><dt class="text-muted-foreground">Approximate location</dt><dd class="font-medium">Portland, US</dd></div><div class="flex justify-between gap-4 py-4"><dt class="text-muted-foreground">Time</dt><dd class="font-medium">June 14, 9:42 AM PDT</dd></div></dl><div class="mt-7 space-y-5">
<p class="text-sm leading-6 text-muted-foreground">If this was you, no action is needed. Don’t recognize this activity? Review your sessions and update your password.</p>
<button type="button" class="w-full rounded-lg border border-border bg-primary text-primary-foreground px-4 py-3 text-sm font-semibold transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Review account activity</button>
<p class="text-xs text-muted-foreground">We’ll never ask for your password by email.</p>
</div></article><footer class="border-t border-border pt-5 text-xs leading-6 text-muted-foreground">Northstar, 548 Market Street, San Francisco, CA<br /><a href="#" class="font-medium text-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Notification preferences</a> · <a href="#" class="font-medium text-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Help center</a></footer></div><p class="mt-5 text-center text-xs text-muted-foreground">Thoughtfully sent. Built for better work.</p></div></div>
</main>`,
    },
  ],
};
