<h1 align="center">Novix UI</h1>

<p align="center">
  React 19 components for Tailwind CSS v4, with TypeScript types, light and dark themes, and a local playground.
</p>

<p align="center">
  <a href="https://github.com/Pcmhacker-piro/novixui/actions/workflows/ci.yml"><img src="https://github.com/Pcmhacker-piro/novixui/actions/workflows/ci.yml/badge.svg?branch=main" alt="Public library checks"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2563eb" alt="MIT license"></a>
</p>

<p align="center">
  <a href="https://novixui.com">Website</a> ·
  <a href="#contributor-playground">Playground</a> ·
  <a href="#use-novix-ui-in-your-app">Installation</a> ·
  <a href="packages/react/src/ui/index.ts">Component exports</a> ·
  <a href="#contributing">Contributing</a>
</p>

## Contributor playground

Run the playground from a fresh clone with **Node.js 22.12+** and **Bun 1.5+**. It loads components directly from source, so you can start without an account, environment variables, or a package build.

```sh
git clone https://github.com/Pcmhacker-piro/novixui.git
cd novixui
bun install --frozen-lockfile
bun run dev
```

Open the local URL printed by Vite. Press <kbd>/</kbd> to search the current section, switch themes, or narrow the preview to check how a layout wraps.

| Section | What you can explore |
| --- | --- |
| [React](playground/demos) | 19 interactive demos, including Calendar, Dialog, and Tabs. |
| [Catalog](packages/examples) | 918 static HTML variants across 80 catalog entries. |
| [Elements](packages/examples) | 3,632 gallery examples across 11 categories. Some snippets show only part of the example. |

**Try an edit.** Open the Button demo and change `variant="accent"` to `variant="outline"` in [Button.tsx](playground/demos/Button.tsx). Save to see the update. The [button implementation](packages/react/src/ui/button.tsx) defines the available variants and sizes.

## Use Novix UI in your app

The current version of `@novix-ui/react` is a development candidate. To try it in a React 19 app with React DOM 19 and Tailwind CSS v4, build a local package from the repository root.

```sh
bun run build
(cd packages/react && npm pack)
```

From your app directory, install the archive. Adjust the path to match your checkout and use the filename printed by `npm pack`.

```sh
npm install ../novixui/packages/react/novix-ui-react-0.1.0.tgz
```

### Load the styles

In `src/index.css`, replace the standalone Tailwind import with the lines below. Novix UI already imports Tailwind and scans the packaged components. Here, `@source "./"` scans your `src` directory. Add a separate `@source` for any templates outside that directory.

```css
@import "@novix-ui/react/styles.css";
@source "./";
```

Import the global stylesheet once in your app entry point.

### Add a component

This button switches between two variants as you toggle a bookmark.

```tsx
import { useState } from "react";
import { Button } from "@novix-ui/react";

export function BookmarkButton() {
  const [saved, setSaved] = useState(false);

  return (
    <Button
      type="button"
      aria-pressed={saved}
      variant={saved ? "accent" : "outline"}
      onClick={() => setSaved((value) => !value)}
    >
      Bookmark
    </Button>
  );
}
```

For more examples, explore [Dialog](playground/demos/Dialog.tsx), [Select](playground/demos/Select.tsx), and [Tabs](playground/demos/Tabs.tsx).

## Repository guide

| Path | Contents |
| --- | --- |
| [packages/react](packages/react) | Components, [theme provider](packages/react/src/themes/theme-provider.tsx), [design tokens](packages/react/src/tokens), [icons](packages/react/src/icons), and [animations](packages/react/src/animations). |
| [packages/examples](packages/examples) | Catalog and gallery data for local use. This workspace stays out of the React package. |
| [playground](playground) | Vite application for previewing components and inspecting example code. |
| [tests](tests) | Library and playground tests. |

## Contributing

Read the [contribution guide](CONTRIBUTING.md) before opening a pull request. To add a demo, create `playground/demos/ComponentName.tsx` with a default React component export. Import components from `@novix-ui/react`. The playground discovers the file and displays its source automatically.

Test both themes in the playground. From the repository root, run these checks before submitting your pull request.

```sh
bun run test
bun run check:playground
bun run build:playground
bun run build
bun run check:package
(cd packages/react && npm pack --dry-run)
```

Keep demos self-contained and exclude generated files, local archives, and credentials from commits. For security reports, follow the [security policy](SECURITY.md).

## License

The code is available under the [MIT License](LICENSE). The license grants no trademark rights to the Novix UI name or domain.
