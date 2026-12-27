<h1 align="center">Novix UI</h1>

<p align="center">
  A React component library for building interfaces with TypeScript and Tailwind CSS.
</p>

<p align="center">
  <a href="https://github.com/Pcmhacker-piro/novixui/actions/workflows/ci.yml"><img src="https://github.com/Pcmhacker-piro/novixui/actions/workflows/ci.yml/badge.svg?branch=main" alt="Library checks"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2563eb" alt="MIT license"></a>
</p>

<p align="center">
  <a href="https://novixui.com">Website</a> ·
  <a href="#contributor-playground">Try it locally</a> ·
  <a href="#use-novix-ui-in-your-app">Use it in your app</a> ·
  <a href="#contributing">Contribute</a>
</p>

## What’s inside

The [React library](packages/react/src/ui) includes components like buttons, calendars, and dialogs. They share the same colors, spacing, and motion, so you can combine them in light and dark themes.

The [playground](playground) lets you try the components, read the code, and see your edits as you save. It runs on your computer without an account, API keys, or a database.

| Choose a section | What you’ll find |
| --- | --- |
| [React](playground/demos) | 19 interactive demos. Open a dialog, pick a date, or try a different button style. |
| [Catalog](packages/examples/src/data/catalog) | 918 static HTML previews grouped into 80 entries. Browse different takes on the same design. |
| [Elements](packages/examples/src/data/elements-all.ts) | 3,632 examples across 11 categories. Some include only a partial code snippet. |

The [React exports](packages/react/src/ui/index.ts) list the components you can import into your app. The catalog and gallery are separate collections of examples.

## Contributor playground

You’ll need **Node.js 22.12+** and **Bun 1.5+**. Run these commands in your terminal.

```sh
git clone https://github.com/Pcmhacker-piro/novixui.git
cd novixui
bun install --frozen-lockfile
bun run dev
```

Open the local link that Vite prints in your terminal.

### Make your first edit

1. Choose **React**, press <kbd>/</kbd>, and search for **Button**.
2. Click **Add item** to see the counter change.
3. Open [playground/demos/Button.tsx](playground/demos/Button.tsx) in your editor. Change `variant="accent"` to `variant="outline"` and save.

The **Add item** button should now have an outline. Switch between light and dark mode to see how it looks in each theme.

Want to see how the button works? The [demo](playground/demos/Button.tsx) handles the counter. The [component](packages/react/src/ui/button.tsx) defines the styles, sizes, and loading state.

## Use Novix UI in your app

`@novix-ui/react` is still in development. You can try a local build in an app that uses **React 19**, **React DOM 19**, and **Tailwind CSS v4**.

### 1. Build the package

After cloning the repository and installing dependencies, run these commands from the `novixui` folder.

```sh
bun run build
(cd packages/react && npm pack)
```

You’ll find the `.tgz` file in `packages/react`. Use the filename printed by `npm pack` in the next step.

### 2. Install it in your app

Open a terminal in **your app’s folder**. This example assumes your app and `novixui` are in the same parent folder. Adjust the path and filename as needed.

```sh
npm install ../novixui/packages/react/novix-ui-react-2.0.0.tgz
```

### 3. Add the styles

In `src/index.css`, replace `@import "tailwindcss";` with these two lines.

```css
@import "@novix-ui/react/styles.css";
@source "./";
```

Novix UI already imports Tailwind. The second line tells Tailwind to scan the files in `src`. If your templates live elsewhere, add an `@source` line for each extra folder.

Import `src/index.css` once in your app’s entry file.

### 4. Try a bookmark button

Save this as `src/BookmarkButton.tsx` and render `<BookmarkButton />` on a page. Click it to switch between the outline and accent styles.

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

The button remembers its state until you reload the page. For more examples, see [Dialog](playground/demos/Dialog.tsx), [Select](playground/demos/Select.tsx), and [Tabs](playground/demos/Tabs.tsx).

## Novix UI CLI

The [CLI](packages/cli) can set up the stylesheet and create local imports for components. Run it from the repository root to see which components are available.

```sh
node packages/cli/bin/novix.js list
node packages/cli/bin/novix.js search button
```

Already using v1? Read the [React migration notes](packages/react/README.md) and [CLI changes](packages/cli/README.md) before upgrading.

## Contributing

Start with the [contribution guide](CONTRIBUTING.md), then find the files for your change.

| I want to… | Start here |
| --- | --- |
| Fix a component | [Component source](packages/react/src/ui) and [tests](tests) |
| Add a live example | [React demos](playground/demos) |
| Change colors or themes | [Styles](packages/react/src/styles.css), [design tokens](packages/react/src/tokens), and [theme provider](packages/react/src/themes/theme-provider.tsx) |
| Explore icons or motion | [Icons](packages/react/src/icons) and [animations](packages/react/src/animations) |

To add a demo, create `playground/demos/ComponentName.tsx`. Import the component from `@novix-ui/react` and export your demo as the default React component. The playground picks it up automatically.

<details>
<summary><strong>Before you open a pull request</strong></summary>

Try your change in both themes and at a narrow preview width. Then run the checks from the repository root.

```sh
bun run test
bun run check:playground
bun run build:playground
bun run build
bun run check:package
node scripts/pack-release.mjs react
node scripts/pack-release.mjs cli
```

Leave generated files, package archives, and credentials out of your commits.

</details>

For security issues, please follow the [security policy](SECURITY.md) and report them privately.

## License

Novix UI is available under the [MIT License](LICENSE). The license does not grant trademark rights to the Novix UI name or domain.
