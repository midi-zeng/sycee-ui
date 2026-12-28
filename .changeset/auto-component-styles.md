---
"@sycee-ui/react": minor
"@sycee-ui/vue": minor
"@sycee-ui/styles": minor
---

Named component imports now include their CSS automatically. Production ESM builds can remove unused components and their styles together. The package root remains safe for Node SSR.

Remove the manual stylesheet import if you only use components. The existing `styles.css` entry and `@sycee-ui/styles` remain available for projects that need all styles or the SCSS source.
