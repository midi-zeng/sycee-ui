import { readdirSync } from 'node:fs';
import { posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { compile } from 'sass';
import type { BuildOptions } from 'vite';
import { splitTokens } from './tokens.ts';

const scss = fileURLToPath(new URL('./scss/', import.meta.url));

// Dependencies expressed through class names or animations instead of JS imports.
const dependencies: Record<string, string[]> = {
  button: ['spin'],
  copy: ['spin', 'button'],
  spinner: ['spin'],
  switch: ['spin'],
  modal: ['fade'],
  drawer: ['fade'],
  image: ['fade'],
};

export function libraryBuild(external: RegExp[]): BuildOptions {
  let tokenImports: Map<string, string[]>;
  return {
    lib: { entry: 'src/index.ts' },
    target: 'es2020',
    sourcemap: true,
    rolldownOptions: {
      external,
      output: [
        {
          format: 'es',
          preserveModules: true,
          preserveModulesRoot: 'src',
          entryFileNames: '[name].js',
          // Keep CSS on the component module so unused re-exports drop both.
          banner({ fileName }) {
            const name = /^components\/([^/]+)\//.exec(fileName)?.[1];
            if (!name) return '';
            const dir = posix.relative(posix.dirname(fileName), 'styles');
            const styles = ['base', ...(dependencies[name] ?? []), name];
            const tokens = new Set(styles.flatMap(style => tokenImports.get(style) ?? []));
            return [...tokens, ...styles]
              .map(style => `import '${dir}/${style}.css';`)
              .join('\n');
          },
        },
        // The same public API for Node SSR, without CSS imports.
        { format: 'es', entryFileNames: 'index.node.js' },
      ],
      plugins: [{
        name: 'sycee-component-styles',
        buildStart() {
          const compileStyle = (source: string) => {
            const result = compile(scss + source, { style: 'compressed', charset: false });
            for (const url of result.loadedUrls) this.addWatchFile(fileURLToPath(url));
            return result.css;
          };
          const styles = new Map<string, string>();
          for (const name of ['base', 'spin', 'fade']) {
            styles.set(name, compileStyle(`_${name}.scss`));
          }
          for (const file of readdirSync(scss + 'components').sort()) {
            const name = /^_(.+)\.scss$/.exec(file)?.[1];
            if (name) styles.set(name, compileStyle('components/' + file));
          }
          const tokens = splitTokens(compileStyle('_tokens.scss'), styles);
          tokenImports = tokens.imports;
          this.emitFile({ type: 'asset', fileName: 'styles.css', source: compileStyle('index.scss') });
          for (const [name, source] of [...styles, ...tokens.files]) {
            this.emitFile({ type: 'asset', fileName: `styles/${name}.css`, source });
          }
        },
      }],
    },
  };
}
