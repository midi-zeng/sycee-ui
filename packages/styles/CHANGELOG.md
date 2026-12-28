# @sycee-ui/styles

## 0.6.0

### Minor Changes

- [#11](https://github.com/midi-zeng/sycee-ui/pull/11) [`d2cd20c`](https://github.com/midi-zeng/sycee-ui/commit/d2cd20c874889cb48fc4c8a5fbc581637fc13b36) Thanks [@midi-zeng](https://github.com/midi-zeng)! - Named React and Vue imports now include only the design tokens required by the selected components, including their light and dark values. Shared tokens are reused across components. Common control and button styles are smaller.
  
  If your own CSS relies on other `--sy-*` variables, load the full theme with `@use '@sycee-ui/styles/scss/tokens';` in Sass or use your framework's existing `styles.css` entry. Component APIs and Node SSR imports are unchanged.

## 0.5.0

### Minor Changes

- [#9](https://github.com/midi-zeng/sycee-ui/pull/9) [`42918b3`](https://github.com/midi-zeng/sycee-ui/commit/42918b37095d2e20a90065026d4cb8bcd311b31f) Thanks [@midi-zeng](https://github.com/midi-zeng)! - Named component imports now include their CSS automatically. Production ESM builds can remove unused components and their styles together. The package root remains safe for Node SSR.
  
  Remove the manual stylesheet import if you only use components. The existing `styles.css` entry and `@sycee-ui/styles` remain available for projects that need all styles or the SCSS source.

## 0.4.1

No changes in this release.

## 0.4.0

### Patch Changes

- [#5](https://github.com/midi-zeng/sycee-ui/pull/5) [`f72b62b`](https://github.com/midi-zeng/sycee-ui/commit/f72b62bd29ca9eab4c98d21b77dc47abfb9a9872) Thanks [@midi-zeng](https://github.com/midi-zeng)! - Refine button colors in light and dark themes and make soft and solid hover and pressed states visible in both frameworks.

## 0.3.0

### Minor Changes

- [`0378906`](https://github.com/midi-zeng/sycee-ui/commit/037890655a135e8d499bf5b0ea73a62aec7e04ba) - Add a Copy component plus imperative `copy()` and low-level `copyText()`
  utilities with localized feedback, icon-only usage, and Clipboard API fallback
  support.

- [`0378906`](https://github.com/midi-zeng/sycee-ui/commit/037890655a135e8d499bf5b0ea73a62aec7e04ba) - Add a Watermark component for React and Vue with multi-line text and image
  marks, configurable tile spacing and rotation, opacity, viewport coverage, and
  non-interactive decorative output. Also add a shared SVG watermark-pattern
  generator.

- [`0378906`](https://github.com/midi-zeng/sycee-ui/commit/037890655a135e8d499bf5b0ea73a62aec7e04ba) - Add English/Chinese localization, framework-agnostic formatting utilities,
  categorized bilingual documentation, refreshed component styling, and the
  Countdown, Carousel, Danmaku, and Marquee components.

- [`0378906`](https://github.com/midi-zeng/sycee-ui/commit/037890655a135e8d499bf5b0ea73a62aec7e04ba) - Add the InfiniteScroll component with React and Vue APIs, localized loading,
  finished and retry states, fixed-height or page scrolling, and shared styles.

## 0.2.1

### Patch Changes

- [`34b7abe`](https://github.com/midi-zeng/sycee-ui/commit/34b7abe3a9a937749e82c959666e8daa8ac92bcd) - Add READMEs for all three packages: installation, quick starts, component tables, imperative API docs and the SCSS token reference.

## 0.2.0

### Minor Changes

- [`c92ffae`](https://github.com/midi-zeng/sycee-ui/commit/c92ffae7a52d06573cdc54854a22a47d8e15639c) - Add the NinePatch component for rendering Android nine-patch images (raw `.9.png` sources and AAPT-compiled PNGs) as stretchable CSS border-image backgrounds. Parsing is delegated to the new `ninepatch-core` runtime dependency.

## 0.1.1

No changes in this release.
