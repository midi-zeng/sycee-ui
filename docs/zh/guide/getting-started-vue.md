---
title: Vue 快速开始
---

# Vue 快速开始

项目需要使用 **Vue 3.5.0 或更高版本**。组件通过 Vue 内置的 `useId()` 保持服务端渲染与客户端水合时的 ID 一致。

只需安装组件包，样式会随组件自动引入。

```bash
pnpm add @sycee-ui/vue
```

通过命名导入使用组件，构建工具会自动加载相应样式。

将应用内容包裹在 `LocaleProvider` 中：

```vue
<script setup lang="ts">
import { Button, LocaleProvider } from '@sycee-ui/vue';
</script>

<template>
  <LocaleProvider locale="zh">
    <Button>保存更改</Button>
  </LocaleProvider>
</template>
```

表单组件使用标准 `v-model`，事件采用 Vue 命名。未设置语言时默认英文。

## 按需打包与升级

```ts
import { Button } from '@sycee-ui/vue';
```

使用 Vite 等支持 CSS 的构建工具时，ESM 生产构建只保留按钮、必要依赖和公共基础样式。
未使用的 `Table` 等组件的 JS 和 CSS 会被移除。只使用 `useMediaQuery` 时不会引入组件样式。
无需额外配置插件或安装 `@sycee-ui/styles`。

从 0.5.x 升级时，组件会自动引入所需的明暗主题变量。同一份打包产物内的多个组件共享这些变量。
如果业务 CSS 还引用了组件没有用到的 `--sy-*` 变量，请[引入完整主题变量](./theming)或保留全量样式。

从 0.4.x 升级时，删除原先手动导入的全量样式即可启用 CSS 按需打包。
如果页面直接使用了未导入组件的类名，可以在客户端入口保留以下全量样式导入，但部分规则可能重复。

```ts
import '@sycee-ui/vue/styles.css';
```

服务端渲染时，Node 从相同包名加载纯 JS。请在 HTML 中加载客户端构建生成的 CSS。
