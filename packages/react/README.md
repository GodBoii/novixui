# Novix UI for React

TypeScript components for React 19 and Tailwind CSS v4. Use Node.js 22 or later with React and React DOM 19.

## Styles

In a Tailwind v4 app, use this in `src/index.css` in place of the standalone Tailwind import. Import the stylesheet once from the app entry point.

```css
@import "@novix-ui/react/styles.css";
@source "./";
```

## React example

```tsx
import { Button } from "@novix-ui/react";

export function ContinueButton() {
  return <Button variant="accent">Continue</Button>;
}
```

## Migrating from v1

Version 2 requires React 19 and Node.js 22 or later. Component subpaths are explicitly listed in the package exports. Check your imports against [package.json](https://github.com/Pcmhacker-piro/novixui/blob/main/packages/react/package.json) before upgrading. Icons, tokens, motion utilities and styles are included. The example gallery and playground are separate from the package.

[Try the playground](https://github.com/Pcmhacker-piro/novixui#contributor-playground) · [Website](https://novixui.com)
