# Foundations

Rules for every screen built with `@szum-tech/design-system`. `npx szum-ds check` enforces the ones marked
**checked**.

## Components first

- Build from the components in [index.md](index.md). Read a component's file in `components/` before using it.
- **Checked:** no native `button`, `input`, `select`, `textarea` or `dialog` — use `Button`, `Input`, `Select`,
  `Textarea`, `Dialog` / `AlertDialog` / `Sheet`.
- **Checked:** import only from `@szum-tech/design-system` and its public subpaths (`/components/<name>`, `/icons`,
  `/utils`, `/hooks`). Never from `dist/`, `radix-ui` or `@radix-ui/*` directly.
- A component or variant is missing: stop and describe what is missing. Do not build a look-alike.
- There are no `Box`, `Flex`, `Stack`, `Grid`, `Text` or `Heading` components. Lay out with Tailwind (`flex`, `grid`,
  `gap-*`) and style text with the typography utilities below.
- Merge classes with `cn()` from `@szum-tech/design-system/utils`.
- Render a link or a router `Link` with a component's styles through `asChild`:
  `<Button asChild><Link href="/x">Go</Link></Button>`.

## Color

Use semantic tokens through Tailwind utilities: `bg-<token>`, `text-<token>`, `border-<token>`, `ring-<token>`,
`fill-<token>`, `stroke-<token>`. Every surface token has a `-foreground` pair for content on it, e.g.
`bg-primary text-primary-foreground`, `bg-card text-card-foreground`. Tokens switch with dark mode by themselves.

Tokens: <!-- generated:color-tokens -->

- **Checked:** no Tailwind palette colors (`bg-gray-100`, `text-slate-500`, `bg-white`, `text-black`…).
- **Checked:** no hex, `rgb()`, `hsl()` or `oklch()` values, also not in arbitrary values like `bg-[#fff]`.
  Exception: the `color` prop of `ColorSwatch`, which is the color to show.
- Secondary text: `text-muted-foreground`. Borders: `border-border`. Errors: `text-error-text` for text, `bg-error` for
  fills.
- Opacity modifiers on tokens are fine: `bg-error/10`, `bg-primary/90`.

## Typography

Use the typography utilities — each sets size, line height, weight and tracking, responsive where needed. Do not
combine `text-4xl font-bold` and similar by hand.

Utilities: <!-- generated:typography -->

- **Checked (warning):** no raw font sizes (`text-sm`, `text-3xl`…).
- Page title: `text-heading-h1`. Section title: `text-heading-h2` or `text-heading-h3`. Hero: `text-display-*`.
- Body: `text-body-default`; dense UI: `text-body-sm`. Secondary text: `text-mute`; fine print: `text-small`.
- One `h1` per page; heading levels go down one step at a time.

## Radius

The system uses sharp corners: `--radius` is `0.25rem`.

- **Checked:** use plain `rounded`. Never `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl` or larger.
- `rounded-full` (avatars, pills, dots) and `rounded-none` are allowed.

## Spacing and layout

- Use the Tailwind spacing scale (`gap-4`, `p-6`); no arbitrary pixel values like `p-[13px]`.
- Space siblings with `gap-*` on a `flex` or `grid` parent rather than margins on children.
- Page container: the `container` utility (centered, max width, horizontal padding).
- Typical rhythm: `gap-2` inside a control group, `gap-4` between fields and cards, `gap-6`–`gap-8` between page
  sections.
- **Checked (warning):** avoid the `style` attribute; use component props, tokens and utilities.

## States

- Every view that loads data has a loading state (`Skeleton` shaped like the content, or `Spinner` for short actions),
  an empty state (`Empty`) and an error state (`Alert`).
- Disable or set `loading` on the `Button` that runs a pending action.
- Confirm actions that cannot be undone with `AlertDialog`. Report the result of an action with `toast` from the
  `Toaster` component.

## Icons

- Use `lucide-react` icons. Brand logos: `@szum-tech/design-system/icons`.
- Give icon-only buttons an `aria-label`.

## Theme

Dark mode is the `.dark` class on `<html>`. Do not branch on the theme in components — tokens handle it.
