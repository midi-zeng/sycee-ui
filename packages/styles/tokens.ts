import { parse } from 'postcss';

function references(css: string) {
  return new Set(Array.from(css.matchAll(/var\(\s*(--sy-[\w-]+)/g), match => match[1]));
}

// Tokens with the same consumers can share a CSS module. Import each module by
// the same path everywhere so the consumer's bundler deduplicates it.
export function splitTokens(source: string, styles: Map<string, string>) {
  const tokens = parse(source);
  const definitions = new Map<string, string>();
  tokens.walkDecls(({ prop, value }) => {
    // Follow dependencies from both light and dark values.
    definitions.set(prop, (definitions.get(prop) ?? '') + ' ' + value);
  });

  const consumers = new Map<string, string[]>();
  for (const [name, css] of styles) {
    const used = references(css);
    // Set iteration also visits newly added dependencies and stops at cycles.
    for (const prop of used) {
      const value = definitions.get(prop);
      if (!value) continue; // Component-local variables, e.g. --sy-tree-depth.
      for (const dependency of references(value)) used.add(dependency);
      const names = consumers.get(prop) ?? [];
      names.push(name);
      consumers.set(prop, names);
    }
  }

  const files = new Map<string, string>();
  const imports = new Map<string, string[]>();
  tokens.walkRules(rule => {
    const groups = new Map<string, string[]>();
    rule.walkDecls(({ prop, value }) => {
      const names = consumers.get(prop);
      if (!names) return;
      const key = names.join(',');
      const declarations = groups.get(key) ?? [];
      declarations.push(`${prop}:${value}`);
      groups.set(key, declarations);
    });
    for (const [key, declarations] of groups) {
      const file = `tokens/${files.size}`;
      files.set(file, `${rule.selector}{${declarations.join(';')}}`);
      for (const name of key.split(',')) {
        const list = imports.get(name) ?? [];
        list.push(file);
        imports.set(name, list);
      }
    }
  });
  return { files, imports };
}
