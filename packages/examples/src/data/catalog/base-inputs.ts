import type { CatalogGroup } from "./types";

export const BASE_INPUTS: CatalogGroup = {
  key: "base-inputs",
  title: "Form controls",
  description: "Inputs, selects, toggles and every control people type into or tap.",
  entries: [
    {
      slug: "inputs",
      name: "Inputs",
      description: "Collect short text, contact details and structured values in clearly labeled fields.",
      variants: [
        {
          name: "Label and hint",
          html: `<div class="w-full max-w-sm space-y-3">
  <label for="inputs-1-email" class="block text-sm font-medium text-foreground">Work email</label>
  <input id="inputs-1-email" type="email" placeholder="olivia@acme.com" aria-describedby="inputs-1-hint" class="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
  <p id="inputs-1-hint" class="text-sm text-muted-foreground">Use your company email address.</p>
</div>`,
        },
        {
          name: "Leading and trailing icons",
          html: `<div class="w-full max-w-sm space-y-3">
  <label for="inputs-2-email" class="block text-sm font-medium text-foreground">Email address</label>
  <div class="relative">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="pointer-events-none absolute left-3 top-3 size-4 text-muted-foreground" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 6 9 7 9-7" />
    </svg>
    <input id="inputs-2-email" type="email" placeholder="olivia@acme.com" class="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background pl-10" />
  </div>
  <label for="inputs-2-workspace" class="block text-sm font-medium text-foreground">Workspace name</label>
  <div class="relative">
    <input id="inputs-2-workspace" type="text" placeholder="Acme workspace" aria-describedby="inputs-2-help" class="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background pr-10" />
    <button type="button" aria-label="Workspace naming guidance" title="Choose a unique name for your workspace" class="absolute right-3 top-3 text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M9 9a3 3 0 0 1 6 0c0 2-3 2-3 4m0 3h.01" />
      </svg>
    </button>
  </div>
  <p id="inputs-2-help" class="text-sm text-muted-foreground">Choose a unique name for your workspace.</p>
</div>`,
        },
        {
          name: "Validation error",
          html: `<div class="w-full max-w-sm space-y-3">
  <label for="inputs-3-email" class="block text-sm font-medium text-foreground">Work email</label>
  <input id="inputs-3-email" type="email" value="olivia@" aria-invalid="true" aria-describedby="inputs-3-error" class="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background border-danger" />
  <p id="inputs-3-error" class="text-sm text-danger">Enter a valid email address.</p>
</div>`,
        },
        {
          name: "Prefix and dropdown addons",
          html: `<div class="w-full max-w-sm space-y-3">
  <label for="inputs-4-site" class="block text-sm font-medium text-foreground">Website</label>
  <div class="flex">
    <span class="rounded-l-lg border border-r-0 border-input bg-subtle px-3 py-2 text-sm text-muted-foreground">https://</span>
    <input id="inputs-4-site" type="text" placeholder="acme.com" class="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background min-w-0 rounded-l-none" />
  </div>
  <label for="inputs-4-budget" class="block text-sm font-medium text-foreground">Budget</label>
  <div class="flex">
    <select aria-label="Currency" class="rounded-l-lg border border-r-0 border-input bg-subtle px-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <option>USD</option>
      <option>EUR</option>
      <option>GBP</option>
    </select>
    <input id="inputs-4-budget" type="number" placeholder="2,500" min="0" class="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background min-w-0 rounded-l-none" />
  </div>
</div>`,
        },
        {
          name: "Control sizes",
          html: `<div class="w-full max-w-sm space-y-3">
  <label for="inputs-5-0" class="block text-sm font-medium text-foreground">Small</label>
  <input id="inputs-5-0" type="text" placeholder="Small input" class="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background h-8 text-xs" />
  <label for="inputs-5-1" class="block text-sm font-medium text-foreground">Medium</label>
  <input id="inputs-5-1" type="text" placeholder="Medium input" class="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background h-10" />
  <label for="inputs-5-2" class="block text-sm font-medium text-foreground">Large</label>
  <input id="inputs-5-2" type="text" placeholder="Large input" class="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background h-12 text-base" />
</div>`,
        },
      ],
    },
    {
      slug: "textareas",
      name: "Textareas",
      description: "Give longer messages and notes a comfortable space with contextual guidance.",
      variants: [
        {
          name: "Counter hint",
          html: `<div class="w-full max-w-sm space-y-3">
  <label for="textareas-1-summary" class="block text-sm font-medium text-foreground">Project summary</label>
  <textarea id="textareas-1-summary" rows="4" maxlength="500" aria-describedby="textareas-1-hint" class="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background resize-y"></textarea>
  <p id="textareas-1-hint" class="text-sm text-muted-foreground">Describe your goals · Maximum 500 characters</p>
</div>`,
        },
        {
          name: "Error message",
          html: `<div class="w-full max-w-sm space-y-3">
  <label for="textareas-2-notes" class="block text-sm font-medium text-foreground">Release notes</label>
  <textarea id="textareas-2-notes" rows="4" required aria-invalid="true" aria-describedby="textareas-2-error" class="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background border-danger"></textarea>
  <p id="textareas-2-error" class="text-sm text-danger">Add release notes before publishing.</p>
</div>`,
        },
        {
          name: "Writing toolbar",
          html: `<div class="w-full max-w-sm space-y-3">
  <label for="textareas-3-message" class="block text-sm font-medium text-foreground">Message</label>
  <div class="overflow-hidden rounded-xl border border-border bg-card shadow-sm shadow-foreground/5">
    <textarea id="textareas-3-message" rows="4" placeholder="Share an update with your team…" class="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background border-0 shadow-none"></textarea>
    <div class="flex items-center justify-between border-t border-border bg-subtle p-2">
      <label class="inline-flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-sm text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
          <path d="M14 2H6a2 2 0 0 0-2 2v16h16V8Zm0 0v6h6M8 13h8m-8 4h6" />
        </svg>
        Attach file
        <input type="file" aria-label="Attach a file to your message" class="sr-only" />
      </label>
      <button type="button" class="rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground shadow-sm shadow-foreground/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Send message</button>
    </div>
  </div>
</div>`,
        },
      ],
    },
    {
      slug: "select",
      name: "Select",
      description: "Choose one option from a compact native dropdown with familiar keyboard support.",
      variants: [
        {
          name: "Native select",
          html: `<div class="w-full max-w-sm space-y-3">
  <label for="select-1-owner" class="block text-sm font-medium text-foreground">Assign to</label>
  <div class="relative">
    <select id="select-1-owner"  class="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background appearance-none pr-10">
      <option>Olivia Rhye</option>
      <option>Phoenix Baker</option>
      <option>Lana Steiner</option>
    </select>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="pointer-events-none absolute right-3 top-3 size-4 text-muted-foreground" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  </div>
</div>`,
        },
        {
          name: "Leading identity icon",
          html: `<div class="w-full max-w-sm space-y-3">
  <label for="select-2-owner" class="block text-sm font-medium text-foreground">Project owner</label>
  <div class="relative">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="pointer-events-none absolute left-3 top-3 size-4 text-accent" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
    </svg>
    <select id="select-2-owner"  class="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background appearance-none pr-10 pl-10">
      <option>Olivia Rhye</option>
      <option>Phoenix Baker</option>
      <option>Lana Steiner</option>
    </select>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="pointer-events-none absolute right-3 top-3 size-4 text-muted-foreground" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  </div>
</div>`,
        },
        {
          name: "Label and hint",
          html: `<div class="w-full max-w-sm space-y-3">
  <label for="select-3-owner" class="block text-sm font-medium text-foreground">Review owner</label>
  <div class="relative">
    <select id="select-3-owner" aria-describedby="select-3-hint" class="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background appearance-none pr-10">
      <option>Olivia Rhye</option>
      <option>Phoenix Baker</option>
      <option>Lana Steiner</option>
    </select>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="pointer-events-none absolute right-3 top-3 size-4 text-muted-foreground" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  </div>
  <p id="select-3-hint" class="text-sm text-muted-foreground">This person receives review requests.</p>
</div>`,
        },
        {
          name: "Disabled",
          html: `<div class="w-full max-w-sm space-y-3">
  <label for="select-4-owner" class="block text-sm font-medium text-foreground">Managed by your organization</label>
  <div class="relative">
    <select id="select-4-owner" disabled class="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background appearance-none pr-10">
      <option>Olivia Rhye</option>
      <option>Phoenix Baker</option>
      <option>Lana Steiner</option>
    </select>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="pointer-events-none absolute right-3 top-3 size-4 text-muted-foreground" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  </div>
  <p class="text-sm text-muted-foreground">Contact an administrator to change the owner.</p>
</div>`,
        },
      ],
    },
    {
      slug: "multi-select",
      name: "Multi-select",
      description: "Collect multiple selections in a chip field with removable tags and an editable input.",
      variants: [
        {
          name: "Team members",
          html: `<div class="w-full max-w-sm space-y-3">
  <label for="multi-select-1-search" class="block text-sm font-medium text-foreground">Team members</label>
  <div class="flex flex-wrap items-center gap-2 rounded-lg border border-input bg-background p-2 shadow-sm shadow-foreground/5">
    <details open class="group contents">
      <summary aria-label="Remove Olivia Rhye" class="inline-flex cursor-pointer list-none items-center gap-1 rounded-md bg-accent/10 px-2 py-1 text-xs font-medium text-accent group-not-open:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        Olivia Rhye
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-3" aria-hidden="true">
          <path d="m6 6 12 12M6 18 18 6" />
        </svg>
      </summary>
    </details>
    <details open class="group contents">
      <summary aria-label="Remove Phoenix Baker" class="inline-flex cursor-pointer list-none items-center gap-1 rounded-md bg-accent/10 px-2 py-1 text-xs font-medium text-accent group-not-open:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        Phoenix Baker
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-3" aria-hidden="true">
          <path d="m6 6 12 12M6 18 18 6" />
        </svg>
      </summary>
    </details>
    <input id="multi-select-1-search" type="text" placeholder="Add another…" aria-describedby="multi-select-1-hint" class="min-w-24 flex-1 bg-transparent px-1 py-1 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
  </div>
  <p id="multi-select-1-hint" class="text-sm text-muted-foreground">Invite teammates by name or email.</p>
</div>`,
        },
        {
          name: "Topic filters",
          html: `<div class="w-full max-w-sm space-y-3">
  <label for="multi-select-2-search" class="block text-sm font-medium text-foreground">Topic filters</label>
  <div class="flex flex-wrap items-center gap-2 rounded-lg border border-input bg-background p-2 shadow-sm shadow-foreground/5">
    <details open class="group contents">
      <summary aria-label="Remove Design" class="inline-flex cursor-pointer list-none items-center gap-1 rounded-md bg-accent/10 px-2 py-1 text-xs font-medium text-accent group-not-open:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        Design
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-3" aria-hidden="true">
          <path d="m6 6 12 12M6 18 18 6" />
        </svg>
      </summary>
    </details>
    <details open class="group contents">
      <summary aria-label="Remove Engineering" class="inline-flex cursor-pointer list-none items-center gap-1 rounded-md bg-accent/10 px-2 py-1 text-xs font-medium text-accent group-not-open:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        Engineering
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-3" aria-hidden="true">
          <path d="m6 6 12 12M6 18 18 6" />
        </svg>
      </summary>
    </details>
    <details open class="group contents">
      <summary aria-label="Remove Research" class="inline-flex cursor-pointer list-none items-center gap-1 rounded-md bg-accent/10 px-2 py-1 text-xs font-medium text-accent group-not-open:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        Research
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-3" aria-hidden="true">
          <path d="m6 6 12 12M6 18 18 6" />
        </svg>
      </summary>
    </details>
    <input id="multi-select-2-search" type="text" placeholder="Add another…" aria-describedby="multi-select-2-hint" class="min-w-24 flex-1 bg-transparent px-1 py-1 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
  </div>
  <p id="multi-select-2-hint" class="text-sm text-muted-foreground">Filter the workspace by topic.</p>
</div>`,
        },
        {
          name: "Compact recipients",
          html: `<div class="w-full max-w-sm space-y-3">
  <label for="multi-select-3-search" class="block text-sm font-medium text-foreground">Compact recipients</label>
  <div class="flex flex-wrap items-center gap-2 rounded-lg border border-input bg-background p-2 shadow-sm shadow-foreground/5">
    <details open class="group contents">
      <summary aria-label="Remove Lana Steiner" class="inline-flex cursor-pointer list-none items-center gap-1 rounded-md bg-accent/10 px-2 py-1 text-xs font-medium text-accent group-not-open:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        Lana Steiner
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-3" aria-hidden="true">
          <path d="m6 6 12 12M6 18 18 6" />
        </svg>
      </summary>
    </details>
    <input id="multi-select-3-search" type="text" placeholder="Add another…" aria-describedby="multi-select-3-hint" class="min-w-24 flex-1 bg-transparent px-1 py-1 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
  </div>
  <p id="multi-select-3-hint" class="text-sm text-muted-foreground">Add up to five recipients.</p>
</div>`,
        },
      ],
    },
    {
      slug: "checkboxes",
      name: "Checkboxes",
      description: "Let people select independent preferences with clear labels and selection states.",
      variants: [
        {
          name: "Checkbox sizes",
          html: `<div class="w-full max-w-sm space-y-3">
  <label class="flex items-center gap-3 text-sm text-foreground">
    <input type="checkbox" aria-label="Small checkbox" class="size-3 rounded border-input accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    Small
  </label>
  <label class="flex items-center gap-3 text-sm text-foreground">
    <input type="checkbox" aria-label="Medium checkbox" class="size-4 rounded border-input accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    Medium
  </label>
  <label class="flex items-center gap-3 text-sm text-foreground">
    <input type="checkbox" aria-label="Large checkbox" class="size-5 rounded border-input accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    Large
  </label>
</div>`,
        },
        {
          name: "Checked and mixed look",
          html: `<div class="w-full max-w-sm space-y-3">
  <label class="flex items-center gap-3 text-sm text-foreground">
    <input type="checkbox" checked class="size-4 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    Email notifications
  </label>
  <label class="flex items-center gap-3 text-sm text-foreground">
    <div class="relative flex size-4 items-center">
      <input type="checkbox" aria-label="Select all projects, some selected" class="peer size-4 appearance-none rounded border border-accent bg-accent checked:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
      <span class="pointer-events-none absolute left-1 top-2 h-0.5 w-2 bg-accent-foreground peer-checked:hidden"></span>
    </div>
    Some projects selected
  </label>
</div>`,
        },
        {
          name: "Label and description",
          html: `<div class="w-full max-w-sm space-y-3">
  <label class="flex items-start gap-3">
    <input type="checkbox" checked aria-describedby="checkboxes-3-hint" class="mt-1 size-4 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <div class="space-y-1">
      <span class="text-sm font-medium text-foreground">Product updates</span>
      <p id="checkboxes-3-hint" class="text-sm text-muted-foreground">A monthly summary of new features and improvements.</p>
    </div>
  </label>
</div>`,
        },
        {
          name: "Checkbox cards",
          html: `<div class="w-full max-w-sm space-y-3">
  <label class="flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-sm shadow-foreground/5 has-[:checked]:border-accent has-[:checked]:bg-accent/5">
    <input type="checkbox" checked class="mt-1 size-4 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <div class="space-y-1">
      <span class="text-sm font-medium text-foreground">Weekly digest</span>
      <p class="text-sm text-muted-foreground">A concise overview every Monday.</p>
    </div>
  </label>
  <label class="flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-sm shadow-foreground/5 has-[:checked]:border-accent has-[:checked]:bg-accent/5">
    <input type="checkbox"  class="mt-1 size-4 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <div class="space-y-1">
      <span class="text-sm font-medium text-foreground">Security alerts</span>
      <p class="text-sm text-muted-foreground">Important account activity, as it happens.</p>
    </div>
  </label>
</div>`,
        },
      ],
    },
    {
      slug: "radio-buttons",
      name: "Radio buttons",
      description: "Choose exactly one preference from a small set of mutually exclusive options.",
      variants: [
        {
          name: "Basic choices",
          html: `<fieldset class="w-full max-w-sm space-y-3">
  <legend class="mb-3 text-sm font-semibold text-foreground">Notification preference</legend>
  <label class="flex cursor-pointer items-start gap-3 rounded-lg p-2 text-sm text-foreground">
    <input type="radio" name="radio-buttons-1" value="0" checked class="size-4 mt-0.5 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <div class="space-y-1">
      <span class="font-medium">Email</span>
    </div>
  </label>
  <label class="flex cursor-pointer items-start gap-3 rounded-lg p-2 text-sm text-foreground">
    <input type="radio" name="radio-buttons-1" value="1"  class="size-4 mt-0.5 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <div class="space-y-1">
      <span class="font-medium">SMS</span>
    </div>
  </label>
  <label class="flex cursor-pointer items-start gap-3 rounded-lg p-2 text-sm text-foreground">
    <input type="radio" name="radio-buttons-1" value="2"  class="size-4 mt-0.5 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <div class="space-y-1">
      <span class="font-medium">Push notification</span>
    </div>
  </label>
</fieldset>`,
        },
        {
          name: "With descriptions",
          html: `<fieldset class="w-full max-w-sm space-y-3">
  <legend class="mb-3 text-sm font-semibold text-foreground">Notification preference</legend>
  <label class="flex cursor-pointer items-start gap-3 rounded-lg p-2 text-sm text-foreground">
    <input type="radio" name="radio-buttons-2" value="0" checked class="size-4 mt-0.5 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <div class="space-y-1">
      <span class="font-medium">Daily digest</span>
      <p class="text-sm text-muted-foreground">A summary at the end of each day.</p>
    </div>
  </label>
  <label class="flex cursor-pointer items-start gap-3 rounded-lg p-2 text-sm text-foreground">
    <input type="radio" name="radio-buttons-2" value="1"  class="size-4 mt-0.5 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <div class="space-y-1">
      <span class="font-medium">Weekly digest</span>
      <p class="text-sm text-muted-foreground">One email every Monday morning.</p>
    </div>
  </label>
  <label class="flex cursor-pointer items-start gap-3 rounded-lg p-2 text-sm text-foreground">
    <input type="radio" name="radio-buttons-2" value="2"  class="size-4 mt-0.5 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <div class="space-y-1">
      <span class="font-medium">Important only</span>
      <p class="text-sm text-muted-foreground">Only critical account messages.</p>
    </div>
  </label>
</fieldset>`,
        },
        {
          name: "Large touch targets",
          html: `<fieldset class="w-full max-w-sm space-y-3">
  <legend class="mb-3 text-sm font-semibold text-foreground">Notification preference</legend>
  <label class="flex cursor-pointer items-start gap-3 rounded-lg p-2 text-sm text-foreground">
    <input type="radio" name="radio-buttons-3" value="0" checked class="size-5 mt-0.5 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <div class="space-y-1">
      <span class="font-medium">Personal workspace</span>
    </div>
  </label>
  <label class="flex cursor-pointer items-start gap-3 rounded-lg p-2 text-sm text-foreground">
    <input type="radio" name="radio-buttons-3" value="1"  class="size-5 mt-0.5 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <div class="space-y-1">
      <span class="font-medium">Team workspace</span>
    </div>
  </label>
</fieldset>`,
        },
      ],
    },
    {
      slug: "radio-groups",
      name: "Radio groups",
      description: "Present exclusive choices as rich cards, payment rows or icon-led tiles.",
      variants: [
        {
          name: "Plan selection cards",
          html: `<fieldset class="w-full max-w-md space-y-3">
  <legend class="mb-3 text-sm font-semibold text-foreground">Choose your plan</legend>
  <label class="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-sm shadow-foreground/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none has-[:checked]:border-accent has-[:checked]:bg-accent/5">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5 shrink-0 text-accent" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M2 10h20m-15 5h3" />
    </svg>
    <div class="min-w-0 flex-1 space-y-1">
      <span class="text-sm font-semibold text-foreground">Starter</span>
      <p class="text-sm text-muted-foreground">$12 per month · For individuals</p>
    </div>
    <input type="radio" name="radio-groups-1" value="0" checked class="size-4 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
  </label>
  <label class="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-sm shadow-foreground/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none has-[:checked]:border-accent has-[:checked]:bg-accent/5">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5 shrink-0 text-accent" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M2 10h20m-15 5h3" />
    </svg>
    <div class="min-w-0 flex-1 space-y-1">
      <span class="text-sm font-semibold text-foreground">Team</span>
      <p class="text-sm text-muted-foreground">$29 per month · For growing teams</p>
    </div>
    <input type="radio" name="radio-groups-1" value="1"  class="size-4 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
  </label>
  <label class="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-sm shadow-foreground/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none has-[:checked]:border-accent has-[:checked]:bg-accent/5">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5 shrink-0 text-accent" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M2 10h20m-15 5h3" />
    </svg>
    <div class="min-w-0 flex-1 space-y-1">
      <span class="text-sm font-semibold text-foreground">Business</span>
      <p class="text-sm text-muted-foreground">$79 per month · Advanced controls</p>
    </div>
    <input type="radio" name="radio-groups-1" value="2"  class="size-4 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
  </label>
</fieldset>`,
        },
        {
          name: "Payment method list",
          html: `<fieldset class="w-full max-w-md space-y-3">
  <legend class="mb-3 text-sm font-semibold text-foreground">Payment method</legend>
  <label class="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-sm shadow-foreground/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none has-[:checked]:border-accent has-[:checked]:bg-accent/5">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5 shrink-0 text-accent" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M2 10h20m-15 5h3" />
    </svg>
    <div class="min-w-0 flex-1 space-y-1">
      <span class="text-sm font-semibold text-foreground">Visa ending in 4242</span>
      <p class="text-sm text-muted-foreground">Expires 06/2028</p>
    </div>
    <input type="radio" name="radio-groups-2" value="0" checked class="size-4 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
  </label>
  <label class="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-sm shadow-foreground/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none has-[:checked]:border-accent has-[:checked]:bg-accent/5">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5 shrink-0 text-accent" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M2 10h20m-15 5h3" />
    </svg>
    <div class="min-w-0 flex-1 space-y-1">
      <span class="text-sm font-semibold text-foreground">Mastercard ending in 8080</span>
      <p class="text-sm text-muted-foreground">Expires 11/2027</p>
    </div>
    <input type="radio" name="radio-groups-2" value="1"  class="size-4 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
  </label>
</fieldset>`,
        },
        {
          name: "Icon tiles",
          html: `<fieldset class="w-full max-w-md space-y-3">
  <legend class="mb-3 text-sm font-semibold text-foreground">Workspace type</legend>
  <label class="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-sm shadow-foreground/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none has-[:checked]:border-accent has-[:checked]:bg-accent/5">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5 shrink-0 text-accent" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
    </svg>
    <div class="min-w-0 flex-1 space-y-1">
      <span class="text-sm font-semibold text-foreground">Personal</span>
      <p class="text-sm text-muted-foreground">Your own focused space</p>
    </div>
    <input type="radio" name="radio-groups-3" value="0" checked class="size-4 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
  </label>
  <label class="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-sm shadow-foreground/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none has-[:checked]:border-accent has-[:checked]:bg-accent/5">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5 shrink-0 text-accent" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
    </svg>
    <div class="min-w-0 flex-1 space-y-1">
      <span class="text-sm font-semibold text-foreground">Team</span>
      <p class="text-sm text-muted-foreground">Collaborate with colleagues</p>
    </div>
    <input type="radio" name="radio-groups-3" value="1"  class="size-4 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
  </label>
  <label class="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-sm shadow-foreground/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none has-[:checked]:border-accent has-[:checked]:bg-accent/5">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5 shrink-0 text-accent" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
    </svg>
    <div class="min-w-0 flex-1 space-y-1">
      <span class="text-sm font-semibold text-foreground">Client</span>
      <p class="text-sm text-muted-foreground">Share work externally</p>
    </div>
    <input type="radio" name="radio-groups-3" value="2"  class="size-4 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
  </label>
</fieldset>`,
        },
      ],
    },
    {
      slug: "toggles",
      name: "Toggles",
      description: "Turn preferences on or off with accessible checkbox-powered switches.",
      variants: [
        {
          name: "Switch sizes",
          html: `<div class="w-full max-w-sm space-y-3">
  <label class="flex cursor-pointer items-center gap-3">
    <div class="relative shrink-0">
      <input type="checkbox" checked aria-label="Compact" class="peer sr-only" />
      <span class="block h-5 w-9 rounded-full bg-muted transition duration-300 peer-checked:bg-accent peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background motion-reduce:transition-none"></span>
      <span class="pointer-events-none absolute left-1 top-1 flex size-3 items-center justify-center rounded-full bg-background text-accent shadow-sm transition duration-300 peer-checked:translate-x-4 motion-reduce:transition-none"></span>
    </div>
    <div class="space-y-1">
      <span class="text-sm font-medium text-foreground">Compact</span>
    </div>
  </label>
  <label class="flex cursor-pointer items-center gap-3">
    <div class="relative shrink-0">
      <input type="checkbox" aria-label="Default" class="peer sr-only" />
      <span class="block h-6 w-11 rounded-full bg-muted transition duration-300 peer-checked:bg-accent peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background motion-reduce:transition-none"></span>
      <span class="pointer-events-none absolute left-1 top-1 flex size-4 items-center justify-center rounded-full bg-background text-accent shadow-sm transition duration-300 peer-checked:translate-x-5 motion-reduce:transition-none"></span>
    </div>
    <div class="space-y-1">
      <span class="text-sm font-medium text-foreground">Default</span>
    </div>
  </label>
  <label class="flex cursor-pointer items-center gap-3">
    <div class="relative shrink-0">
      <input type="checkbox" checked aria-label="Comfortable" class="peer sr-only" />
      <span class="block h-7 w-12 rounded-full bg-muted transition duration-300 peer-checked:bg-accent peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background motion-reduce:transition-none"></span>
      <span class="pointer-events-none absolute left-1 top-1 flex size-5 items-center justify-center rounded-full bg-background text-accent shadow-sm transition duration-300 peer-checked:translate-x-5 motion-reduce:transition-none"></span>
    </div>
    <div class="space-y-1">
      <span class="text-sm font-medium text-foreground">Comfortable</span>
    </div>
  </label>
</div>`,
        },
        {
          name: "Label and description",
          html: `<div class="w-full max-w-sm space-y-3">
  <label class="flex cursor-pointer items-center gap-3">
    <div class="relative shrink-0">
      <input type="checkbox" checked aria-label="Automatic backups" class="peer sr-only" />
      <span class="block h-6 w-11 rounded-full bg-muted transition duration-300 peer-checked:bg-accent peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background motion-reduce:transition-none"></span>
      <span class="pointer-events-none absolute left-1 top-1 flex size-4 items-center justify-center rounded-full bg-background text-accent shadow-sm transition duration-300 peer-checked:translate-x-5 motion-reduce:transition-none"></span>
    </div>
    <div class="space-y-1">
      <span class="text-sm font-medium text-foreground">Automatic backups</span>
      <p class="text-sm text-muted-foreground">Keep a daily copy of your workspace.</p>
    </div>
  </label>
  <label class="flex cursor-pointer items-center gap-3">
    <div class="relative shrink-0">
      <input type="checkbox" aria-label="Usage analytics" class="peer sr-only" />
      <span class="block h-6 w-11 rounded-full bg-muted transition duration-300 peer-checked:bg-accent peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background motion-reduce:transition-none"></span>
      <span class="pointer-events-none absolute left-1 top-1 flex size-4 items-center justify-center rounded-full bg-background text-accent shadow-sm transition duration-300 peer-checked:translate-x-5 motion-reduce:transition-none"></span>
    </div>
    <div class="space-y-1">
      <span class="text-sm font-medium text-foreground">Usage analytics</span>
      <p class="text-sm text-muted-foreground">Share anonymous data to improve the product.</p>
    </div>
  </label>
</div>`,
        },
        {
          name: "With status icons",
          html: `<div class="w-full max-w-sm space-y-3">
  <label class="flex cursor-pointer items-center gap-3">
    <div class="relative shrink-0">
      <input type="checkbox" checked aria-label="Focus mode" class="peer sr-only" />
      <span class="block h-6 w-11 rounded-full bg-muted transition duration-300 peer-checked:bg-accent peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background motion-reduce:transition-none"></span>
      <span class="pointer-events-none absolute left-1 top-1 flex size-4 items-center justify-center rounded-full bg-background text-accent shadow-sm transition duration-300 peer-checked:translate-x-5 motion-reduce:transition-none">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-3" aria-hidden="true">
          <path d="m5 12 4 4L19 6" />
        </svg>
      </span>
    </div>
    <div class="space-y-1">
      <span class="text-sm font-medium text-foreground">Focus mode</span>
    </div>
  </label>
  <label class="flex cursor-pointer items-center gap-3">
    <div class="relative shrink-0">
      <input type="checkbox" aria-label="Quiet hours" class="peer sr-only" />
      <span class="block h-6 w-11 rounded-full bg-muted transition duration-300 peer-checked:bg-accent peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background motion-reduce:transition-none"></span>
      <span class="pointer-events-none absolute left-1 top-1 flex size-4 items-center justify-center rounded-full bg-background text-accent shadow-sm transition duration-300 peer-checked:translate-x-5 motion-reduce:transition-none">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-3" aria-hidden="true">
          <path d="m5 12 4 4L19 6" />
        </svg>
      </span>
    </div>
    <div class="space-y-1">
      <span class="text-sm font-medium text-foreground">Quiet hours</span>
    </div>
  </label>
  <p class="text-sm text-muted-foreground">A check appears when the setting is enabled.</p>
</div>`,
        },
      ],
    },
    {
      slug: "sliders",
      name: "Sliders",
      description: "Adjust numeric settings with native range controls and useful reference labels.",
      variants: [
        {
          name: "Simple range",
          html: `<div class="w-full max-w-sm space-y-3">
  <label for="sliders-1-range" class="block text-sm font-medium text-foreground">Playback volume</label>
  <input id="sliders-1-range" type="range" min="0" max="100" value="65" class="h-6 w-full cursor-pointer accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
</div>`,
        },
        {
          name: "Value reference",
          html: `<div class="w-full max-w-sm space-y-3">
  <label for="sliders-2-range" class="block text-sm font-medium text-foreground">Image quality</label>
  <input id="sliders-2-range" type="range" min="0" max="100" value="80" class="h-6 w-full cursor-pointer accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
  <span class="rounded-md bg-accent/10 px-2 py-1 text-xs text-accent">Default: 80%</span>
</div>`,
        },
        {
          name: "Minimum and maximum",
          html: `<div class="w-full max-w-sm space-y-3">
  <label for="sliders-3-range" class="block text-sm font-medium text-foreground">Monthly budget</label>
  <input id="sliders-3-range" type="range" min="500" max="5000" step="100" value="2500" class="h-6 w-full cursor-pointer accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
  <div class="flex justify-between text-xs text-muted-foreground"><span>$500 minimum</span><span>$5,000 maximum</span></div>
</div>`,
        },
        {
          name: "Stepped with ticks",
          html: `<div class="w-full max-w-sm space-y-3">
  <label for="sliders-4-range" class="block text-sm font-medium text-foreground">Team seats</label>
  <input id="sliders-4-range" type="range" min="5" max="25" step="5" value="10" list="sliders-4-ticks" class="h-6 w-full cursor-pointer accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
  <datalist id="sliders-4-ticks"><option value="5" label="5"></option><option value="10" label="10"></option><option value="15" label="15"></option><option value="20" label="20"></option><option value="25" label="25"></option></datalist>
  <div class="flex justify-between text-xs text-muted-foreground"><span>5</span><span>10</span><span>15</span><span>20</span><span>25</span></div>
</div>`,
        },
      ],
    },
    {
      slug: "verification-code-inputs",
      name: "Verification code inputs",
      description: "Enter short verification codes in individually labeled single-character fields.",
      variants: [
        {
          name: "Four-digit code",
          html: `<fieldset class="max-w-full space-y-3">
  <legend class="text-sm font-semibold text-foreground">Enter your verification code</legend>
  <div class="flex items-center gap-1 @sm:gap-2">
    <input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" aria-label="Digit 1 of 4" autocomplete="one-time-code" placeholder="·" class="h-12 w-11 min-w-0 rounded-lg border border-input bg-background text-center text-lg font-semibold text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" aria-label="Digit 2 of 4" placeholder="·" class="h-12 w-11 min-w-0 rounded-lg border border-input bg-background text-center text-lg font-semibold text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" aria-label="Digit 3 of 4" placeholder="·" class="h-12 w-11 min-w-0 rounded-lg border border-input bg-background text-center text-lg font-semibold text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" aria-label="Digit 4 of 4" placeholder="·" class="h-12 w-11 min-w-0 rounded-lg border border-input bg-background text-center text-lg font-semibold text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
  </div>
  <p class="text-sm text-muted-foreground">We sent a code to olivia@acme.com.</p>
</fieldset>`,
        },
        {
          name: "Six-digit code",
          html: `<fieldset class="max-w-full space-y-3">
  <legend class="text-sm font-semibold text-foreground">Enter your verification code</legend>
  <div class="flex items-center gap-1 @sm:gap-2">
    <input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" aria-label="Digit 1 of 6" autocomplete="one-time-code" placeholder="·" class="h-12 w-10 min-w-0 rounded-lg border border-input bg-background text-center text-lg font-semibold text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" aria-label="Digit 2 of 6" placeholder="·" class="h-12 w-10 min-w-0 rounded-lg border border-input bg-background text-center text-lg font-semibold text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" aria-label="Digit 3 of 6" placeholder="·" class="h-12 w-10 min-w-0 rounded-lg border border-input bg-background text-center text-lg font-semibold text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" aria-label="Digit 4 of 6" placeholder="·" class="h-12 w-10 min-w-0 rounded-lg border border-input bg-background text-center text-lg font-semibold text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" aria-label="Digit 5 of 6" placeholder="·" class="h-12 w-10 min-w-0 rounded-lg border border-input bg-background text-center text-lg font-semibold text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" aria-label="Digit 6 of 6" placeholder="·" class="h-12 w-10 min-w-0 rounded-lg border border-input bg-background text-center text-lg font-semibold text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
  </div>
  <p class="text-sm text-muted-foreground">We sent a code to olivia@acme.com.</p>
</fieldset>`,
        },
        {
          name: "Separated groups",
          html: `<fieldset class="max-w-full space-y-3">
  <legend class="text-sm font-semibold text-foreground">Enter your verification code</legend>
  <div class="flex items-center gap-1 @sm:gap-2">
    <input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" aria-label="Digit 1 of 6" autocomplete="one-time-code" placeholder="·" class="h-12 w-10 min-w-0 rounded-lg border border-input bg-background text-center text-lg font-semibold text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" aria-label="Digit 2 of 6" placeholder="·" class="h-12 w-10 min-w-0 rounded-lg border border-input bg-background text-center text-lg font-semibold text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" aria-label="Digit 3 of 6" placeholder="·" class="h-12 w-10 min-w-0 rounded-lg border border-input bg-background text-center text-lg font-semibold text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <span aria-hidden="true" class="text-muted-foreground">−</span>
    <input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" aria-label="Digit 4 of 6" placeholder="·" class="h-12 w-10 min-w-0 rounded-lg border border-input bg-background text-center text-lg font-semibold text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" aria-label="Digit 5 of 6" placeholder="·" class="h-12 w-10 min-w-0 rounded-lg border border-input bg-background text-center text-lg font-semibold text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" aria-label="Digit 6 of 6" placeholder="·" class="h-12 w-10 min-w-0 rounded-lg border border-input bg-background text-center text-lg font-semibold text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
  </div>
  <p class="text-sm text-muted-foreground">We sent a code to olivia@acme.com.</p>
</fieldset>`,
        },
        {
          name: "Compact filled state",
          html: `<fieldset class="max-w-full space-y-3">
  <legend class="text-sm font-semibold text-foreground">Enter your verification code</legend>
  <div class="flex items-center gap-1 @sm:gap-2">
    <input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" aria-label="Digit 1 of 4" autocomplete="one-time-code" value="4" class="h-10 w-9 min-w-0 rounded-lg border border-input bg-background text-center text-lg font-semibold text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" aria-label="Digit 2 of 4" value="8" class="h-10 w-9 min-w-0 rounded-lg border border-input bg-background text-center text-lg font-semibold text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" aria-label="Digit 3 of 4" value="2" class="h-10 w-9 min-w-0 rounded-lg border border-input bg-background text-center text-lg font-semibold text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
    <input type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" aria-label="Digit 4 of 4" value="6" class="h-10 w-9 min-w-0 rounded-lg border border-input bg-background text-center text-lg font-semibold text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
  </div>
  <p class="text-sm text-muted-foreground">We sent a code to olivia@acme.com.</p>
</fieldset>`,
        },
      ],
    },
    {
      slug: "dropdowns",
      name: "Dropdowns",
      description: "Expose secondary account and workspace actions through native disclosure menus.",
      variants: [
        {
          name: "Account menu",
          html: `<details open class="w-72 max-w-full">
  <summary class="flex cursor-pointer list-none items-center justify-between gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground shadow-sm shadow-foreground/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
    Olivia Rhye
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  </summary>
  <div class="mt-2 rounded-xl border border-border bg-card p-1 shadow-lg shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
    <div class="flex items-center gap-3 border-b border-border px-3 py-3">
      <span class="flex size-9 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent">OR</span>
      <div class="space-y-1">
        <p class="text-sm font-semibold text-foreground">Olivia Rhye</p>
        <p class="text-xs text-muted-foreground">olivia@acme.com</p>
      </div>
    </div>
    <button type="button" class="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
      </svg>
      <span class="flex-1">View profile</span>
    </button>
    <button type="button" class="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
        <path d="M4 7h16M4 17h16" />
        <circle cx="8" cy="7" r="3" />
        <circle cx="16" cy="17" r="3" />
      </svg>
      <span class="flex-1">Account settings</span>
    </button>
  </div>
</details>`,
        },
        {
          name: "Icons and shortcuts",
          html: `<details open class="w-72 max-w-full">
  <summary class="flex cursor-pointer list-none items-center justify-between gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground shadow-sm shadow-foreground/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
    Workspace actions
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  </summary>
  <div class="mt-2 rounded-xl border border-border bg-card p-1 shadow-lg shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
    <button type="button" class="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
      </svg>
      <span class="flex-1">Profile</span>
      <kbd class="text-xs text-muted-foreground">⌘P</kbd>
    </button>
    <button type="button" class="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
        <path d="M4 7h16M4 17h16" />
        <circle cx="8" cy="7" r="3" />
        <circle cx="16" cy="17" r="3" />
      </svg>
      <span class="flex-1">Settings</span>
      <kbd class="text-xs text-muted-foreground">⌘,</kbd>
    </button>
    <button type="button" class="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M2 10h20m-15 5h3" />
      </svg>
      <span class="flex-1">Billing</span>
      <kbd class="text-xs text-muted-foreground">⌘B</kbd>
    </button>
  </div>
</details>`,
        },
        {
          name: "Dividers and destructive action",
          html: `<details open class="w-72 max-w-full">
  <summary class="flex cursor-pointer list-none items-center justify-between gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground shadow-sm shadow-foreground/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
    Workspace actions
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  </summary>
  <div class="mt-2 rounded-xl border border-border bg-card p-1 shadow-lg shadow-foreground/5 ring-1 ring-inset ring-foreground/5">
    <button type="button" class="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
        <path d="M4 7h16M4 17h16" />
        <circle cx="8" cy="7" r="3" />
        <circle cx="16" cy="17" r="3" />
      </svg>
      <span class="flex-1">Workspace settings</span>
    </button>
    <button type="button" class="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16h16V8Zm0 0v6h6M8 13h8m-8 4h6" />
      </svg>
      <span class="flex-1">Export files</span>
    </button>
    <hr class="my-1 border-border" />
    <button type="button" class="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm text-danger hover:bg-danger/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
        <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7" />
      </svg>
      <span class="flex-1">Delete workspace</span>
    </button>
  </div>
</details>`,
        },
      ],
    },
    {
      slug: "file-uploaders",
      name: "File uploaders",
      description: "Add documents through native file inputs and review illustrative upload progress.",
      variants: [
        {
          name: "Drop zone",
          html: `<div class="w-full max-w-sm space-y-3">
  <label class="relative flex cursor-pointer flex-col items-center gap-3 rounded-xl border border-dashed border-strong bg-card px-6 py-8 text-center shadow-sm shadow-foreground/5 hover:bg-subtle focus-within:ring-2 focus-within:ring-ring">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-6 text-accent" aria-hidden="true">
      <path d="M12 16V3m-5 5 5-5 5 5M3 16v5h18v-5" />
    </svg>
    <span class="text-sm font-semibold text-foreground">Choose files or drag them here</span>
    <span class="text-xs text-muted-foreground">PDF, PNG or JPG · Up to 10 MB</span>
    <input type="file" multiple accept=".pdf,.png,.jpg,.jpeg" aria-label="Upload project files" class="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
  </label>
</div>`,
        },
        {
          name: "Upload progress list",
          html: `<div class="w-full max-w-sm space-y-3">
  <h3 class="text-sm font-semibold text-foreground">Recent uploads</h3>
  <div class="space-y-3 rounded-xl border border-border bg-card p-4">
    <div class="flex items-center gap-3">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5 text-accent" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16h16V8Zm0 0v6h6M8 13h8m-8 4h6" />
      </svg>
      <span class="flex-1 text-sm font-medium text-foreground">Brand guidelines.pdf</span>
      <span class="text-xs text-muted-foreground">72%</span>
    </div>
    <progress value="72" max="100" aria-label="Upload progress for Brand guidelines.pdf" class="h-2 w-full overflow-hidden rounded-full accent-accent"></progress>
  </div>
  <div class="space-y-3 rounded-xl border border-border bg-card p-4">
    <div class="flex items-center gap-3">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5 text-accent" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16h16V8Zm0 0v6h6M8 13h8m-8 4h6" />
      </svg>
      <span class="flex-1 text-sm font-medium text-foreground">Product overview.pdf</span>
      <span class="text-xs text-muted-foreground">100%</span>
    </div>
    <progress value="100" max="100" aria-label="Upload progress for Product overview.pdf" class="h-2 w-full overflow-hidden rounded-full accent-accent"></progress>
  </div>
</div>`,
        },
        {
          name: "Compact file button",
          html: `<div class="w-full max-w-sm space-y-3">
  <label class="relative inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground shadow-sm shadow-foreground/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-px motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-within:ring-2 focus-within:ring-ring">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true">
      <path d="M12 16V3m-5 5 5-5 5 5M3 16v5h18v-5" />
    </svg>
    Attach document
    <input type="file" accept=".pdf,.doc,.docx" aria-label="Attach document" class="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
  </label>
  <p class="text-sm text-muted-foreground">PDF or Word document, up to 10 MB.</p>
</div>`,
        },
      ],
    },
    {
      slug: "date-pickers",
      name: "Date pickers",
      description: "Choose project dates with native date fields and static calendar layout examples.",
      variants: [
        {
          name: "Static range calendar",
          html: `<div class="w-full max-w-sm rounded-xl border border-border bg-card p-4 shadow-sm shadow-foreground/5">
  <h3 class="mb-3 text-center text-sm font-semibold text-foreground">June 2026</h3>
  <div class="grid grid-cols-7 gap-1">
    <span class="py-2 text-center text-xs text-muted-foreground">Mo</span>
    <span class="py-2 text-center text-xs text-muted-foreground">Tu</span>
    <span class="py-2 text-center text-xs text-muted-foreground">We</span>
    <span class="py-2 text-center text-xs text-muted-foreground">Th</span>
    <span class="py-2 text-center text-xs text-muted-foreground">Fr</span>
    <span class="py-2 text-center text-xs text-muted-foreground">Sa</span>
    <span class="py-2 text-center text-xs text-muted-foreground">Su</span>
    <button type="button" aria-label="June 1, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">1</button>
    <button type="button" aria-label="June 2, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">2</button>
    <button type="button" aria-label="June 3, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">3</button>
    <button type="button" aria-label="June 4, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">4</button>
    <button type="button" aria-label="June 5, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">5</button>
    <button type="button" aria-label="June 6, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">6</button>
    <button type="button" aria-label="June 7, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">7</button>
    <button type="button" aria-label="June 8, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">8</button>
    <button type="button" aria-label="June 9, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">9</button>
    <button type="button" aria-label="June 10, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">10</button>
    <button type="button" aria-label="June 11, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">11</button>
    <button type="button" aria-label="June 12, 2026" aria-pressed="true" class="flex aspect-square items-center justify-center rounded-lg text-sm bg-accent text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">12</button>
    <button type="button" aria-label="June 13, 2026" aria-pressed="true" class="flex aspect-square items-center justify-center rounded-lg text-sm bg-accent text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">13</button>
    <button type="button" aria-label="June 14, 2026" aria-pressed="true" class="flex aspect-square items-center justify-center rounded-lg text-sm bg-accent text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">14</button>
    <button type="button" aria-label="June 15, 2026" aria-pressed="true" class="flex aspect-square items-center justify-center rounded-lg text-sm bg-accent text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">15</button>
    <button type="button" aria-label="June 16, 2026" aria-pressed="true" class="flex aspect-square items-center justify-center rounded-lg text-sm bg-accent text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">16</button>
    <button type="button" aria-label="June 17, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">17</button>
    <button type="button" aria-label="June 18, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">18</button>
    <button type="button" aria-label="June 19, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">19</button>
    <button type="button" aria-label="June 20, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">20</button>
    <button type="button" aria-label="June 21, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">21</button>
    <button type="button" aria-label="June 22, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">22</button>
    <button type="button" aria-label="June 23, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">23</button>
    <button type="button" aria-label="June 24, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">24</button>
    <button type="button" aria-label="June 25, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">25</button>
    <button type="button" aria-label="June 26, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">26</button>
    <button type="button" aria-label="June 27, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">27</button>
    <button type="button" aria-label="June 28, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">28</button>
    <button type="button" aria-label="June 29, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">29</button>
    <button type="button" aria-label="June 30, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">30</button>
  </div>
  <p class="text-sm text-muted-foreground">June 12–16 · 5 days selected</p>
</div>`,
        },
        {
          name: "Single date calendar",
          html: `<div class="w-full max-w-sm rounded-xl border border-border bg-card p-4 shadow-sm shadow-foreground/5">
  <h3 class="mb-3 text-center text-sm font-semibold text-foreground">June 2026</h3>
  <div class="grid grid-cols-7 gap-1">
    <span class="py-2 text-center text-xs text-muted-foreground">Mo</span>
    <span class="py-2 text-center text-xs text-muted-foreground">Tu</span>
    <span class="py-2 text-center text-xs text-muted-foreground">We</span>
    <span class="py-2 text-center text-xs text-muted-foreground">Th</span>
    <span class="py-2 text-center text-xs text-muted-foreground">Fr</span>
    <span class="py-2 text-center text-xs text-muted-foreground">Sa</span>
    <span class="py-2 text-center text-xs text-muted-foreground">Su</span>
    <button type="button" aria-label="June 1, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">1</button>
    <button type="button" aria-label="June 2, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">2</button>
    <button type="button" aria-label="June 3, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">3</button>
    <button type="button" aria-label="June 4, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">4</button>
    <button type="button" aria-label="June 5, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">5</button>
    <button type="button" aria-label="June 6, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">6</button>
    <button type="button" aria-label="June 7, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">7</button>
    <button type="button" aria-label="June 8, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">8</button>
    <button type="button" aria-label="June 9, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">9</button>
    <button type="button" aria-label="June 10, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">10</button>
    <button type="button" aria-label="June 11, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">11</button>
    <button type="button" aria-label="June 12, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">12</button>
    <button type="button" aria-label="June 13, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">13</button>
    <button type="button" aria-label="June 14, 2026" aria-pressed="true" class="flex aspect-square items-center justify-center rounded-lg text-sm bg-accent text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">14</button>
    <button type="button" aria-label="June 15, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">15</button>
    <button type="button" aria-label="June 16, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">16</button>
    <button type="button" aria-label="June 17, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">17</button>
    <button type="button" aria-label="June 18, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">18</button>
    <button type="button" aria-label="June 19, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">19</button>
    <button type="button" aria-label="June 20, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">20</button>
    <button type="button" aria-label="June 21, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">21</button>
    <button type="button" aria-label="June 22, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">22</button>
    <button type="button" aria-label="June 23, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">23</button>
    <button type="button" aria-label="June 24, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">24</button>
    <button type="button" aria-label="June 25, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">25</button>
    <button type="button" aria-label="June 26, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">26</button>
    <button type="button" aria-label="June 27, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">27</button>
    <button type="button" aria-label="June 28, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">28</button>
    <button type="button" aria-label="June 29, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">29</button>
    <button type="button" aria-label="June 30, 2026" aria-pressed="false" class="flex aspect-square items-center justify-center rounded-lg text-sm text-foreground hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">30</button>
  </div>
  <p class="text-sm text-muted-foreground">June 14 selected</p>
</div>`,
        },
        {
          name: "Date input with calendar icon",
          html: `<div class="w-full max-w-sm space-y-3">
  <label for="date-pickers-3-date" class="block text-sm font-medium text-foreground">Start date</label>
  <div class="relative">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="pointer-events-none absolute left-3 top-3 size-4 text-muted-foreground" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 11h18" />
    </svg>
    <input id="date-pickers-3-date" type="date" value="2026-06-14" aria-describedby="date-pickers-3-hint" class="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background pl-10" />
  </div>
  <p id="date-pickers-3-hint" class="text-sm text-muted-foreground">Choose when the project should begin.</p>
</div>`,
        },
      ],
    },
    {
      slug: "color-pickers",
      name: "Color pickers",
      description: "Choose a semantic color swatch or enter a custom hexadecimal value.",
      variants: [
        {
          name: "Swatch radio grid",
          html: `<div class="w-full max-w-sm space-y-3">
  <fieldset class="space-y-3">
    <legend class="mb-3 text-sm font-medium text-foreground">Accent color</legend>
    <div class="flex flex-wrap gap-3">
      <label class="relative cursor-pointer">
        <input type="radio" name="color-pickers-1-color" value="accent" aria-label="Accent color" checked class="peer sr-only" />
        <span class="block size-10 rounded-lg bg-accent ring-offset-2 ring-offset-background peer-checked:ring-2 peer-checked:ring-ring peer-focus-visible:outline-2 peer-focus-visible:outline-ring"></span>
      </label>
      <label class="relative cursor-pointer">
        <input type="radio" name="color-pickers-1-color" value="primary" aria-label="Primary color"  class="peer sr-only" />
        <span class="block size-10 rounded-lg bg-primary ring-offset-2 ring-offset-background peer-checked:ring-2 peer-checked:ring-ring peer-focus-visible:outline-2 peer-focus-visible:outline-ring"></span>
      </label>
      <label class="relative cursor-pointer">
        <input type="radio" name="color-pickers-1-color" value="success" aria-label="Success color"  class="peer sr-only" />
        <span class="block size-10 rounded-lg bg-success ring-offset-2 ring-offset-background peer-checked:ring-2 peer-checked:ring-ring peer-focus-visible:outline-2 peer-focus-visible:outline-ring"></span>
      </label>
      <label class="relative cursor-pointer">
        <input type="radio" name="color-pickers-1-color" value="warning" aria-label="Warning color"  class="peer sr-only" />
        <span class="block size-10 rounded-lg bg-warning ring-offset-2 ring-offset-background peer-checked:ring-2 peer-checked:ring-ring peer-focus-visible:outline-2 peer-focus-visible:outline-ring"></span>
      </label>
      <label class="relative cursor-pointer">
        <input type="radio" name="color-pickers-1-color" value="danger" aria-label="Danger color"  class="peer sr-only" />
        <span class="block size-10 rounded-lg bg-danger ring-offset-2 ring-offset-background peer-checked:ring-2 peer-checked:ring-ring peer-focus-visible:outline-2 peer-focus-visible:outline-ring"></span>
      </label>
      <label class="relative cursor-pointer">
        <input type="radio" name="color-pickers-1-color" value="foreground" aria-label="Foreground color"  class="peer sr-only" />
        <span class="block size-10 rounded-lg bg-foreground ring-offset-2 ring-offset-background peer-checked:ring-2 peer-checked:ring-ring peer-focus-visible:outline-2 peer-focus-visible:outline-ring"></span>
      </label>
    </div>
  </fieldset>
</div>`,
        },
        {
          name: "Swatches and hex input",
          html: `<div class="w-full max-w-sm space-y-3">
  <fieldset class="space-y-3">
    <legend class="mb-3 text-sm font-medium text-foreground">Accent color</legend>
    <div class="flex flex-wrap gap-3">
      <label class="relative cursor-pointer">
        <input type="radio" name="color-pickers-2-color" value="accent" aria-label="Accent color" checked class="peer sr-only" />
        <span class="block size-10 rounded-lg bg-accent ring-offset-2 ring-offset-background peer-checked:ring-2 peer-checked:ring-ring peer-focus-visible:outline-2 peer-focus-visible:outline-ring"></span>
      </label>
      <label class="relative cursor-pointer">
        <input type="radio" name="color-pickers-2-color" value="primary" aria-label="Primary color"  class="peer sr-only" />
        <span class="block size-10 rounded-lg bg-primary ring-offset-2 ring-offset-background peer-checked:ring-2 peer-checked:ring-ring peer-focus-visible:outline-2 peer-focus-visible:outline-ring"></span>
      </label>
      <label class="relative cursor-pointer">
        <input type="radio" name="color-pickers-2-color" value="success" aria-label="Success color"  class="peer sr-only" />
        <span class="block size-10 rounded-lg bg-success ring-offset-2 ring-offset-background peer-checked:ring-2 peer-checked:ring-ring peer-focus-visible:outline-2 peer-focus-visible:outline-ring"></span>
      </label>
      <label class="relative cursor-pointer">
        <input type="radio" name="color-pickers-2-color" value="warning" aria-label="Warning color"  class="peer sr-only" />
        <span class="block size-10 rounded-lg bg-warning ring-offset-2 ring-offset-background peer-checked:ring-2 peer-checked:ring-ring peer-focus-visible:outline-2 peer-focus-visible:outline-ring"></span>
      </label>
      <label class="relative cursor-pointer">
        <input type="radio" name="color-pickers-2-color" value="danger" aria-label="Danger color"  class="peer sr-only" />
        <span class="block size-10 rounded-lg bg-danger ring-offset-2 ring-offset-background peer-checked:ring-2 peer-checked:ring-ring peer-focus-visible:outline-2 peer-focus-visible:outline-ring"></span>
      </label>
      <label class="relative cursor-pointer">
        <input type="radio" name="color-pickers-2-color" value="foreground" aria-label="Foreground color"  class="peer sr-only" />
        <span class="block size-10 rounded-lg bg-foreground ring-offset-2 ring-offset-background peer-checked:ring-2 peer-checked:ring-ring peer-focus-visible:outline-2 peer-focus-visible:outline-ring"></span>
      </label>
    </div>
  </fieldset>
  <label for="color-pickers-2-hex" class="block text-sm font-medium text-foreground">Custom hex value</label>
  <input id="color-pickers-2-hex" type="text" placeholder="#A1B2C3" pattern="#[0-9a-fA-F][0-9a-fA-F][0-9a-fA-F][0-9a-fA-F][0-9a-fA-F][0-9a-fA-F]" maxlength="7" aria-describedby="color-pickers-2-hint" class="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
  <p id="color-pickers-2-hint" class="text-sm text-muted-foreground">Enter a six-digit hex color, including #.</p>
</div>`,
        },
        {
          name: "Compact palette",
          html: `<div class="w-full max-w-sm space-y-3">
  <fieldset class="space-y-3">
    <legend class="mb-3 text-sm font-medium text-foreground">Accent color</legend>
    <div class="flex flex-wrap gap-3">
      <label class="relative cursor-pointer">
        <input type="radio" name="color-pickers-3-color" value="accent" aria-label="Accent color" checked class="peer sr-only" />
        <span class="block size-7 rounded-lg bg-accent ring-offset-2 ring-offset-background peer-checked:ring-2 peer-checked:ring-ring peer-focus-visible:outline-2 peer-focus-visible:outline-ring"></span>
      </label>
      <label class="relative cursor-pointer">
        <input type="radio" name="color-pickers-3-color" value="primary" aria-label="Primary color"  class="peer sr-only" />
        <span class="block size-7 rounded-lg bg-primary ring-offset-2 ring-offset-background peer-checked:ring-2 peer-checked:ring-ring peer-focus-visible:outline-2 peer-focus-visible:outline-ring"></span>
      </label>
      <label class="relative cursor-pointer">
        <input type="radio" name="color-pickers-3-color" value="success" aria-label="Success color"  class="peer sr-only" />
        <span class="block size-7 rounded-lg bg-success ring-offset-2 ring-offset-background peer-checked:ring-2 peer-checked:ring-ring peer-focus-visible:outline-2 peer-focus-visible:outline-ring"></span>
      </label>
      <label class="relative cursor-pointer">
        <input type="radio" name="color-pickers-3-color" value="warning" aria-label="Warning color"  class="peer sr-only" />
        <span class="block size-7 rounded-lg bg-warning ring-offset-2 ring-offset-background peer-checked:ring-2 peer-checked:ring-ring peer-focus-visible:outline-2 peer-focus-visible:outline-ring"></span>
      </label>
      <label class="relative cursor-pointer">
        <input type="radio" name="color-pickers-3-color" value="danger" aria-label="Danger color"  class="peer sr-only" />
        <span class="block size-7 rounded-lg bg-danger ring-offset-2 ring-offset-background peer-checked:ring-2 peer-checked:ring-ring peer-focus-visible:outline-2 peer-focus-visible:outline-ring"></span>
      </label>
      <label class="relative cursor-pointer">
        <input type="radio" name="color-pickers-3-color" value="foreground" aria-label="Foreground color"  class="peer sr-only" />
        <span class="block size-7 rounded-lg bg-foreground ring-offset-2 ring-offset-background peer-checked:ring-2 peer-checked:ring-ring peer-focus-visible:outline-2 peer-focus-visible:outline-ring"></span>
      </label>
    </div>
  </fieldset>
  <label for="color-pickers-3-hex" class="block text-sm font-medium text-foreground">Custom hex value</label>
  <input id="color-pickers-3-hex" type="text" placeholder="#A1B2C3" pattern="#[0-9a-fA-F][0-9a-fA-F][0-9a-fA-F][0-9a-fA-F][0-9a-fA-F][0-9a-fA-F]" maxlength="7" aria-describedby="color-pickers-3-hint" class="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
  <p id="color-pickers-3-hint" class="text-sm text-muted-foreground">Enter a six-digit hex color, including #.</p>
</div>`,
        },
      ],
    },
  ],
};
