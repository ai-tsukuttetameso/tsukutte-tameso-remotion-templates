// 場面ごとの効果音（動きに合わせた鳴らす位置）。音は tools/make_se.py で自作したもの
import {staticFile} from 'remotion';
const len = (s) => [...String(s || '')].length;
export const SE_NAMES = {pop: 'ぽん', whoosh: 'しゅっ', kira: 'キラーン', jan: 'ジャーン', tick: 'カチッ', pinpon: 'ピンポーン', click: 'ぽちっ', coin: 'チャリーン', pyon: 'ぴょん', don: 'ドン'};
export const seUrl = (name) => {
  const base = typeof window !== 'undefined' && window.__SE_BASE__;
  return base ? `${base}${name}.mp3` : staticFile(`se/${name}.mp3`);
};
const F = 30;
// 返り値：[{at: コマ, se: 名前, v: 音量0〜1}]
export const sceneCues = (scene, q = {}) => {
  const c = []; const add = (at, se, v = 1) => c.push({at: Math.round(at), se, v});
  switch (scene) {
    case 'title': { const n = len(q.title); if (q.layout === '帯') add(0, 'whoosh', 0.8); add(10 + n * 2, 'kira', 0.8); break; }
    case 'list': (q.items || []).forEach((_, i) => add(30 + i * 27, q.layout === 'ふきだし' ? 'pyon' : 'pop', 0.8)); break;
    case 'number': add(6, 'don', 0.7); add(60, 'jan', 0.8); break;
    case 'talk': { let t = 0.3 * F; (q.lines || []).forEach((l) => { add(t, 'pyon', 0.6); t += (1.2 + len(l.text) * 0.09) * F; }); break; }
    case 'countdown': { const from = q.from || 3; for (let i = 0; i < from; i++) add(i * F, 'tick', 0.9); add(from * F, 'jan', 0.9); break; }
    case 'profile': add(0, 'whoosh', 0.6); add(10, 'kira', 0.6); (q.facts || []).forEach((_, i) => add(2 * F + i * 0.9 * F, 'pop', 0.8)); break;
    case 'showcase': add(8, 'kira', 0.8); (q.features || []).forEach((_, i) => add(2.2 * F + i * 0.9 * F, 'pop', 0.8)); break;
    case 'ranking': { const n = (q.items || []).length; add(0, 'don', 0.6);
      (q.items || []).forEach((_, i) => { const order = q.layout === '1位から' ? i : n - 1 - i; add(1.2 * F + order * 1.3 * F, i === 0 ? 'jan' : 'pop', i === 0 ? 0.9 : 0.8); }); break; }
    case 'steps': (q.steps || []).forEach((_, i) => add(F + i * 1.1 * F, 'pop', 0.8)); break;
    case 'news': add(0, q.layout === 'テロップ' ? 'whoosh' : 'pinpon', 0.7); break;
    case 'compare': { const n = Math.max((q.leftPoints || []).length, (q.rightPoints || []).length);
      add(8, 'whoosh', 0.7); add(14, 'don', 0.8); for (let i = 0; i < n; i++) add(1.4 * F + i * 0.8 * F, 'pop', 0.6); if (q.verdict) add((2 + n * 0.8) * F, 'jan', 0.8); break; }
    case 'beforeafter': add(1.6 * F, 'whoosh', 0.8); add(3.2 * F, 'kira', 0.8); break;
    case 'quiz': { const t0 = 2 * F, s = q.seconds || 3; add(0, 'don', 0.6); for (let i = 0; i < s; i++) add(t0 + i * F, 'tick', 0.7); add(t0 + s * F, 'pinpon', 0.9); break; }
    case 'price': add(0, 'whoosh', 0.5); add(1.2 * F, 'coin', 0.9); break;
    case 'ending': add(0, 'kira', 0.6); add(2.4 * F, 'click', 1); if (q.next) add(3.2 * F, 'pop', 0.7); break;
  }
  return c;
};
