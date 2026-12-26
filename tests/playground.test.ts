import { expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Catalog, Elements } from "../playground/gallery";
import { filterGroups, parseRoute, reactGroups, routeFor } from "../playground/registry";

test("React demo previews and copyable source share one path", () => {
  const [group] = reactGroups({ "./demos/Button.tsx": () => "Preview" }, { "./demos/Button.tsx": "Demo source" });
  expect(group.title).toBe("Button");
  expect(group.examples[0].code).toBe("Demo source");
  expect(renderToStaticMarkup(group.examples[0].render!())).toBe("Preview");
});

test("all gallery examples are addressable, including names with special characters", () => {
  for (const [section, groups, count] of [["Catalog", Catalog, 918], ["Elements", Elements, 3632]] as const) {
    const links = groups.flatMap((group) => group.examples.map((item) => routeFor(section, group, item)));
    expect(new Set(links).size).toBe(count);
    expect(groups.every((group) => group.examples.length)).toBe(true);
  }
  const group = Catalog[0];
  const item = { ...group.examples[0], id: "Card / chips #1 · 50%" };
  expect(parseRoute(routeFor("Catalog", group, item))).toEqual({ section: "Catalog", group: group.id, item: item.id });
  expect(parseRoute("#Catalog/%GG")).toEqual(parseRoute(""));
});

test("search finds categories and variants without changing the original list", () => {
  expect(filterGroups(Elements, "  bUtToNs ")[0].title).toBe("Buttons");
  const [buttons] = filterGroups(Elements, "Solid Lift");
  expect(buttons.examples[0].name).toContain("Solid Lift");
  expect(filterGroups(Elements, "no-such-item-123")).toEqual([]);
  expect(filterGroups(Elements, "")).toBe(Elements);
});
