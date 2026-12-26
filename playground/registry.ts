import { createElement, type ComponentType, type ReactNode } from "react";

export const sections = ["React", "Catalog", "Elements"] as const;
export type Section = (typeof sections)[number];

export interface Example {
  id: string;
  name: string;
  render?: () => ReactNode;
  html?: string;
  full?: boolean;
  code: string;
  css?: string;
}

export interface Group {
  id: string;
  title: string;
  examples: Example[];
}

export function reactGroups(
  demos: Record<string, ComponentType>,
  sources: Record<string, string>,
): Group[] {
  return Object.keys(demos).sort().map((path) => {
    const title = path.split("/").pop()!.replace(/\.tsx$/, "");
    return {
      id: title,
      title,
      examples: [{ id: title, name: title, render: () => createElement(demos[path]), code: sources[path].trim() }],
    };
  });
}

export function filterGroups(groups: Group[], query: string): Group[] {
  const term = query.trim().toLowerCase();
  if (!term) return groups;
  return groups.flatMap((group) => {
    if (group.title.toLowerCase().includes(term)) return [group];
    const examples = group.examples.filter((item) => item.name.toLowerCase().includes(term));
    return examples.length ? [{ ...group, examples }] : [];
  });
}

export function routeFor(section: Section, group: Group, item: Example) {
  return "#" + [section, group.id, item.id].map(encodeURIComponent).join("/");
}

export function parseRoute(hash: string) {
  try {
    const [section, group, item] = hash.slice(1).split("/").map(decodeURIComponent);
    if (sections.includes(section as Section)) return { section: section as Section, group, item };
  } catch {
    // Fall back to the default demo for malformed bookmarks.
  }
  return { section: "React" as const, group: "Button", item: "Button" };
}
