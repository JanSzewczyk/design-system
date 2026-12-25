<div align="center">

# 📦 Szum-Tech Design System

<img alt="Szum-Tech Design System Banner" src="https://github.com/user-attachments/assets/59791086-c549-4cf8-8f3c-ab10e531bafa" />

[![npm version](https://img.shields.io/npm/v/@szum-tech/design-system.svg)](https://www.npmjs.com/package/@szum-tech/design-system)
[![npm downloads](https://img.shields.io/npm/dm/@szum-tech/design-system.svg)](https://www.npmjs.com/package/@szum-tech/design-system)
[![Types](https://img.shields.io/npm/types/@szum-tech/design-system)](https://www.npmjs.com/package/@szum-tech/design-system)
[![Publish](https://github.com/JanSzewczyk/design-system/actions/workflows/publish.yml/badge.svg?branch=main)](https://github.com/JanSzewczyk/design-system/actions/workflows/publish.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**Accessible React 19 components on Tailwind CSS 4, with docs and a rule checker for AI agents**

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [CLI](#-cli-szum-ds) • [Documentation](#-documentation)

</div>

---

## 👋 Hello there!

`@szum-tech/design-system` is the Szum-Tech React component library: 60+ components built on
[Radix UI](https://www.radix-ui.com/) and [Base UI](https://base-ui.com/), styled with
[Tailwind CSS 4](https://tailwindcss.com/) and OKLCH color tokens, with light and dark themes. The package also ships
Markdown docs for AI coding agents and the `szum-ds` CLI, which checks consumer code against the design rules and
wires the docs into a project's `AGENTS.md` and Claude Code settings.

## ✨ Features

### 🧩 Components

- **🧱 60+ components** — from Button, Dialog and Select to Carousel, Sortable, Combobox, Color Picker, File Upload,
  Sidebar, Chart, Stepper, Timeline and File Tree
- **♿ Accessible primitives** — built on [Radix UI](https://www.radix-ui.com/) and
  [Base UI](https://base-ui.com/) for keyboard support and WAI-ARIA semantics
- **🎛️ Typed variants** — variants defined with [CVA](https://cva.style/), exported as TypeScript types
- **🔀 `asChild` composition** — render a router `Link` or any element with a component's styles
- **🎬 Motion and interaction** — animations with [Motion](https://motion.dev/) and `tailwindcss-animate`, drag and
  drop with [dnd-kit](https://dndkit.com/), carousels with [Embla](https://www.embla-carousel.com/), charts with
  [Recharts](https://recharts.org/), toasts with [Sonner](https://sonner.emilkowal.ski/)

### 🎨 Styling

- **🌓 Light and dark themes** — semantic OKLCH tokens switch with a `.dark` class
- **🔤 Typography utilities** — `text-display-*`, `text-heading-*` and `text-body-*` set size, line height, weight and
  tracking, responsive where needed
- **📐 Sharp corners** — one radius token (`--radius: 0.25rem`) for every component

### 🤖 AI agent support

- **📚 Shipped agent docs** — `agent/` in the package holds a component index, one file per component, design
  foundations and page patterns (dashboard, detail page, form, list page)
- **🔍 `szum-ds check`** — flags native controls, palette and raw colors, radius sizes, raw font sizes, inline styles
  and imports of primitives or private paths
- **⚡ `szum-ds init`** — adds the design-system block to `AGENTS.md`, imports it in `CLAUDE.md`, enables the
  `design@szum-tech` Claude Code plugin and adds a `ds:check` script

### 📦 Packaging

- **🌲 Tree-shakable entry points** — root, per-component `/components/<name>`, `/icons`, `/utils`, `/hooks`
- **🔁 ESM and CJS** — both formats with TypeScript declarations, `"use client"` added to component entries

---

## 📖 Table of Contents

- [✨ Features](#-features)
- [📦 Installation](#-installation)
- [🚀 Usage](#-usage)
- [📡 API](#-api)
- [🤖 CLI (szum-ds)](#-cli-szum-ds)
- [💡 Examples](#-examples)
- [📚 Documentation](#-documentation)
- [🧱 Tech Stack](#-tech-stack)
- [🎯 Development](#-development)
- [🧪 Testing](#-testing)
- [📁 Project Structure](#-project-structure)
- [🤝 Contributing](#-contributing)
- [📓 Changelog](#-changelog)
- [📜 License](#-license)
- [📧 Contact & Support](#-contact--support)

---

## 📦 Installation

```bash
npm install tailwindcss @szum-tech/design-system
```

```bash
pnpm add tailwindcss @szum-tech/design-system
```

```bash
yarn add tailwindcss @szum-tech/design-system
```

```bash
bun add tailwindcss @szum-tech/design-system
```

### 🔗 Peer Dependencies

[![React](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/peer/react?logo=react&logoColor=white&label=react)](https://react.dev/)
[![React DOM](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/peer/react-dom?logo=react&logoColor=white&label=react-dom)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/peer/tailwindcss?logo=tailwindcss&logoColor=white&label=tailwindcss)](https://tailwindcss.com/)

### 🎨 Tailwind CSS Configuration

Add the design system's styles to your main CSS file and point Tailwind's scanner at the package so it generates the
component classes:

```css
@import "tailwindcss";

/* Tokens, typography, animations and theme layers */
@import "@szum-tech/design-system/tailwind/global.css";

/* Let Tailwind scan the component classes */
@source "../node_modules/@szum-tech/design-system";
```

Adjust the `@source` path to where `node_modules` sits relative to the CSS file. For other ways to install Tailwind, see
the [Tailwind CSS installation docs](https://tailwindcss.com/docs/installation).

### 🤖 Agent Setup (optional)

To let AI coding agents in your project use the shipped docs and rules:

```bash
npx szum-ds init
```

---

## 🚀 Usage

### 🧩 Components

Every component, its parts and its context hooks are exported from the package root:

```tsx
import { Button, Card, CardContent, CardHeader, CardTitle } from "@szum-tech/design-system";

export default function App() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Welcome to Szum-Tech!</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Click me</Button>
      </CardContent>
    </Card>
  );
}
```

A single component can also be imported from its own entry point:

```tsx
import { Button } from "@szum-tech/design-system/components/button";
```

### 🎭 Icons

```tsx
import { Button } from "@szum-tech/design-system";
import { GoogleLogoIcon } from "@szum-tech/design-system/icons";

export function GoogleLoginButton() {
  return <Button startIcon={<GoogleLogoIcon />}>Login with Google</Button>;
}
```

### 🪝 Hooks & Utils

```tsx
import { useIsMobile } from "@szum-tech/design-system/hooks";
import { cn } from "@szum-tech/design-system/utils";
```

### 🌓 Theming (Light & Dark Mode)

Themes switch through Tailwind's `dark` custom variant (`&:is(.dark *)`). Add the `dark` class to `<html>` or
`<body>` to turn dark mode on:

```tsx
import * as React from "react";
import { Button } from "@szum-tech/design-system";

export default function ThemeToggle() {
  const [isDark, setIsDark] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return <Button onClick={() => setIsDark(!isDark)}>Toggle to {isDark ? "Light" : "Dark"} Mode</Button>;
}
```

---

## 📡 API

### 🔌 Entry Points

- **`@szum-tech/design-system`** — all components, their sub-parts, variant types and context hooks
- **`@szum-tech/design-system/components/<name>`** — one component, e.g. `/components/button`, `/components/tabs`
- **`@szum-tech/design-system/icons`** — `GoogleLogoIcon`, `XLogoIcon`, `Auth0LogoIcon`, `LoadingIcon`
- **`@szum-tech/design-system/hooks`** — `useAsRef`, `useComposedRefs`, `useIsomorphicLayoutEffect`, `useLazyRef`,
  `useIsMobile`, `useValidationLog`
- **`@szum-tech/design-system/utils`** — `cn()` (`clsx` + `tailwind-merge`)
- **`@szum-tech/design-system/tailwind/*.css`** — `global.css` (imports all the others), `palette.css`,
  `typography.css`, `animation.css`, `scroll.css`, `scroll-fade.css`, `shimmer.css`
- **`@szum-tech/design-system/agent/`** — Markdown docs for AI agents (files only, not an import path)

### 🎨 Design Tokens

- **Colors** — `background`, `foreground`, `primary`, `secondary`, `muted`, `accent`, `success`, `warning`, `error`,
  `card`, `popover`, `border`, `input`, `ring`, `sidebar-*`; `primary`, `secondary`, `muted`, `accent`, `success`,
  `warning`, `error`, `card`, `popover` and `sidebar` have a `-foreground` pair for content on them
  (`bg-primary text-primary-foreground`); `background` has none and takes `foreground` (`bg-background text-foreground`)
- **Typography** — `text-display-{xl,lg,md,sm}`, `text-heading-{h1..h4}`, `text-body-{xl,lg,default,sm,xs}`;
  fonts Poppins (`font-poppins`) and JetBrains Mono (`font-code`)
- **Radius** — `rounded` (`0.25rem`) for components and their parts; `rounded-full` for avatars, pills and switches

Component props, variants and live examples are documented in [Storybook](https://szum-tech-design-system.vercel.app/).

---

## 🤖 CLI (szum-ds)

The package installs a `szum-ds` binary.

### 🔍 `szum-ds check [paths...]`

Checks UI code against the design-system rules. Default paths: `src`, `app`, `components`, `pages`.

```bash
npx szum-ds check
```

```bash
npx szum-ds check src/features --format json
```

| Rule                   | Flags                                                                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------------------- |
| `no-native-element`    | Native `button`, `input`, `select`, `textarea`, `dialog` (errors); `hr`, `progress`, `table` (warnings) |
| `no-palette-color`     | Tailwind palette colors such as `bg-gray-100`, `text-white`                                             |
| `no-raw-color`         | Hex, `rgb()`, `hsl()`, `oklch()` values, also in arbitrary values                                       |
| `no-radius-size`       | `rounded-sm`, `rounded-md`, `rounded-lg` and other radius sizes                                         |
| `no-raw-font-size`     | `text-sm`, `text-3xl` and other raw font sizes                                                          |
| `no-inline-style`      | `style` props                                                                                           |
| `no-restricted-import` | Imports from `radix-ui`, `@radix-ui/*`, `@base-ui/*`, or the package's `dist`/`src`                     |

Silence a deliberate exception with a `szum-ds-ignore <rule>` comment on the line or the line above.

### ⚡ `szum-ds init`

```bash
npx szum-ds init
```

- Adds (or refreshes) the design-system block between markers in `AGENTS.md`
- Adds `@AGENTS.md` to `CLAUDE.md`
- Enables the `design@szum-tech` plugin from the `JanSzewczyk/claude-plugins` marketplace in `.claude/settings.json`
  (skip with `--skip-claude-settings`)
- Adds a `ds:check` script (`szum-ds check`) to `package.json`

Each person then installs the Claude Code plugin once per clone:

```bash
claude plugin install design@szum-tech --scope project
```

---

## 💡 Examples

### 🔘 Button States

```tsx
import { Button } from "@szum-tech/design-system";

export function SaveButton({ saving }: { saving: boolean }) {
  return <Button loading={saving}>Save</Button>;
}
```

### 🔀 Link with Button Styles

```tsx
import Link from "next/link";
import { Button } from "@szum-tech/design-system";

export function GoToSettings() {
  return (
    <Button asChild>
      <Link href="/settings">Settings</Link>
    </Button>
  );
}
```

### 🧹 Merging Classes

```tsx
import { cn } from "@szum-tech/design-system/utils";

export function Panel({ active, className }: { active: boolean; className?: string }) {
  return <div className={cn("rounded border bg-card p-4", active && "border-primary", className)} />;
}
```

---

## 📚 Documentation

Interactive docs and a component sandbox are generated with [Storybook](https://storybook.js.org/):

👉 **[Szum-Tech Design System Docs](https://szum-tech-design-system.vercel.app/)**

AI agents read the Markdown docs shipped in the package at `node_modules/@szum-tech/design-system/agent/`:

- **`index.md`** — component index with one-line summaries
- **`components/*.md`** — one file per component: usage guidance, props, examples
- **`foundations.md`** — color, typography, radius and layout rules
- **`patterns/*.md`** — dashboard, detail page, form and list page

---

## 🧱 Tech Stack

### 🧩 UI Primitives & Icons

[![radix-ui](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/radix-ui?logo=radixui&logoColor=white&label=radix-ui)](https://www.radix-ui.com/)
[![@base-ui/react](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/@base-ui/react?label=%40base-ui%2Freact)](https://base-ui.com/)
[![cmdk](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/cmdk?label=cmdk)](https://cmdk.paco.me/)
[![lucide-react](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/lucide-react?logo=lucide&logoColor=white&label=lucide-react)](https://lucide.dev/)

### 🎨 Styling & Variants

[![class-variance-authority](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/class-variance-authority?label=class-variance-authority)](https://cva.style/)
[![clsx](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/clsx?label=clsx)](https://github.com/lukeed/clsx)
[![tailwind-merge](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/tailwind-merge?label=tailwind-merge)](https://github.com/dcastil/tailwind-merge)
[![tailwindcss-animate](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/tailwindcss-animate?label=tailwindcss-animate)](https://github.com/jamiebuilds/tailwindcss-animate)

### 🎬 Interactions, Motion & Data

[![motion](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/motion?logo=framer&logoColor=white&label=motion)](https://motion.dev/)
[![@dnd-kit/core](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/@dnd-kit/core?label=%40dnd-kit%2Fcore)](https://dndkit.com/)
[![embla-carousel-react](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/embla-carousel-react?label=embla-carousel-react)](https://www.embla-carousel.com/)
[![recharts](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/recharts?label=recharts)](https://recharts.org/)
[![sonner](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/sonner?label=sonner)](https://sonner.emilkowal.ski/)

### 🛠 Tooling

[![TypeScript](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/dev/typescript?logo=typescript&logoColor=white&label=TypeScript)](https://www.typescriptlang.org/)
[![Storybook](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/dev/storybook?logo=storybook&logoColor=white&label=Storybook)](https://storybook.js.org/)
[![Vitest](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/dev/vitest?logo=vitest&logoColor=white&label=Vitest)](https://vitest.dev/)
[![Playwright](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/dev/playwright?logo=playwright&logoColor=white&label=Playwright)](https://playwright.dev/)
[![Biome](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/dev/@biomejs/biome?logo=biome&logoColor=white&label=Biome)](https://biomejs.dev/)
[![Knip](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/dev/knip?label=Knip)](https://knip.dev/)
[![tsdown](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/dev/tsdown?label=tsdown)](https://tsdown.dev/)
[![semantic-release](https://img.shields.io/github/package-json/dependency-version/JanSzewczyk/design-system/dev/semantic-release?logo=semanticrelease&logoColor=white&label=semantic-release)](https://semantic-release.gitbook.io/)

---

## 🎯 Development

### 📋 Prerequisites

- **Node.js** 26.13 or higher
- **npm**
- **Git**

### 🔧 Setup

#### 1. Clone the Repository

```bash
git clone https://github.com/JanSzewczyk/design-system.git
cd design-system
```

#### 2. Install Dependencies

```bash
npm install
```

#### 3. Start Storybook

```bash
npm run storybook:dev
```

Storybook runs at [http://localhost:6006](http://localhost:6006).

### 📃 Scripts

| Script                     | Description                                                     |
| -------------------------- | --------------------------------------------------------------- |
| `npm run storybook:dev`    | Start Storybook on port 6006                                    |
| `npm run storybook:build`  | Build static Storybook with docs to `storybook-static/`         |
| `npm run storybook:serve`  | Serve the built Storybook                                       |
| `npm run build`            | Build the library (tsdown + CLI bundle + CSS copy + post-build) |
| `npm run build:agent-docs` | Generate `agent/` docs (run after `storybook:build`)            |
| `npm run post-build`       | Add `"use client"` to component entry files                     |
| `npm run type-check`       | TypeScript type checking                                        |
| `npm run biome:check`      | Biome lint + format check                                       |
| `npm run biome:ci`         | Biome check with GitHub reporter                                |
| `npm run biome:lint`       | Biome lint                                                      |
| `npm run biome:lint:fix`   | Auto-fix lint issues                                            |
| `npm run biome:format`     | Biome format check                                              |
| `npm run biome:format:fix` | Auto-format code                                                |
| `npm run biome:fix`        | Apply lint, format and assist fixes in one pass                 |
| `npm run knip`             | Find unused files, exports and dependencies                     |
| `npm run knip:ci`          | Knip with GitHub Actions reporter                               |
| `npm test`                 | Run all tests                                                   |
| `npm run test:watch`       | Run tests in watch mode                                         |
| `npm run test:ui`          | Run tests with the Vitest UI                                    |
| `npm run test:unit`        | Unit tests with coverage                                        |
| `npm run test:storybook`   | Storybook integration tests with coverage                       |
| `npm run test:coverage`    | All tests with coverage                                         |
| `npm run test:ci`          | All tests with coverage in CI mode                              |

---

## 🧪 Testing

[![PR Checks](https://github.com/JanSzewczyk/design-system/actions/workflows/pr-check.yml/badge.svg)](https://github.com/JanSzewczyk/design-system/actions/workflows/pr-check.yml)
[![CodeQL](https://github.com/JanSzewczyk/design-system/actions/workflows/codeql.yml/badge.svg)](https://github.com/JanSzewczyk/design-system/actions/workflows/codeql.yml)

[Vitest](https://vitest.dev/) runs two projects:

- **`unit`** — `*.test.ts(x)` files in [happy-dom](https://github.com/capricorn86/happy-dom): hooks, utils, the CLI and
  build scripts
- **`storybook`** — interaction tests attached to stories with `.test()`, run in headless Chromium through
  [Playwright](https://playwright.dev/)

```bash
npx playwright install --with-deps
```

```bash
npm test
```

Coverage uses the v8 provider. On pull requests, [PR Checks](.github/workflows/pr-check.yml) runs type-check, Biome,
Knip, unit and Storybook tests in parallel jobs, merges coverage into a PR report, and builds Storybook, the agent docs
and the library.

---

## 📁 Project Structure

```text
design-system/
├── .github/                # Workflows (PR checks, publish, CodeQL), issue and PR templates
├── .storybook/             # Storybook config, themes and preview
├── src/
│   ├── agent/              # Hand-written agent docs: foundations.md, patterns/
│   ├── cli/                # szum-ds CLI: check and init
│   ├── components/         # One folder per component
│   ├── hooks/              # Shared React hooks
│   ├── icons/              # Custom SVG icons
│   ├── scripts/            # post-build and build-agent-docs scripts
│   ├── stories/            # Storybook pages: introduction, colors, typography, styles, changelog
│   ├── tailwind/           # Token, typography and utility CSS
│   ├── tests/              # Vitest setup
│   ├── types/              # Shared types
│   └── utils/              # cn() helper
├── CHANGELOG.mdx           # Release history written by semantic-release
├── tsdown.config.ts        # Library bundle config
├── tsdown.cli.config.ts    # CLI bundle config
└── vitest.config.ts        # unit and storybook test projects
```

Generated and gitignored: `dist/` (library build), `tailwind/` (CSS copied from `src/tailwind/`), `agent/` (agent
docs), `storybook-static/` (Storybook build).

### 🗂 Key Directories

- **`src/components/`** — each component has `index.tsx`, the component file, `.types.ts` (CVA-derived types),
  `.styles.ts` (CVA variants, when it has any), `.stories.tsx` and, for the most used ones, an `.mdx` page with usage
  guidance
- **`src/cli/`** — `check.ts` holds the design rules, `init.ts` the `AGENTS.md`, `CLAUDE.md`, settings and script
  setup
- **`src/scripts/`** — `build-agent-docs.ts` generates `agent/index.md` and `agent/components/*.md` from the
  Storybook components manifest, the `.mdx` pages and the token CSS

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feat/amazing-feature`)
3. Commit using [Conventional Commits](https://www.conventionalcommits.org/) — versions are derived from them
4. Run `npm run type-check`, `npm run biome:check`, `npm run knip` and `npm test`
5. Open a Pull Request

Repository conventions (component structure, styling, stories, docs) are in [CLAUDE.md](CLAUDE.md).

---

## 📓 Changelog

Versions are released with [semantic-release](https://semantic-release.gitbook.io/) from Conventional Commits on
`main`. For the full list of changes, see [CHANGELOG.mdx](CHANGELOG.mdx).

---

## 📜 License

This package is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

## 📧 Contact & Support

- 🐛 [Open an issue](https://github.com/JanSzewczyk/design-system/issues)
- ⭐ [Star this repository](https://github.com/JanSzewczyk/design-system)
- 📦 [View on npm](https://www.npmjs.com/package/@szum-tech/design-system)
- 👨‍💻 Check out the maintainer's [GitHub profile](https://github.com/JanSzewczyk)

---

<div align="center">

**Made with ❤️ by [Jan Szewczyk (Szum-Tech)](https://github.com/JanSzewczyk)**

If this package helped you, please consider giving it a ⭐ on GitHub!

[⬆ Back to Top](#-szum-tech-design-system)

</div>
