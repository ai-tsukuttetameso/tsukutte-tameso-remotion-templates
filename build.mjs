// 編集画面を1つのJSにまとめる（dist/editor.js）。--standalone でCSSとJSを埋めこんだ1枚のHTMLも作る
import {build} from 'esbuild';
import fs from 'node:fs';
await build({entryPoints: ['editor/editor.jsx'], bundle: true, minify: true, format: 'iife', outfile: 'dist/editor.js',
  jsx: 'automatic', loader: {'.js': 'jsx'}, define: {'process.env.NODE_ENV': '"production"'}, logLevel: 'warning'});
if (process.argv.includes('--standalone')) {
  const css = fs.readFileSync('editor/style.css', 'utf8'), js = fs.readFileSync('dist/editor.js', 'utf8').replace(/<\/script/gi, '<\\/script');
  fs.writeFileSync('dist/standalone.html', `<title>Remotion テンプレ編集</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n<style>${css}</style>\n<div id="root"></div>\n<script>${js}</script>\n`);
}
await build({entryPoints: ['editor/selftest.jsx'], bundle: true, minify: true, format: 'iife', outfile: 'dist/selftest.js',
  jsx: 'automatic', loader: {'.js': 'jsx'}, define: {'process.env.NODE_ENV': '"production"'}, logLevel: 'warning'});
// GitHub Pages 用（docs/）：1枚のHTML＋サムネ・キャラ・効果音
if (process.argv.includes('--pages')) {
  const css = fs.readFileSync('editor/style.css', 'utf8'), js = fs.readFileSync('dist/editor.js', 'utf8').replace(/<\/script/gi, '<\\/script');
  fs.rmSync('docs', {recursive: true, force: true}); fs.mkdirSync('docs');
  fs.writeFileSync('docs/index.html', `<!doctype html>\n<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<title>つくってためそ 動画テンプレ</title>\n<meta name="description" content="100個のテンプレをならべて、ブラウザだけで動画（MP4）を作れる道具">\n<style>${css}</style></head><body><div id="root"></div>\n<script>${js}</script></body></html>\n`);
  for (const d of ['thumbs', 'charas', 'se']) fs.cpSync(`public/${d}`, `docs/${d}`, {recursive: true, filter: (src) => !/_test_/.test(src)});
  fs.writeFileSync('docs/.nojekyll', '');
}
console.log('built');
