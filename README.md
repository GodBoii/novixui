# Novix UI

A React 19 component library for Tailwind CSS v4. Browse [Novix UI](https://novixui.com) or explore the components, theme provider, icons, tokens and animation helpers in this repository.

## Example

After building and installing the local React package, import the stylesheet once in your app entry point.

```tsx
import { Button, Card, CardContent } from "@novix-ui/react";
import "@novix-ui/react/styles.css";

export function Example() {
  return (
    <Card>
      <CardContent>
        <Button>Launch</Button>
      </CardContent>
    </Card>
  );
}
```

Configure Tailwind to scan your app and the installed package's dist directory.

## Contributor playground

Use Node.js 22.12+ and Bun 1.5+ from the repository root.

```sh
bun install --frozen-lockfile
bun run dev
```

Open the local URL Vite prints. No account, environment file or package build is required.

- **React** renders working examples directly from the library source. Edit [Button.tsx](playground/demos/Button.tsx) or its [implementation](packages/react/src/ui/button.tsx) and save to see the change.
- **Catalog** previews static HTML variants. **Elements** renders the gallery examples and their supplied snippets. Some snippets are partial. Use the source files for complete implementations.
- Press **/** to filter the current section. Switch light and dark modes, reset a demo, or narrow the preview to check wrapping. The width controls resize the preview area, not the browser viewport.

To add a React demo, create `playground/demos/ComponentName.tsx` with a default React component export. Import from `@novix-ui/react`. The playground discovers the file and displays its source automatically. Keep the demo self-contained and do not include credentials or user data.

Run `bun run check:playground` and `bun run build:playground` before submitting. These checks are separate from building the library.

## Library checks

```sh
bun install --frozen-lockfile
bun run test
bun run build
bun run check:package
(cd packages/react && npm pack --dry-run)
```

## Repository guide

- [React package](packages/react) contains the components and shared styles.
- [Examples](packages/examples) contains 80 catalog entries, 918 variants and 3,632 gallery elements. This workspace package is excluded from npm publication.
- [Example component](examples/app.tsx) shows the package imports in a small React component.

The version in this repository is a development candidate. No release is published by the build workflow.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. See [SECURITY.md](SECURITY.md) for security reports.

## License

[MIT](LICENSE). The Novix UI name and domain are not licensed as trademarks under the MIT license.
