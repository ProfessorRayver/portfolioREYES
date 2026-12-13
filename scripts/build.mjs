#!/usr/bin/env node
/* Assembles index.html from src/template.html and the files in src/partials/.
   No dependencies.

     node scripts/build.mjs           build once
     node scripts/build.mjs --watch   rebuild when src/, css/ or js/ change
     node scripts/build.mjs --check   fail if index.html is out of date

   index.html is generated and committed, so the site can be hosted as plain
   static files. Edit the files in src/, css/ and js/ instead of index.html. */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'src');
const out = path.join(root, 'index.html');

// Load order matters: tokens and layout first, sections after, lightbox last.
const STYLES = [
  'base', 'layout', 'components',
  'sections/hero', 'sections/about', 'sections/experience', 'sections/skills',
  'sections/certificates', 'sections/achievements', 'sections/education',
  'sections/gallery', 'sections/contact',
  'lightbox',
];

const read = (file) => fs.readFileSync(file, 'utf8');

function listFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? listFiles(full) : [full];
  });
}

// Short content hash used as a cache-buster, so browsers never pair new
// markup with stale CSS/JS. It only changes when those files change.
function assetVersion() {
  const hash = crypto.createHash('md5');
  const files = [
    ...STYLES.map((name) => path.join(root, 'css', `${name}.css`)),
    ...listFiles(path.join(root, 'js')).filter((f) => f.endsWith('.js')).sort(),
  ];
  files.forEach((f) => hash.update(read(f)));
  return hash.digest('hex').slice(0, 8);
}

function resolveIncludes(template) {
  return template.replace(/^([ \t]*)<!-- @include (\S+) -->[ \t]*$/gm, (_, indent, file) => {
    const full = path.join(src, file);
    if (!fs.existsSync(full)) throw new Error(`Missing include: src/${file}`);
    return read(full)
      .replace(/\s+$/, '')
      .split('\n')
      .map((line) => (line.trim() ? indent + line : line))
      .join('\n');
  });
}

function render() {
  const v = assetVersion();
  const links = STYLES.map((name) => `<link rel="stylesheet" href="css/${name}.css?v=${v}" />`).join('\n  ');
  return resolveIncludes(read(path.join(src, 'template.html')))
    .replace('<link rel="stylesheet" href="__CSS__" />', links)
    .replace('__JS__', `js/main.js?v=${v}`);
}

const mode = process.argv[2];

if (mode === '--check') {
  const current = fs.existsSync(out) ? read(out) : '';
  if (current !== render()) {
    console.error('index.html is out of date. Run: node scripts/build.mjs');
    process.exit(1);
  }
  console.log('index.html is up to date.');
} else {
  const build = () => {
    fs.writeFileSync(out, render());
    console.log(`Built index.html (${new Date().toLocaleTimeString()})`);
  };
  build();

  if (mode === '--watch') {
    let timer;
    ['src', 'css', 'js'].forEach((dir) => {
      fs.watch(path.join(root, dir), { recursive: true }, () => {
        clearTimeout(timer);
        timer = setTimeout(() => { try { build(); } catch (e) { console.error(e.message); } }, 100);
      });
    });
    console.log('Watching src/, css/ and js/ for changes...');
  }
}
