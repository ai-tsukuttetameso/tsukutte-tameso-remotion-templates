import {spring, interpolate} from 'remotion';
// 登場のしかた。enter(f, 開始フレーム, fps, 動き名) → style
export const enter = (f, start, fps, m = 'ぽよん', dir = 1) => {
  const d = f - start;
  const s = spring({frame: d, fps, config: m === 'ドン' ? {damping: 7, mass: 0.5, stiffness: 220} : m === 'ふわっと' ? {damping: 20} : {damping: 10, mass: 0.5}});
  const lin = interpolate(d, [0, 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const op = Math.min(1, Math.max(0, d / 6));
  switch (m) {
    case 'スライド': return {transform: `translateX(${(1 - s) * 700 * dir}px)`, opacity: op};
    case 'ズーム': return {transform: `scale(${0.3 + 0.7 * s})`, opacity: op};
    case 'くるっと': return {transform: `rotate(${(1 - s) * -200}deg) scale(${s})`, opacity: op};
    case 'ふわっと': return {transform: `translateY(${(1 - lin) * 60}px)`, opacity: lin};
    case 'ドン': return {transform: `scale(${2.2 - 1.2 * s})`, opacity: Math.min(1, s * 3)};
    default: return {transform: `scale(${s}) translateY(${(1 - s) * 40}px)`, opacity: op};
  }
};
export const ease = (f, a, b, from = 0, to = 1) => interpolate(f, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
export const sp = (f, start, fps, damping = 10) => spring({frame: f - start, fps, config: {damping, mass: 0.5}});
