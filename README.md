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

## Develop locally

Use Node.js 22 or newer and Bun 1.5 or newer.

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
