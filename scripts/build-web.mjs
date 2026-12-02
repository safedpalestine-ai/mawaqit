// يبني مجلد www: ينسخ الصفحة، ويجمّع مكتبات المواقيت والتنبيهات، وينسخ الخطوط محلياً
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

fs.rmSync('www', { recursive: true, force: true });
fs.mkdirSync('www/fonts', { recursive: true });
fs.copyFileSync('src/index.html', 'www/index.html');

await build({
  entryPoints: ['src/native-entry.js'],
  bundle: true,
  minify: true,
  format: 'iife',
  outfile: 'www/native.js',
});

const fonts = [
  ['@fontsource/amiri', ['400.css', '700.css']],
  ['@fontsource/ibm-plex-sans-arabic', ['400.css', '600.css']],
];
let css = '';
for (const [pkg, files] of fonts) {
  for (const f of files) {
    let t = fs.readFileSync(path.join('node_modules', pkg, f), 'utf8');
    t = t.replace(/url\(\.\/files\/([^)]+?\.woff2)\) format\('woff2'\),\s*url\([^)]+\) format\('woff'\)/g, (m, name) => {
      fs.copyFileSync(path.join('node_modules', pkg, 'files', name), path.join('www/fonts', name));
      return `url(fonts/${name}) format('woff2')`;
    });
    css += t + '\n';
  }
}
fs.writeFileSync('www/fonts.css', css);
console.log('web build done');
