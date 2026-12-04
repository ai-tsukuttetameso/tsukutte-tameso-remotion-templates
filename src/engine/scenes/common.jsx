import React from 'react';
import {Img} from 'remotion';
import {PopText, Sweep, Burst} from '../fx.jsx';
import {enter, ease, sp} from '../motion.js';
export {PopText, Sweep, Burst, enter, ease, sp, Img};
export const lines = (s) => String(s || '').split('\n');
// 場面の中身を置く枠（キャラがいるときは狭くなる）
export const Area = ({ctx, children, style}) => <div style={{position: 'absolute', left: ctx.area.x, top: 0, width: ctx.area.w, height: 1080, ...style}}>{children}</div>;
export const Card = ({p, children, style}) => <div style={{background: '#ffffff', color: '#2b2730', borderRadius: 30, boxShadow: `0 10px 0 ${p.main}55`, position: 'relative', overflow: 'hidden', ...style}}>{children}</div>;
export const Pill = ({p, children, style}) => <div style={{display: 'inline-block', background: p.main, color: p.onMain, borderRadius: 999, padding: '8px 30px', fontWeight: 800, ...style}}>{children}</div>;
export const len = (s) => [...String(s || '')].length;
