import { posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { compile } from 'sass';
import type { BuildOptions } from 'vite';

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
  const styles = new Set<string>();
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
            return ['tokens', 'base', ...(dependencies[name] ?? []), name]
              .map((style) => {
                styles.add(style);
                return `import '${dir}/${style}.css';`;
              })
              .join('\n');
          },
        },
        // The same public API for Node SSR, without CSS imports.
        { format: 'es', entryFileNames: 'index.node.js' },
      ],
      plugins: [{
        name: 'sycee-component-styles',
        generateBundle(options) {
          if (!options.preserveModules) return;
          const emit = (fileName: string, source: string) => {
            const result = compile(scss + source, { style: 'compressed', charset: false });
            for (const url of result.loadedUrls) this.addWatchFile(fileURLToPath(url));
            this.emitFile({ type: 'asset', fileName, source: result.css });
          };
          emit('styles.css', 'index.scss');
          for (const style of styles) {
            const folder = ['tokens', 'base', 'spin', 'fade'].includes(style) ? '' : 'components/';
            emit(`styles/${style}.css`, `${folder}_${style}.scss`);
          }
        },
      }],
    },
  };
}
