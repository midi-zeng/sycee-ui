---
title: 主题与暗色模式
---

# 主题与暗色模式

组件自动加载公共变量和所需样式。将自定义样式放在组件样式之后。只有需要 SCSS 源码或混入时才需另装 `@sycee-ui/styles`。

从 0.6 起，按需引入组件只会加载它使用的变量、依赖的其他变量和对应的暗色值。
例如，只引入 `Button` 时不会定义 `--sy-font-family-mono`。

如果业务 CSS 依赖整套变量，安装 `@sycee-ui/styles` 后，在 Sass 入口加入下面这一行即可加载全部变量。自定义覆盖写在它之后。

```scss
@use '@sycee-ui/styles/scss/tokens';
```

使用纯 CSS 时，也可以导入 `@sycee-ui/react/styles.css` 或 `@sycee-ui/vue/styles.css`，其中包含全部变量和组件样式。

Sycee UI 的视觉值都由 CSS 自定义属性提供。在根元素覆盖令牌即可改变品牌色、
圆角、字体和动效：

```css
:root {
  --sy-color-primary: #0f766e;
  --sy-color-primary-hover: #0d9488;
  --sy-radius-md: 10px;
  --sy-ease: cubic-bezier(0.2, 0, 0, 1);
}
```

暗色主题通过 `data-theme="dark"` 启用：

```html
<html data-theme="dark">
```

文档站会跟随 VitePress 的暗色模式，并同步设置 `data-theme`，因此真实组件与
页面主题始终一致。
