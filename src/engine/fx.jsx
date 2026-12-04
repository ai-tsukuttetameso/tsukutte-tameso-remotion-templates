import React from 'react';
import {random, spring, interpolate} from 'remotion';

export const Star = ({x, y, size = 30, color = '#fff6a8', rot = 0, opacity = 1}) => (
  <svg style={{position: 'absolute', left: x - size / 2, top: y - size / 2, overflow: 'visible', opacity, pointerEvents: 'none'}} width={size} height={size} viewBox="-50 -50 100 100">
    <path transform={`rotate(${rot})`} d="M0 -50 Q8 -8 50 0 Q8 8 0 50 Q-8 8 -50 0 Q-8 -8 0 -50Z" fill={color} style={{filter: `drop-shadow(0 0 8px ${color})`}} />
  </svg>
);

export const Twinkles = ({f, n = 10, w, h, seed = 's', color = '#fff', minS = 12, maxS = 30}) => (
  <>{Array.from({length: n}).map((_, i) => {
    const k = Math.max(0, Math.sin(f * (0.05 + random(`${seed}v${i}`) * 0.08) + random(`${seed}p${i}`) * 6.28));
    return <Star key={i} x={random(`${seed}x${i}`) * w} y={random(`${seed}y${i}`) * h} size={minS + (maxS - minS) * random(`${seed}s${i}`) * (0.4 + 0.6 * k)} rot={f * 2} opacity={k} color={color} />;
  })}</>
);

export const Burst = ({f, start, x, y, n = 12, dist = 160, seed = 'b', colors = ['#fff6a8', '#ffb3d9', '#a8f0ff'], len = 26}) => {
  const d = f - start; if (d < 0 || d > len) return null;
  const p = d / len;
  return <>{Array.from({length: n}).map((_, i) => {
    const a = (i / n) * Math.PI * 2 + random(`${seed}a${i}`) * 0.5;
    const r = dist * (0.5 + random(`${seed}r${i}`) * 0.6) * (1 - Math.pow(1 - p, 3));
    return <Star key={i} x={x + Math.cos(a) * r} y={y + Math.sin(a) * r} size={34 * (1 - p) + 6} rot={d * 12} opacity={1 - p} color={colors[i % colors.length]} />;
  })}</>;
};

// 1文字ずつぴょこっと出る文字。改行は \n
export const PopText = ({f, start, text = '', fps, color = '#fff', step = 1.2, rise = 30}) => (
  <>{[...String(text)].map((ch, i) => {
    if (ch === '\n') return <br key={i} />;
    const s = spring({frame: f - start - i * step, fps, config: {damping: 10, mass: 0.4}});
    return <span key={i} style={{display: 'inline-block', whiteSpace: 'pre', color, transform: `translateY(${(1 - s) * rise}px) scale(${0.4 + 0.6 * s})`, opacity: Math.min(1, s * 1.5)}}>{ch}</span>;
  })}</>
);

export const Sweep = ({f, start, dur = 22, opacity = 0.55}) => {
  const d = f - start; if (d < 0 || d > dur) return null;
  return <div style={{position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 'inherit', pointerEvents: 'none'}}>
    <div style={{position: 'absolute', top: '-20%', left: `${interpolate(d, [0, dur], [-30, 120])}%`, width: '18%', height: '140%', transform: 'rotate(18deg)',
      background: `linear-gradient(90deg, transparent, rgba(255,255,255,${opacity}), transparent)`}} /></div>;
};

export const ease = (f, a, b, from = 0, to = 1) => interpolate(f, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
export const pop = (f, start, fps, damping = 10) => spring({frame: f - start, fps, config: {damping, mass: 0.5}});
export const FONT = '"Hiragino Maru Gothic ProN", "Hiragino Sans", "Noto Sans JP", sans-serif';
