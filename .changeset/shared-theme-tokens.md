---
"@sycee-ui/react": minor
"@sycee-ui/vue": minor
"@sycee-ui/styles": minor
---

Named React and Vue imports now include only the design tokens required by the selected components, including their light and dark values. Shared tokens are reused across components. Common control and button styles are smaller.

If your own CSS relies on other `--sy-*` variables, load the full theme with `@use '@sycee-ui/styles/scss/tokens';` in Sass or use your framework's existing `styles.css` entry. Component APIs and Node SSR imports are unchanged.
