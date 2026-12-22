#!/usr/bin/env node
// node build.mjs -> index.html, game.js, fonts/ for GitHub Pages (these files are committed)
import { build } from 'esbuild';
import { readFileSync as rd, writeFileSync as wr, mkdirSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const F = [['Tilt Neon', 400, 'tilt-neon/files/tilt-neon-latin-400-normal.woff2', 'U+0-24F'], ['Figtree', 500, 'figtree/files/figtree-latin-500-normal.woff2'], ['Figtree', 600, 'figtree/files/figtree-latin-600-normal.woff2'], ['Figtree', 700, 'figtree/files/figtree-latin-700-normal.woff2'], ['Figtree', 500, 'figtree/files/figtree-latin-ext-500-normal.woff2', 1], ['Figtree', 600, 'figtree/files/figtree-latin-ext-600-normal.woff2', 1], ['Figtree', 700, 'figtree/files/figtree-latin-ext-700-normal.woff2', 1], ['Tilt Neon', 400, 'tilt-neon/files/tilt-neon-latin-ext-400-normal.woff2', 1]];
mkdirSync('fonts', { recursive: true });
const face = F.map(([n, w, f, ext]) => { const b = f.split('/').pop(); copyFileSync('node_modules/@fontsource/' + f, 'fonts/' + b); return `@font-face{font-family:"${n}";font-weight:${w};font-display:swap;src:url(fonts/${b}) format("woff2");unicode-range:${ext === 1 ? 'U+100-24F,U+1E00-1EFF' : 'U+0-FF,U+2000-206F,U+20AC,U+2122'}}`; }).join('');
const js = (await build({ entryPoints: ['src/main.js'], bundle: true, minify: !process.argv.includes('--dev'), write: false, format: 'iife', target: 'es2020', legalComments: 'none' })).outputFiles[0].text, css = rd('src/style.css', 'utf8').replace(/\n+/g, '\n'), v = createHash('sha1').update(js + css).digest('hex').slice(0, 8);
wr('game.js', js); wr('index.html', rd('src/index.html', 'utf8').replace('<!-- @head -->', '<link rel="icon" href="icons/icon-192.png"><link rel="apple-touch-icon" href="icons/icon-192.png"><link rel="manifest" href="manifest.webmanifest">').replace('/* @css */', () => face + css).replace('<!-- @js -->', `<script src="game.js?v=${v}"></script>`)); console.log('built', v, (js.length / 1024) | 0, 'KB');
