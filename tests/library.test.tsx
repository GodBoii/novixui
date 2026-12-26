import { expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Button } from "../packages/react/src/ui/button";
import { CATALOG_ENTRIES, CATALOG_VARIANT_COUNT, ELEMENT_SECTIONS } from "../packages/examples/src";
test("library renders without account services", () => { expect(renderToStaticMarkup(<Button>Launch</Button>)).toContain("Launch"); });
test("all exported gallery content is preserved", () => { expect(CATALOG_ENTRIES).toHaveLength(80); expect(CATALOG_VARIANT_COUNT).toBe(918); expect(ELEMENT_SECTIONS.reduce((total, section) => total + section.items.length, 0)).toBe(3632); });
