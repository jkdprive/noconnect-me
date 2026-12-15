// Build a standalone static site with self-hosted, openly licensed Fontsource fonts.
// Install dependencies using npm install in the project root first.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'dist');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const name of ['index.html', 'styles.css', 'script.js', 'CNAME', '.nojekyll', 'assets']) {
  fs.cpSync(path.join(root, name), path.join(out, name), { recursive: true });
}
const target = path.join(out, 'assets', 'fonts');
fs.mkdirSync(target, { recursive: true });
const families = {
  'cinzel': [400, 500, 600],
  'cormorant-garamond': [400, 500, 600],
  'montserrat': [300, 400, 500],
};
let css = '/* Locally served Fontsource webfonts, SIL Open Font License 1.1. */\n';
for (const [family, weights] of Object.entries(families)) {
  const source = path.join(root, 'node_modules', '@fontsource', family);
  const dest = path.join(target, family);
  fs.mkdirSync(path.join(dest, 'files'), { recursive: true });
  fs.copyFileSync(path.join(source, 'LICENSE'), path.join(dest, 'LICENSE'));
  for (const weight of weights) {
    // The full stylesheet contains Unicode ranges for every supported subset.
    const original = fs.readFileSync(path.join(source, weight + '.css'), 'utf8');
    let found = 0;
    const rewritten = original.replace(/\.\/files\/([\w.-]+\.(?:woff2|woff))\b/g, (_, name) => {
      fs.copyFileSync(path.join(source, 'files', name), path.join(dest, 'files', name));
      found++;
      return './' + family + '/files/' + name;
    });
    if (!found || !rewritten.includes('@font-face')) throw new Error('Missing font sources: ' + family + ' ' + weight);
    css += '\n' + rewritten + '\n';
  }
}
fs.writeFileSync(path.join(target, 'fonts.css'), css);
console.log('Static site built in dist/ with local fonts.');
