---
title: Vue
---

# Getting started with Vue

## Installation

```bash
npm install @sycee-ui/vue
# or
pnpm add @sycee-ui/vue
```

Install in an app running **Vue 3.5.0 or later**. Components use Vue's built-in `useId()` for SSR-stable IDs.

## Usage

Import components by name. Vite and other CSS-aware bundlers load their styles automatically.

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button, Input } from '@sycee-ui/vue';

const name = ref('');
</script>

<template>
  <div>
    <Input v-model="name" placeholder="Your name" clearable />
    <Button @click="console.log(name)">Save</Button>
  </div>
</template>
```

The example includes both button and input styles automatically.

## Form components support `v-model`

All form components use `v-model` out of the box:

```vue
<Switch v-model="enabled" />
<Select v-model="color" :options="options" />
<Checkbox v-model="agreed" label="I agree" />
```

They also emit framework-idiomatic events (`@change`, `@clear`, `@close`) and
support slots where a React prop would accept a `ReactNode`.

## Tree shaking and migration

```ts
import { Button } from '@sycee-ui/vue';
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
import '@sycee-ui/vue/styles.css';
```

For SSR, Node resolves the same package root without CSS imports. Include
the client build's CSS in the rendered page. Use `@sycee-ui/styles` only
when you need the standalone stylesheet or SCSS sources.

## Styling hooks

Vue components render the exact same `sy-*` classes as the React package, so the
compiled stylesheet is byte-for-byte compatible between frameworks — restyle with
plain CSS, no wrapper API.

## Dark mode

Add `data-theme="dark"` to your `<html>` element (or toggle it dynamically):

```html
<html data-theme="dark">
```

See [Theming & dark mode](./theming) for the full token reference.
