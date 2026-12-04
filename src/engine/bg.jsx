import React from 'react';
import {AbsoluteFill, random} from 'remotion';
// 背景。ブラウザ書き出しでも崩れないよう、くり返し模様はSVGで描く
export const Background = ({type, p, f}) => {
  const grad = <AbsoluteFill style={{background: `linear-gradient(160deg, ${p.bg1}, ${p.bg2} 60%, ${p.bg1})`}} />;
  const W = 1920, H = 1080;
  const svg = (children) => <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>{children}</svg>;
  let layer = null;
  if (type === 'ドット') { const o = (f * 0.8) % 60; layer = svg(Array.from({length: 34 * 20}).map((_, i) => <circle key={i} cx={(i % 34) * 60 - o} cy={Math.floor(i / 34) * 60 - o + ((i % 34) % 2) * 30} r={6} fill={p.main} opacity={0.14} />)); }
  if (type === 'ストライプ') { const o = (f * 1.2) % 120; layer = svg(Array.from({length: 30}).map((_, i) => <rect key={i} x={i * 120 - 600 + o} y={-200} width={60} height={1600} fill={p.main} opacity={0.08} transform="rotate(30 960 540)" />)); }
  if (type === 'チェック') { layer = svg(Array.from({length: 24 * 14}).map((_, i) => ((i % 24) + Math.floor(i / 24)) % 2 ? <rect key={i} x={(i % 24) * 84} y={Math.floor(i / 24) * 84} width={84} height={84} fill={p.sub} opacity={0.55} /> : null)); }
  if (type === '集中線') { layer = svg(Array.from({length: 48}).map((_, i) => { const a = (i / 48) * Math.PI * 2 + f * 0.004; return <polygon key={i} points={`960,540 ${960 + Math.cos(a) * 1800},${540 + Math.sin(a) * 1800} ${960 + Math.cos(a + 0.06) * 1800},${540 + Math.sin(a + 0.06) * 1800}`} fill="#ffffff" opacity={0.28} />; })); }
  if (type === 'なみ') { layer = svg([0, 1, 2].map((k) => { const y = 700 + k * 110, ph = f * 0.04 + k; let d = `M0 ${H}`; for (let x = 0; x <= W; x += 40) d += ` L${x} ${y + Math.sin(x / 180 + ph) * 26}`; d += ` L${W} ${H} Z`; return <path key={k} d={d} fill={k === 1 ? p.sub : p.main} opacity={0.12 + k * 0.05} />; })); }
  if (type === 'キラキラ') { layer = svg(Array.from({length: 40}).map((_, i) => { const k = Math.max(0, Math.sin(f * (0.04 + random(`b${i}`) * 0.06) + i)); const x = random(`x${i}`) * W, y = random(`y${i}`) * H, s = 6 + 14 * random(`s${i}`) * k; return <path key={i} d={`M${x} ${y - s} Q${x + s * .15} ${y - s * .15} ${x + s} ${y} Q${x + s * .15} ${y + s * .15} ${x} ${y + s} Q${x - s * .15} ${y + s * .15} ${x - s} ${y} Q${x - s * .15} ${y - s * .15} ${x} ${y - s}Z`} fill={i % 3 ? '#ffffff' : p.main} opacity={k * 0.9} />; })); }
  if (type === 'ノート') { layer = svg(<>{Array.from({length: 18}).map((_, i) => <line key={i} x1={0} x2={W} y1={80 + i * 60} y2={80 + i * 60} stroke={p.main} strokeOpacity={0.15} strokeWidth={2} />)}<line x1={160} x2={160} y1={0} y2={H} stroke={p.accent} strokeOpacity={0.35} strokeWidth={3} /></>); }
  if (type === 'まる') { layer = svg(Array.from({length: 14}).map((_, i) => { const r = 60 + random(`r${i}`) * 180; return <circle key={i} cx={random(`cx${i}`) * W + Math.sin(f * 0.01 + i) * 30} cy={random(`cy${i}`) * H + Math.cos(f * 0.012 + i) * 30} r={r} fill={i % 2 ? p.main : p.accent} opacity={0.08} />; })); }
  if (type === 'むじ') return <AbsoluteFill style={{background: p.bg2}} />;
  return <>{grad}{layer}</>;
};

// 前にかぶせる飾り
export const Deco = ({type, p, f}) => {
  if (!type || type === 'なし') return null;
  const W = 1920, H = 1080;
  if (type === '紙ふぶき') return <svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>{Array.from({length: 46}).map((_, i) => {
    const sp = 2 + random(`cs${i}`) * 4, y = ((random(`cy${i}`) * H + f * sp) % (H + 60)) - 30, x = random(`cx${i}`) * W + Math.sin(f * 0.05 + i) * 30;
    return <rect key={i} x={x} y={y} width={14} height={8} rx={2} fill={[p.main, p.accent, p.sub, '#ffd166'][i % 4]} transform={`rotate(${f * 4 + i * 37} ${x} ${y})`} opacity={0.85} />; })}</svg>;
  if (type === 'あわ') return <svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>{Array.from({length: 22}).map((_, i) => {
    const sp = 1 + random(`as${i}`) * 2.5, r = 10 + random(`ar${i}`) * 30, y = H + 40 - ((random(`ay${i}`) * H + f * sp) % (H + 80));
    return <circle key={i} cx={random(`ax${i}`) * W + Math.sin(f * 0.03 + i) * 20} cy={y} r={r} fill="none" stroke={p.main} strokeOpacity={0.35} strokeWidth={3} />; })}</svg>;
  // キラキラ
  return <svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>{Array.from({length: 16}).map((_, i) => {
    const k = Math.max(0, Math.sin(f * (0.05 + random(`d${i}`) * 0.07) + i * 1.7)); const x = random(`dx${i}`) * W, y = random(`dy${i}`) * H, s = 8 + 18 * k;
    return <path key={i} d={`M${x} ${y - s} Q${x + s * .15} ${y - s * .15} ${x + s} ${y} Q${x + s * .15} ${y + s * .15} ${x} ${y + s} Q${x - s * .15} ${y + s * .15} ${x - s} ${y} Q${x - s * .15} ${y - s * .15} ${x} ${y - s}Z`} fill={i % 2 ? '#fff6a8' : '#ffffff'} opacity={k} />; })}</svg>;
};
