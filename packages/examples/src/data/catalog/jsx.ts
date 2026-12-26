/**
 * Convert a catalog HTML snippet into an equivalent React component.
 * Catalog authors follow a strict subset (self-closed void tags, no inline
 * style attributes, no braces in text), so a small attribute map is enough.
 */
const ATTRS: Record<string, string> = {
  class: "className",
  for: "htmlFor",
  tabindex: "tabIndex",
  readonly: "readOnly",
  maxlength: "maxLength",
  minlength: "minLength",
  autocomplete: "autoComplete",
  inputmode: "inputMode",
  colspan: "colSpan",
  rowspan: "rowSpan",
  "stroke-width": "strokeWidth",
  "stroke-linecap": "strokeLinecap",
  "stroke-linejoin": "strokeLinejoin",
  "stroke-dasharray": "strokeDasharray",
  "stroke-dashoffset": "strokeDashoffset",
  "fill-rule": "fillRule",
  "clip-rule": "clipRule",
  "stop-color": "stopColor",
  "stop-opacity": "stopOpacity",
  checked: "defaultChecked",
};

export function toComponentName(label: string): string {
  const name = label
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("");
  return /^[A-Z]/.test(name) ? name : `Component${name}`;
}

export function htmlToJsx(html: string): string {
  let out = html.trim();
  // HTML comments → JSX comments
  out = out.replace(/<!--([\s\S]*?)-->/g, (_m, c: string) => `{/*${c}*/}`);
  // Attribute names inside tags only.
  out = out.replace(/<([a-zA-Z][\w-]*)((?:\s+[^<>]*?)?)(\/?)>/g, (_m, tag: string, attrs: string, self: string) => {
    let a = attrs.replace(/(\s)([a-zA-Z][\w:-]*)(?=(\s|=|$|\/))/g, (m2, sp: string, name: string) => {
      const lower = name.toLowerCase();
      if (lower.startsWith("aria-") || lower.startsWith("data-")) return m2;
      return sp + (ATTRS[lower] ?? name);
    });
    // <input value="x"> / <textarea> defaults should be uncontrolled in React.
    if (tag === "input" || tag === "select") a = a.replace(/(\s)value=/g, "$1defaultValue=");
    return `<${tag}${a}${self}>`;
  });
  return out;
}

function indent(s: string, pad: string) {
  return s
    .split("\n")
    .map((l) => (l.trim() ? pad + l : l))
    .join("\n");
}

export function toReactComponent(label: string, html: string): string {
  const name = toComponentName(label);
  const body = htmlToJsx(html);
  const multi = (body.match(/^<[a-zA-Z]/gm) ?? []).length > 1 || !/^<[a-zA-Z]/.test(body);
  const jsx = multi ? `<>\n${indent(body, "  ")}\n</>` : body;
  return `export function ${name}() {\n  return (\n${indent(jsx, "    ")}\n  );\n}\n`;
}
