import { CATALOG_ENTRIES, ELEMENT_SECTIONS } from "../packages/examples/src";
import type { Example, Group } from "./registry";

export const Catalog: Group[] = CATALOG_ENTRIES.map((entry) => ({
  id: entry.slug,
  title: entry.name,
  examples: entry.variants.map(({ name, html, layout }) => ({
    id: name, name, html, code: html, full: layout === "full",
  })),
}));

// The public summary type omits the render function and source from full items.
function isExample(item: { id: string; name: string }): item is Example {
  return "render" in item && typeof item.render === "function"
    && "code" in item && typeof item.code === "string";
}

export const Elements: Group[] = ELEMENT_SECTIONS.map(({ category, items }) => ({
  id: category, title: category, examples: items.filter(isExample),
}));
