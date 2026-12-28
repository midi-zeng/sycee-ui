---
title: React
---

# Getting started with React

## Installation

```bash
npm install @sycee-ui/react
# or
pnpm add @sycee-ui/react
```

Peer requirements: React 18+ (React 19 supported).

## Usage

Import components by name. Vite and other CSS-aware bundlers load their styles automatically.

```tsx
import { Button, Input } from '@sycee-ui/react';

export function Profile() {
  return (
    <div>
      <Input placeholder="Your name" clearable />
      <Button onClick={() => console.log('clicked')}>Save</Button>
    </div>
  );
}
```

## Tree shaking and migration

```ts
import { Button } from '@sycee-ui/react';
```

A production ESM build keeps the button, its styles and shared dependencies.
Unused components such as `Table` contribute neither JS nor CSS. Importing
only `useMediaQuery` adds no CSS. No Sycee-specific plugin is required.

**Upgrading from 0.5.x** — Named imports now include only the light and dark
theme variables required by the selected components. If your own CSS uses
other variables, [load all tokens](./theming#design-tokens) or use the full stylesheet.

**Upgrading from 0.4.x** — Remove your manual CSS import to enable style
tree shaking. If you rely on global classes for components you never import,
you can still load the full stylesheet in your client entry. This may duplicate
some rules.

```ts
import '@sycee-ui/react/styles.css';
```

For SSR, Node resolves the same package root without CSS imports. Include
the client build's CSS in the rendered page. Use `@sycee-ui/styles` only
when you need the standalone stylesheet or SCSS sources.

## Try it live

Open the [Playground](/playground/), switch to the React tab, and edit the demo —
it compiles in your browser, no build step needed.

## Conventions

- Props follow familiar patterns: `size` (`'sm' | 'md' | 'lg'`), `color`
  (`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`), `disabled`,
  `loading`.
- DOM refs are forwarded: `const ref = useRef<HTMLButtonElement>(null)` works on
  `Button`, `Input`, and friends.
- Native attributes pass through: `<Input maxLength={20} autoFocus />`.
- Styling hooks: every component renders stable `sy-*` class names (e.g.
  `sy-button--primary`) plus `is-*` state classes, so you can restyle with plain
  CSS without fighting a styling API.

## Dark mode

Add `data-theme="dark"` to your `<html>` element (or toggle it dynamically):

```html
<html data-theme="dark">
```

See [Theming & dark mode](./theming) for the full token reference.
