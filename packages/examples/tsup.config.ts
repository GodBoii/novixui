import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    "index": "src/index.ts",
    "catalog": "src/data/catalog/index.ts",
    "jsx": "src/data/catalog/jsx.ts",
    "elements": "src/data/elements-all.ts",
    "base": "src/base.ts",
    "more": "src/data/catalog/more/index.ts",
    "five": "src/data/catalog/five/index.ts",
    "studio-buttons": "src/data/studio/buttons.tsx",
    "studio-cards": "src/data/studio/cards.tsx",
    "studio-checkboxes": "src/data/studio/checkboxes.tsx",
    "studio-forms": "src/data/studio/forms.tsx",
    "studio-inputs": "src/data/studio/inputs.tsx",
    "studio-kits": "src/data/studio/kits.tsx",
    "studio-loaders": "src/data/studio/loaders.tsx",
    "studio-patterns": "src/data/studio/patterns.tsx",
    "studio-radios": "src/data/studio/radios.tsx",
    "studio-toggles": "src/data/studio/toggles.tsx",
    "studio-tooltips": "src/data/studio/tooltips.tsx"
  },
  format: ["esm"],
  splitting: true,
  dts: true,
  clean: true,
});
