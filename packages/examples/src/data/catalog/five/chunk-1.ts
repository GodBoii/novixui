import type { CatalogVariant } from "../types";

export const FIVE_1: Record<string, CatalogVariant[]> = {
  "avatars": [
    {
      "name": "Profile initials",
      "html": "<div class=\"inline-flex items-center gap-3 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]\"><span class=\"flex size-12 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent\">MK</span><span><span class=\"block text-sm font-semibold\">Maya Kim</span><span class=\"text-xs text-muted-foreground\">Product designer</span></span></div>"
    },
    {
      "name": "Online teammate",
      "html": "<div class=\"inline-flex items-center gap-3 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]\"><span class=\"relative flex size-12 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary\">JR<span class=\"absolute bottom-0 right-0 size-3 rounded-full border-2 border-surface bg-success\"></span></span><span class=\"text-sm font-medium\">Jordan Rivera <span class=\"text-xs text-muted-foreground\">· active</span></span></div>"
    },
    {
      "name": "Compact account tile",
      "html": "<div class=\"inline-flex items-center gap-3 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]\"><span class=\"flex size-9 items-center justify-center rounded-lg bg-warning/10 text-xs font-bold text-warning\">AC</span><span class=\"text-sm font-medium\">Atlas Creative</span></div>"
    },
    {
      "name": "Avatar with role",
      "html": "<div class=\"inline-flex items-center gap-3 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]\"><span class=\"flex size-12 items-center justify-center rounded-2xl bg-success/10 text-sm font-semibold text-success\">TW</span><span><span class=\"block text-sm font-semibold\">Taylor Wong</span><span class=\"text-xs text-muted-foreground\">Workspace owner</span></span></div>"
    },
    {
      "name": "Guest identity",
      "html": "<div class=\"inline-flex items-center gap-3 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]\"><span class=\"flex size-10 items-center justify-center rounded-full border border-border-strong bg-muted text-xs font-semibold text-muted-foreground\">GS</span><span><span class=\"block text-sm font-semibold\">Guest reviewer</span><span class=\"text-xs text-muted-foreground\">Expires in 3 days</span></span></div>"
    }
  ],
  "badges": [
    {
      "name": "Release status",
      "html": "<span class=\"inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold bg-success/10 text-success\">Ready to ship</span>"
    },
    {
      "name": "Priority marker",
      "html": "<span class=\"inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold bg-destructive/10 text-destructive\">High priority</span>"
    },
    {
      "name": "Billing label",
      "html": "<span class=\"inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold bg-primary/10 text-primary\">Annual plan</span>"
    },
    {
      "name": "Draft state",
      "html": "<span class=\"inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold bg-muted text-muted-foreground\">Draft</span>"
    },
    {
      "name": "Capacity notice",
      "html": "<span class=\"inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold bg-warning/10 text-warning\">Near capacity</span>"
    }
  ],
  "badge-groups": [
    {
      "name": "Deployment summary",
      "html": "<div class=\"inline-flex items-center gap-3 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]\"><span class=\"inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold bg-success/10 text-success\">Production</span><span class=\"text-sm\">Deployment complete</span><span class=\"text-xs text-muted-foreground\">2 min ago</span></div>"
    },
    {
      "name": "Issue metadata",
      "html": "<div class=\"inline-flex items-center gap-3 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]\"><span class=\"inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold bg-destructive/10 text-destructive\">Bug</span><span class=\"inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold bg-warning/10 text-warning\">P1</span><span class=\"text-sm\">Checkout flow</span></div>"
    },
    {
      "name": "Plan feature list",
      "html": "<div class=\"inline-flex items-center gap-3 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]\"><span class=\"inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold bg-primary/10 text-primary\">Pro</span><span class=\"text-sm\">Unlimited projects</span><span class=\"inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold bg-success/10 text-success\">Included</span></div>"
    },
    {
      "name": "Content taxonomy",
      "html": "<div class=\"inline-flex items-center gap-3 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]\"><span class=\"inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold bg-accent/10 text-accent\">Research</span><span class=\"inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold bg-muted text-muted-foreground\">Customer insight</span></div>"
    },
    {
      "name": "Team availability",
      "html": "<div class=\"inline-flex items-center gap-3 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]\"><span class=\"inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold bg-accent/10 text-accent\">Design</span><span class=\"inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold bg-success/10 text-success\">4 available</span></div>"
    }
  ],
  "buttons": [
    {
      "name": "Save changes",
      "html": "<button type=\"button\" class=\"inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold bg-primary text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0\">Save changes</button>"
    },
    {
      "name": "Quiet action",
      "html": "<button type=\"button\" class=\"inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold border border-border bg-surface text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0\">View activity</button>"
    },
    {
      "name": "Warning action",
      "html": "<button type=\"button\" class=\"inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold bg-warning text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0\">Pause campaign</button>"
    },
    {
      "name": "Success action",
      "html": "<button type=\"button\" class=\"inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold bg-success text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0\">Publish update</button>"
    },
    {
      "name": "Destructive action",
      "html": "<button type=\"button\" class=\"inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold bg-destructive text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0\">Archive project</button>"
    }
  ],
  "button-groups": [
    {
      "name": "Editor controls",
      "html": "<div class=\"inline-flex rounded-lg border border-border bg-surface p-1\"><button type=\"button\" class=\"inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold bg-primary text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0\">Write</button><button type=\"button\" class=\"inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold bg-surface text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0\">Preview</button></div>"
    },
    {
      "name": "Form actions",
      "html": "<div class=\"flex items-center gap-2\"><button type=\"button\" class=\"inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold border border-border bg-surface text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0\">Cancel</button><button type=\"button\" class=\"inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold bg-primary text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0\">Create workspace</button></div>"
    },
    {
      "name": "Pagination controls",
      "html": "<div class=\"inline-flex items-center gap-2\"><button type=\"button\" class=\"inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold border border-border bg-surface text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0\">Previous</button><button type=\"button\" class=\"inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold bg-primary text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0\">Next</button></div>"
    },
    {
      "name": "View selector",
      "html": "<div class=\"inline-flex rounded-xl border border-border bg-surface p-1\"><button type=\"button\" class=\"inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold bg-primary text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0\">Board</button><button type=\"button\" class=\"inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold bg-surface text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0\">List</button></div>"
    },
    {
      "name": "Decision actions",
      "html": "<div class=\"flex items-center gap-3\"><button type=\"button\" class=\"inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold border border-border bg-surface text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0\">Keep editing</button><button type=\"button\" class=\"inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold bg-destructive text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0\">Discard</button></div>"
    }
  ],
  "featured-icons": [
    {
      "name": "Analytics shortcut",
      "html": "<div class=\"inline-flex items-center gap-3 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]\"><span class=\"flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" aria-hidden=\"true\" class=\"size-6\"><path d=\"M4 19V5m0 14h16M8 15l3-4 3 2 5-7\"/></svg></span><span class=\"text-sm font-semibold\">Analytics</span></div>"
    },
    {
      "name": "Inbox shortcut",
      "html": "<div class=\"inline-flex items-center gap-3 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]\"><span class=\"flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" aria-hidden=\"true\" class=\"size-6\"><path d=\"M4 5h16v14H4zM4 14h5l2 2h2l2-2h5\"/></svg></span><span class=\"text-sm font-semibold\">Shared inbox</span></div>"
    },
    {
      "name": "Security feature",
      "html": "<div class=\"inline-flex items-center gap-3 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]\"><span class=\"flex size-12 items-center justify-center rounded-xl bg-success/10 text-success\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" aria-hidden=\"true\" class=\"size-6\"><path d=\"M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6zM9 12l2 2 4-4\"/></svg></span><span class=\"text-sm font-semibold\">Protected by default</span></div>"
    },
    {
      "name": "Support feature",
      "html": "<div class=\"inline-flex items-center gap-3 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]\"><span class=\"flex size-12 items-center justify-center rounded-xl bg-warning/10 text-warning\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" aria-hidden=\"true\" class=\"size-6\"><path d=\"M4 13v-2a8 8 0 0 1 16 0v2M4 13h3v6H5a1 1 0 0 1-1-1zm16 0h-3v6h2a1 1 0 0 0 1-1zM17 19c-1 1-2 1-4 1\"/></svg></span><span class=\"text-sm font-semibold\">Help when you need it</span></div>"
    },
    {
      "name": "Team feature",
      "html": "<div class=\"inline-flex items-center gap-3 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-surface p-4 text-foreground shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-foreground)_4%,transparent),0_12px_28px_-16px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)]\"><span class=\"flex size-12 items-center justify-center rounded-xl bg-muted text-foreground\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" aria-hidden=\"true\" class=\"size-6\"><path d=\"M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m6-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm6-7a4 4 0 0 1 0 7m2 4a4 4 0 0 1 2 4v2\"/></svg></span><span class=\"text-sm font-semibold\">Built for teams</span></div>"
    }
  ],
  "tags": [
    {
      "name": "Removable filter",
      "html": "<label class=\"inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-foreground\"><input type=\"checkbox\" checked class=\"accent-primary\"><span>Assigned to me</span></label>"
    },
    {
      "name": "Search keyword",
      "html": "<span class=\"rounded-md bg-muted px-2 py-1 font-mono text-xs text-foreground\">quarterly-review</span>"
    },
    {
      "name": "Topic token",
      "html": "<span class=\"inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold bg-accent/10 text-accent\">Customer success</span>"
    },
    {
      "name": "Selected category",
      "html": "<span class=\"inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold bg-primary/10 text-primary\">Design systems</span>"
    },
    {
      "name": "Team label",
      "html": "<span class=\"inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold bg-success/10 text-success\">Growth team</span>"
    }
  ],
  "progress-indicators": [
    {
      "name": "Onboarding completion",
      "html": "<div class=\"w-64 space-y-2 text-foreground\"><div class=\"flex justify-between text-sm\"><span>Workspace setup</span><span class=\"font-medium\">3 of 5</span></div><div role=\"progressbar\" aria-label=\"Workspace setup\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"60\" class=\"h-2 overflow-hidden rounded-full bg-muted\"><div class=\"h-full w-3/5 rounded-full bg-primary\"></div></div></div>"
    },
    {
      "name": "Upload in progress",
      "html": "<div class=\"w-64 space-y-2 text-foreground\"><div class=\"flex justify-between text-sm\"><span>Uploading assets</span><span class=\"text-muted-foreground\">72%</span></div><div role=\"progressbar\" aria-label=\"Uploading assets\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"72\" class=\"h-2 rounded-full bg-muted\"><div class=\"h-full w-[72%] rounded-full bg-accent\"></div></div></div>"
    },
    {
      "name": "Goal achieved",
      "html": "<div class=\"w-64 space-y-2 text-foreground\"><div class=\"flex justify-between text-sm\"><span>Monthly target</span><span>100%</span></div><div role=\"progressbar\" aria-label=\"Monthly target\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"100\" class=\"h-2 rounded-full bg-muted\"><div class=\"h-full w-full rounded-full bg-success\"></div></div></div>"
    },
    {
      "name": "Storage usage",
      "html": "<div class=\"w-64 space-y-2 text-foreground\"><div class=\"flex justify-between text-sm\"><span>Storage used</span><span>8.4 of 10 GB</span></div><div role=\"progressbar\" aria-label=\"Storage used\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"84\" class=\"h-2 rounded-full bg-muted\"><div class=\"h-full w-[84%] rounded-full bg-warning\"></div></div></div>"
    },
    {
      "name": "Review completion",
      "html": "<div class=\"w-64 space-y-2 text-foreground\"><div class=\"flex justify-between text-sm\"><span>Design review</span><span>40%</span></div><div role=\"progressbar\" aria-label=\"Design review\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"40\" class=\"h-2 rounded-full bg-muted\"><div class=\"h-full w-2/5 rounded-full bg-primary\"></div></div></div>"
    }
  ],
  "rating-stars": [
    {
      "name": "Editorial score",
      "html": "<div role=\"img\" aria-label=\"4.8 out of 5\" class=\"flex items-center gap-1 text-warning\"><span aria-hidden=\"true\">★</span><span aria-hidden=\"true\">★</span><span aria-hidden=\"true\">★</span><span aria-hidden=\"true\">★</span><span aria-hidden=\"true\">★</span><span class=\"ml-2 text-sm font-medium text-foreground\">4.8 out of 5</span></div>"
    },
    {
      "name": "Customer satisfaction",
      "html": "<div role=\"img\" aria-label=\"4.6 average rating\" class=\"flex items-center gap-1 text-warning\"><span aria-hidden=\"true\">★</span><span aria-hidden=\"true\">★</span><span aria-hidden=\"true\">★</span><span aria-hidden=\"true\">★</span><span aria-hidden=\"true\">★</span><span class=\"ml-2 text-sm font-medium text-foreground\">4.6 average rating</span></div>"
    },
    {
      "name": "Product review",
      "html": "<div role=\"img\" aria-label=\"4.9 from 128 reviews\" class=\"flex items-center gap-1 text-warning\"><span aria-hidden=\"true\">★</span><span aria-hidden=\"true\">★</span><span aria-hidden=\"true\">★</span><span aria-hidden=\"true\">★</span><span aria-hidden=\"true\">★</span><span class=\"ml-2 text-sm font-medium text-foreground\">4.9 from 128 reviews</span></div>"
    },
    {
      "name": "Service rating",
      "html": "<div role=\"img\" aria-label=\"4.7 team rating\" class=\"flex items-center gap-1 text-warning\"><span aria-hidden=\"true\">★</span><span aria-hidden=\"true\">★</span><span aria-hidden=\"true\">★</span><span aria-hidden=\"true\">★</span><span aria-hidden=\"true\">★</span><span class=\"ml-2 text-sm font-medium text-foreground\">4.7 team rating</span></div>"
    },
    {
      "name": "App store score",
      "html": "<div role=\"img\" aria-label=\"4.8 app rating\" class=\"flex items-center gap-1 text-warning\"><span aria-hidden=\"true\">★</span><span aria-hidden=\"true\">★</span><span aria-hidden=\"true\">★</span><span aria-hidden=\"true\">★</span><span aria-hidden=\"true\">★</span><span class=\"ml-2 text-sm font-medium text-foreground\">4.8 app rating</span></div>"
    }
  ],
  "social-buttons": [
    {
      "name": "Continue with Google",
      "html": "<button type=\"button\" aria-label=\"Continue with Google\" class=\"inline-flex items-center justify-center gap-3 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0\"><span aria-hidden=\"true\" class=\"flex size-6 items-center justify-center rounded bg-muted text-xs font-bold\">G</span>Continue with Google</button>"
    },
    {
      "name": "Continue with Apple",
      "html": "<button type=\"button\" aria-label=\"Continue with Apple\" class=\"inline-flex items-center justify-center gap-3 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0\"><span aria-hidden=\"true\" class=\"flex size-6 items-center justify-center rounded bg-muted text-xs font-bold\">A</span>Continue with Apple</button>"
    },
    {
      "name": "Continue with GitHub",
      "html": "<button type=\"button\" aria-label=\"Continue with GitHub\" class=\"inline-flex items-center justify-center gap-3 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0\"><span aria-hidden=\"true\" class=\"flex size-6 items-center justify-center rounded bg-muted text-xs font-bold\">G</span>Continue with GitHub</button>"
    },
    {
      "name": "Continue with Microsoft",
      "html": "<button type=\"button\" aria-label=\"Continue with Microsoft\" class=\"inline-flex items-center justify-center gap-3 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0\"><span aria-hidden=\"true\" class=\"flex size-6 items-center justify-center rounded bg-muted text-xs font-bold\">M</span>Continue with Microsoft</button>"
    },
    {
      "name": "Continue with LinkedIn",
      "html": "<button type=\"button\" aria-label=\"Continue with LinkedIn\" class=\"inline-flex items-center justify-center gap-3 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0\"><span aria-hidden=\"true\" class=\"flex size-6 items-center justify-center rounded bg-muted text-xs font-bold\">L</span>Continue with LinkedIn</button>"
    }
  ]
};
