# Novix UI CLI

Create a Tailwind stylesheet and local imports for Novix UI components in a React 19 app. Requires Node.js 22 or later. The CLI works offline once installed.

## Setup

Install the matching v2 React library, React DOM 19, and Tailwind CSS v4 in your app. With the CLI installed, run these commands from the app folder.

```sh
novix init
novix list
novix add button card --dry-run
novix add button card
novix doctor
```

Import `./novix.css` once from your entry point inside `src`. It includes Tailwind, so remove any duplicate Tailwind import. Run `novix add button --js` in a JavaScript project.

```tsx
import { Button } from "./nova/ui/button";

export function Example() {
  return <Button>Continue</Button>;
}
```

## What changed in v2

- `init` creates `src/novix.css`. It leaves your existing project configuration alone.
- `add` writes small re-export files under `src/nova/ui`. Implementation updates come from the installed React package. Use your package manager to update it.
- `list` and `search` show the supported modules. `doctor` checks module resolution and the generated stylesheet.
- Pass `--cwd` to target another folder or `--json` for machine-readable results. Existing edits are preserved.
- The legacy template, theme, diff, remove, update, upgrade, generate, and lint commands are unavailable. Unsupported operations exit with an error.
