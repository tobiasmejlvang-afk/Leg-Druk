// node scripts/portable.mjs [output.html] – build one file that also works via file://.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, extname, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const index = resolve(root, 'index.html');
const out = resolve(process.argv[2] ?? resolve(root, 'dist/Kvitteringen-tak.html'));
if (out === index || extname(out).toLowerCase() !== '.html') throw new Error('Choose a separate HTML output file');

const read = file => readFileSync(file, 'utf8');
const types = { '.woff2': 'font/woff2', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
function dataURL(file) {
  const mime = types[extname(file)];
  if (!mime) throw new Error(`Unknown asset type: ${file}`);
  return `data:${mime};base64,${readFileSync(file, 'base64')}`;
}

function stylesheet(file) {
  const local = path => resolve(dirname(file), path);
  return read(file)
    .replace(/@import\s+(?:url\(\s*)?["']([^"']+)["']\s*\)?\s*;/gi, (_, path) =>
      path.startsWith('https://fonts.googleapis.com/') ? '' : stylesheet(local(path)))
    .replace(/url\(\s*["']?([^"')\s]+)["']?\s*\)/gi, (original, path) =>
      /^(data:|#)/.test(path) ? original : `url("${dataURL(local(path))}")`);
}

// Leg & Druk uses named imports and exported declarations in an acyclic graph.
// Each module keeps its private scope. Emit shared dependencies only once.
const ids = new Map();
const blocks = [];
function bundle(file) {
  if (ids.has(file)) return ids.get(file);
  const id = `__module${ids.size}`;
  ids.set(file, id);
  const names = [];
  const source = read(file)
    .replace(/^if\s*\(.*navigator\.serviceWorker\.register\(.*$/gm, '')
    .replace(/^import\s*\{([^}]+)\}\s*from\s*['"]([^'"]+)['"];?/gm, (_, members, path) => {
      const dep = bundle(resolve(dirname(file), path));
      return `const { ${members.trim().replace(/\s+as\s+/g, ': ')} } = ${dep};`;
    })
    .replace(/^export\s+((?:const|let|class|(?:async\s+)?function)\s+([\w$]+))/gm, (_, declaration, name) => {
      names.push(name);
      return declaration;
    })
    .replaceAll('./public/bon.webp', () => dataURL(resolve(root, 'public/bon.webp')));
  if (/^(import|export)\s/m.test(source)) throw new Error(`Unsupported module syntax in ${file}`);
  blocks.push(`const ${id} = (() => {\n${source}\nreturn { ${names.join(', ')} };\n})();`);
  return id;
}

const fonts = resolve(root, 'public/fonts');
const licenses = readdirSync(fonts).filter(name => /-license\.txt$/i.test(name)).sort()
  .map(name => `<!-- ${name}\n${read(resolve(fonts, name)).replaceAll('-->', '-- >')}\n-->`).join('\n');

const html = read(index)
  .replace('<html ', '<html data-start="kiosk" ')
  .replace(/<link rel="manifest"[^>]*>/, '')
  .replace('./public/favicon.svg', () => dataURL(resolve(root, 'public/favicon.svg')))
  .replace(/<link rel="stylesheet" href="([^"]+)"[^>]*>/g, (_, path) =>
    `<style>\n${stylesheet(resolve(root, path)).replace(/<\/style/gi, '<\\/style')}\n</style>`)
  .replace('</head>', () => `${licenses}\n</head>`)
  .replace(/<script type="module" src="([^"]+)"><\/script>/, (_, path) => {
    bundle(resolve(root, path));
    const js = blocks.join('\n').replace(/<\/script/gi, '<\\/script');
    return `<script>\n(() => {\n'use strict';\n${js}\n})();\n</script>`;
  });
if (!blocks.length || html.includes('navigator.serviceWorker.register')) throw new Error('Check the app entry point');
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, html);
console.log(`Offline HTML: ${out}`);
