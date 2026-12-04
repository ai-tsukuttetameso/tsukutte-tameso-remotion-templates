// 100テンプレのサムネイル（各テンプレの見せ場の1コマ）を public/thumbs に作る
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
import {build} from 'esbuild';
await build({entryPoints: ['src/catalog/catalog.js', 'src/engine/clip.jsx'], bundle: true, format: 'esm', outdir: 'out/.cat', jsx: 'automatic', platform: 'node', external: ['remotion', 'react', '@remotion/*'], logLevel: 'error'});
const {CATALOG, toClip} = await import(path.resolve('out/.cat/catalog/catalog.js'));
const {clipFrames} = await import(path.resolve('out/.cat/engine/clip.js')).catch(() => ({}));
const serve = await bundle({entryPoint: path.resolve('src/root.jsx')});
fs.mkdirSync('public/thumbs', {recursive: true});
const only = process.argv[2] ? process.argv[2].split(',') : null;
for (const t of CATALOG) {
  if (only && !only.includes(t.id)) continue;
  const clip = toClip(t); const props = {clips: [clip], theme: null};
  const comp = await selectComposition({serveUrl: serve, id: 'Project', inputProps: props});
  const frame = Math.min(comp.durationInFrames - 1, Math.round(comp.durationInFrames * 0.78));
  await renderStill({composition: comp, serveUrl: serve, output: `public/thumbs/${t.id}.jpeg`, inputProps: props, frame, imageFormat: 'jpeg', jpegQuality: 70, scale: 0.25});
  console.log('ok', t.id, t.name);
}
