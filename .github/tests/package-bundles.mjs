import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createElement } from 'react';
import { renderToString as renderReact } from 'react-dom/server';
import { h, version } from 'vue';
import { renderToString as renderVue } from 'vue/server-renderer';
import { Button as ReactButton } from '@sycee-ui/react';
import { Button as VueButton } from '@sycee-ui/vue';
import manifest from '@sycee-ui/vue/package.json' with { type: 'json' };

// Run inside the isolated consumer, without @sycee-ui/styles or a CSS loader.
assert.equal(manifest.peerDependencies.vue, `>=${version}`);
assert.match(renderReact(createElement(ReactButton, null, 'Save')), /sy-button/);
assert.match(await renderVue(h(VueButton, null, () => 'Save')), /sy-button/);

// Exercise the versions used by the docs and the library against packed files.
for (const vite of process.argv.slice(2)) {
  const { build, version } = await import(vite);
  for (const framework of ['react', 'vue']) {
    const pkg = `@sycee-ui/${framework}`;
    async function bundle(names, full = false) {
      const input = resolve('entry.js');
      await writeFile(input, `
        import { ${names} } from '${pkg}';
        ${full ? `import '${pkg}/styles.css';` : ''}
        console.log(${names});
      `);
      const { output } = await build({
        configFile: false,
        logLevel: 'error',
        build: {
          write: false,
          rollupOptions: { input, external: [/^react(\/|$)/, /^react-dom(\/|$)/, /^vue$/] },
        },
      });
      const js = output.filter(x => x.type === 'chunk').map(x => x.code).join('');
      const css = output.filter(x => x.fileName.endsWith('.css')).map(x => x.source).join('');
      console.log(`Vite ${version} ${pkg} ${full ? 'full CSS' : names}: ${js.length} JS, ${css.length} CSS`);
      return { js, css };
    }

    const button = await bundle('Button');
    assert.match(button.js, /sy-button/);
    assert.match(button.css, /\.sy-button\{/);
    assert.match(button.css, /--sy-color-primary:/);
    assert.doesNotMatch(button.js + button.css, /sy-(table|modal|upload|input|switch|spinner)/);

    const hook = await bundle('useMediaQuery');
    assert.equal(hook.css, '');
    assert.doesNotMatch(hook.js, /sy-(button|table|modal)/);

    const { css } = await bundle('Copy, Drawer, Spinner, Switch');
    for (const name of ['copy', 'button', 'drawer', 'spinner', 'switch', 'icon']) {
      assert.ok(css.includes(`.sy-${name}`), `Missing ${name} styles`);
    }
    for (const animation of ['spin', 'fade-in', 'fade-out']) {
      assert.equal(css.split(`@keyframes sy-${animation}{`).length, 2, animation);
    }
    assert.doesNotMatch(css, /sy-modal/);
    const modal = await bundle('Modal');
    assert.match(modal.css, /\.sy-modal\{/);
    assert.match(modal.css, /\.sy-button\{/);
    const full = await bundle('Button', true);
    assert.match(full.css, /\.sy-table\{/);
    assert.doesNotMatch(full.js, /sy-table/);
  }
}
