# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**@szum-tech/design-system** is a React component library built on Tailwind CSS 4+ and Radix UI primitives. It provides
a comprehensive design system with light/dark theme support, type-safe components using CVA (class-variance-authority),
and modular exports for optimal tree-shaking.

**Key Technologies:**

- React 19+ with TypeScript (strict mode)
- Tailwind CSS 4+ with OKLCH color space
- Radix UI for accessible primitives (plus `@base-ui/react`, `@dnd-kit/*`, `embla-carousel-react`, and `motion`
  for specific components like Sortable, Carousel, and animations)
- CVA for type-safe variant styling
- Biome for linting and formatting
- Knip for unused files/exports/dependencies
- Vitest + Playwright for testing
- Storybook 11+ (CSF Next format) for documentation
- tsdown for bundling (ESM + CJS)

## Essential Commands

### Development

```bash
npm run storybook:dev    # Start Storybook on port 6006
npm run test:watch       # Run tests in watch mode
npm run test:ui          # Run tests with interactive UI
```

### Validation (run before committing)

```bash
npm run type-check       # TypeScript type checking
npm run biome:check      # Same checks as CI: lint, format and assist (sorted keys, JSX attributes, imports)
npm run knip             # Unused files, exports, and dependencies
npm run test:ci          # All tests, single run (`npm test` watches in a terminal)
npm run build            # Build library (tsdown + CSS copy + post-build)
```

### Testing

```bash
npm test                 # Run all tests
npm run test:unit        # Unit tests only (happy-dom)
npm run test:storybook   # Storybook integration tests (Playwright)
npm run test:coverage    # Generate coverage report
npm run test:ci          # All tests with coverage, single run (CI runs unit and Storybook as separate jobs)
npx playwright install --with-deps  # Install Playwright browsers (required for integration tests)
```

### Fixes

```bash
npm run biome:lint:fix   # Auto-fix Biome lint issues
npm run biome:format:fix # Auto-format code with Biome
npm run biome:fix        # Apply lint + format + assist fixes in one pass
```

## Architecture

### Component Structure

Each component follows a consistent pattern:

```
component-name/
├── index.tsx                    # Barrel export
├── component-name.tsx           # Main component + PropsType
├── component-name.types.ts      # CVA-derived types and const enums only
├── component-name.styles.ts     # CVA variant definitions (only if variants exist)
├── component-name.stories.tsx   # Storybook stories
└── component-name.mdx           # Docs page
```

For composite components with sub-parts, each sub-component that has CVA variants gets its own `.styles.ts` and `.types.ts`:

```
tabs/
├── index.tsx
├── tabs.tsx
├── tabs-list.tsx
├── tabs-list.styles.ts         # Only TabsList variants here
├── tabs-list.types.ts          # Types derived from those variants
├── tabs-trigger.tsx
├── tabs-content.tsx
├── tabs.stories.tsx
└── tabs.mdx
```

For components with shared state, also create `component-name.context.tsx` (and optionally `.store.tsx`, `.utils.ts`, `.constants.ts`). Context hooks are exported by name from `index.tsx` — never via `export *` from context files.

**File naming:** kebab-case files, PascalCase exports.

### Key Implementation Patterns

**Code style enforced by Biome** (`biome.json`):

- Named functions are `function` declarations; arrows only as inline callbacks.
- Function members of a type are method signatures: `onSelect?(id: string): void`.
- Conditional JSX is `condition ? <X /> : null`, never `&&` (Biome catches only part of these).
- `import * as React from "react"`; array types are `Array<T>`; no `enum`.
- No `../../` imports (use `~/`); in stories `userEvent` and `canvas` come from the test parameters.

**Component props type** — defined inline in the `.tsx` file, not in `.types.ts`:

```typescript
// component-name.tsx
export type ButtonProps = React.ComponentProps<"button"> & {
  variant?: ButtonVariantType;
  size?: ButtonSizeType;
  asChild?: boolean;
};
```

**`.types.ts`** — holds only CVA-derived variant types and const enums:

```typescript
import { type VariantProps } from "class-variance-authority";
import { type buttonVariants } from "./button.styles";

type ButtonCvaProps = VariantProps<typeof buttonVariants>;
export type ButtonVariantType = NonNullable<ButtonCvaProps["variant"]>;
export type ButtonSizeType = NonNullable<ButtonCvaProps["size"]>;
```

**CVA styles** — use array format for base classes:

```typescript
export const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 rounded text-sm font-medium",
    "disabled:pointer-events-none disabled:opacity-50",
    "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring"
  ],
  {
    defaultVariants: { variant: "default" },
    variants: { variant: { default: "bg-primary text-primary-foreground" } }
  }
);
```

**Component implementation:**

```typescript
import * as React from "react"; // always namespace import
import { cn } from "~/utils"; // always ~/utils not @/lib/utils

export function Button({ variant, size, className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ size, variant }), className)}
      data-slot="button" // always add data-slot
      data-variant={variant} // expose props as data attributes
      {...props}
    />
  );
}
```

**`asChild` / Slot pattern** — use `Slot` from `radix-ui` (`Slot.Root`) when root element could be swapped:

```typescript
const Comp = asChild ? Slot.Root : "button";
return <Comp data-slot="button" {...props} />;
```

**Context pattern** — context provides parent props to children (variant, size, spacing, orientation):

```typescript
// Export hook by name from index.tsx, never via export *
export { useToggleGroupContext } from "./toggle-group.context";
```

**Barrel `index.tsx`:**

```typescript
export * from "./component-name";
// named exports for context hooks:
export { useComponentContext } from "./component-name.context";
export * from "./component-name.types";
```

### Styling System

**Color tokens** (`src/tailwind/palette.css`) use OKLCH. Always use semantic CSS custom property tokens in Tailwind classes (e.g., `bg-primary`, `text-muted-foreground`) — never raw `oklch(...)` literals.

When adding new colors, add to both `:root` and `.dark`, then register in `@theme inline`:

```css
:root {
  --new-color: oklch(0.5 0.15 250);
}
.dark {
  --new-color: oklch(0.6 0.2 255);
}
@theme inline {
  --color-new-color: var(--new-color);
}
```

**Corner radius** — the design system uses sharp corners: always plain `rounded` (`--radius: 0.25rem`) for components, their items and nested parts. Never `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl` or `!` overrides of it, even when a ported shadcn/registry source uses them. `rounded-full` (avatars, pills, switches) and `rounded-none` stay allowed.

**Data attribute selectors** in Tailwind — use `data-[state=on]:bg-accent`, `data-[orientation=vertical]:flex-col` (not `data-vertical:flex-col`). For group-based selectors use the named group pattern: `group/toggle-group` on root, `group-data-[orientation=horizontal]/toggle-group:` on items.

### Module Exports

```json
{
  ".": "./dist/components/index.js",
  "./components/*": "./dist/components/*/index.js",
  "./icons": "./dist/icons/index.js",
  "./utils": "./dist/utils/index.js",
  "./hooks": "./dist/hooks/index.js",
  "./tailwind/*.css": "./tailwind/*.css"
}
```

After creating a component, add it to `src/components/index.tsx`.

### Component Documentation

The Storybook components manifest (docgen) and the `*.mdx` pages are the source of the docs shipped for AI agents, so
every new component needs both:

- **JSDoc on the main component** (the one the stories `component:` points to): a description sentence (what it is)
  and `@summary` (one sentence: what it is for). Every prop declared in the component's own props type gets a JSDoc
  description, with `@default` when it has one.

  ```typescript
  /**
   * A small inline label with a coloured background.
   *
   * @summary Labels an item with a short status, category or count.
   */
  export function Badge(...) {}
  ```

- **A `component-name.mdx` page** with a `## When to use it` section: when to use the component, then a
  `Use something else when:` list that names the design-system component to use instead. Follow
  `src/components/button/button.mdx`.

### Testing Strategy

**Two test projects:**

1. **Unit Tests** (`npm run test:unit`) — happy-dom, files matching `**/*.{test,spec}.{ts,tsx}`. Global functions available without imports.

2. **Storybook Integration Tests** (`npm run test:storybook`) — Playwright browser, tests defined inside `.stories.tsx` files via `.test()` method.

Unit tests sit next to the code they test; setup is in `src/tests/unit/vitest.setup.ts`.

**Coverage:** v8 provider.

## Gotchas

- Inside `src/components`, do not import from `~/components` (lint error); use a relative path or `~/components/<name>`.
- The `breadcrump/` folder is misspelled but public (`./components/breadcrump`); renaming it is a breaking change.
- On a cold cache `test:storybook` can fail with "Failed to fetch dynamically imported module"; run it again.
- Tests use `test`, not `it` (lint error).
- Node `>=26.13`.

## Storybook Stories (CSF Next Format)

This project uses **Storybook 11+ with CSF Next** — `preview.meta()` / `meta.story()` factory functions. Do **not** use the CSF 3.0 pattern (`satisfies Meta<>`, `export default meta`, `type Story = StoryObj<>`).

**No autodocs** — a component's docs page is its `component-name.mdx`; do not add `"autodocs"` or `"!autodocs"` tags. The one exception is `src/stories/Typography.stories.tsx`, which has no MDX page and keeps `"autodocs"`. Add a meta-level `tags: ["new"]` or `["beta"]` only while a component is new or in beta; `storybook-addon-tag-badges` shows the badge.

```typescript
import { expect } from "storybook/test"; // import expect here
import preview from "~/.storybook/preview";
import { MyComponent } from "./my-component";

const meta = preview.meta({
  argTypes: { variant: { control: "select", options: ["default", "outline"] } },
  component: MyComponent,
  title: "Components/My Component" // space-separated, not CamelCase
});

// Visual story — use args + render(args) when props drive the content
export const OutlineVariant = meta.story({
  args: { type: "single", variant: "outline" },
  render(args) {
    return (
      <MyComponent {...args}>
        <Item value="a">A</Item>
      </MyComponent>
    );
  }
});

// Interaction tests — attach via .test(), never create separate play stories
OutlineVariant.test("Renders with correct data-slot", async ({ canvas }) => {
  await expect(canvas.getByRole("group")).toHaveAttribute("data-slot", "my-component");
});

OutlineVariant.test("Clicking item selects it", async ({ canvas, userEvent, step }) => {
  const item = canvas.getByRole("radio", { name: /a/i });
  await step("Click item", async () => {
    await userEvent.click(item);
    await expect(item).toHaveAttribute("data-state", "on");
  });
});
```

**Critical rules:**

- Every component's stories start with `Playground`, an `args`-driven story; the others are named after a state
- `userEvent` — always destructure from test parameters, **never** import from `storybook/test`
- Story names — descriptive state names (`OutlineVariant`, `AllDisabled`), **not** `Default`, `Basic`, `Example`
- `step()` — only for dependent sequential flows; independent assertions go in separate `.test()` calls
- Per-story `tags` — **removed from this codebase**; use only meta-level tags
- `import * as React from "react"` — always use namespace import in stories that use `React.useState`

## Build Process

1. **tsdown** (`tsdown.config.ts`) bundles the components barrel, each component, utils, hooks and icons
2. **tsdown** (`tsdown.cli.config.ts`) bundles the `szum-ds` CLI (`src/cli/`) to `dist/cli/index.js`
3. CSS files copied from `src/tailwind/` to `tailwind/` (root level)
4. Post-build script (`src/scripts/post-build.ts`) adds `"use client"` to component entry files
5. Outputs: ESM (`.js`) + CJS (`.cjs`) + TypeScript declarations (`.d.ts`, `.d.cts`)

## Agent Docs and CLI

The package ships documentation and tooling for AI agents in consumer repositories:

- `agent/` (published, gitignored) — built by `npm run build:agent-docs` after `npm run storybook:build`
  (`src/scripts/build-agent-docs.ts`). `index.md` and `components/*.md` are generated from the Storybook components
  manifest, the component `*.mdx` pages and the token CSS; `foundations.md` and `patterns/*.md` are written by hand in
  `src/agent/`. A component's summary comes from its MDX `<Subtitle>` or a JSDoc `@summary`; "When to use it" sections
  in the MDX page reach the agent as written.
- `szum-ds check [paths]` — design-system rules for consumer code (native controls, palette and raw colors, radius
  sizes, raw font sizes, inline styles, restricted imports). `szum-ds init` — adds the `AGENTS.md` block,
  `@AGENTS.md` in `CLAUDE.md` and the `ds:check` script; it leaves `.claude/settings.json` alone.

When a design rule changes, update `src/agent/foundations.md` and, if it can be checked, `src/cli/check.ts`.

## TypeScript Configuration

- **Path Aliases:** `~/*` → `./src/*` (use for all cross-directory imports), `~/.storybook/*` → `./.storybook/*`
- **JSX:** react-jsx automatic transform — no `import React` needed in `.tsx` files (except stories using `React.useState`)
- **Strict Mode:** enabled

## CI/CD

**PR Checks** (`.github/workflows/pr-check.yml`): type-check, Biome (`biome ci`: lint, format, assist), Knip (unused code), unit tests and Storybook tests (separate parallel jobs, coverage merged in a `report-coverage` job), Storybook build (with agent docs), library build, dependency review.

**Publishing:** semantic-release on main branch, version bumps from conventional commits. Release tags must be reachable from `main`: semantic-release derives the last version from tags in `main`'s history, and a tag on a diverged commit makes every release fail with "tag already exists".
