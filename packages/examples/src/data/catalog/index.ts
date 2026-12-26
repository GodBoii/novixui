import { BASE_DISPLAY } from "./base-display";
import { BASE_INPUTS } from "./base-inputs";
import { APP_UI } from "./app";
import { MARKETING } from "./marketing";
import { PAGE_EXAMPLES } from "./pages";
import { EXTRA_BASE_DISPLAY, EXTRA_BASE_INPUTS } from "./extra-base";
import { EXTRA_APP } from "./extra-app";
import { EXTRA_MARKETING } from "./extra-marketing";
import { MORE_VARIANTS } from "./more";
import { FIVE_VARIANTS } from "./five";
import type { CatalogEntry, CatalogGroup } from "./types";

/* Newer entries live in extra-*.ts and are appended to their group with isNew set. */
const withNew = (group: CatalogGroup, extra: CatalogEntry[]): CatalogGroup => ({
  ...group,
  entries: [...group.entries, ...extra.map((e) => ({ ...e, isNew: true }))],
});

/* Extra variants live in more/ and five/ keyed by slug and are appended to each entry with isNew set. */
const withMore = (group: CatalogGroup): CatalogGroup => ({
  ...group,
  entries: group.entries.map((e) => ({
    ...e,
    variants: [...e.variants, ...[...(MORE_VARIANTS[e.slug] ?? []), ...(FIVE_VARIANTS[e.slug] ?? [])].map((v) => ({ ...v, isNew: true }))],
  })),
});

export const CATALOG: CatalogGroup[] = [
  withNew(BASE_DISPLAY, EXTRA_BASE_DISPLAY),
  withNew(BASE_INPUTS, EXTRA_BASE_INPUTS),
  withNew(APP_UI, EXTRA_APP),
  withNew(MARKETING, EXTRA_MARKETING),
  PAGE_EXAMPLES,
].map(withMore);

export type FlatEntry = CatalogEntry & { group: CatalogGroup };

export const CATALOG_ENTRIES: FlatEntry[] = CATALOG.flatMap((group) =>
  group.entries.map((e) => ({ ...e, group })),
);

export function findEntry(slug: string): FlatEntry | undefined {
  return CATALOG_ENTRIES.find((e) => e.slug === slug);
}

export const CATALOG_VARIANT_COUNT = CATALOG_ENTRIES.reduce((n, e) => n + e.variants.length, 0);

export type { CatalogEntry, CatalogGroup, CatalogVariant } from "./types";
