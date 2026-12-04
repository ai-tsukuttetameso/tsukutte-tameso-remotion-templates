import {useEffect, useState} from 'react';
import {continueRender, delayRender} from 'remotion';
import {FONT_CSS, FONTS} from './theme.js';
// Google Fonts を1回だけ読みこみ、使う文字の分が読めるまで書き出しを待つ
let linked = false;
export const useFonts = (text = '') => {
  const [h] = useState(() => delayRender('fonts', {timeoutInMilliseconds: 20000}));
  useEffect(() => {
    if (typeof document === 'undefined') { continueRender(h); return; }
    if (!linked) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = FONT_CSS; document.head.appendChild(l); linked = true; }
    const sample = (text || 'あいうアイウ漢字ABC123').slice(0, 2000);
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      for (let i = 0; i < 50 && ![...document.styleSheets].some((s) => (s.href || '').includes('fonts.googleapis')); i++) await wait(100);
      await Promise.all(Object.values(FONTS).flatMap((f) => ['500', '700', '900', '400'].map((w) => document.fonts.load(`${w} 40px ${f}`, sample).catch(() => {}))));
      await document.fonts.ready;
    })().finally(() => continueRender(h));
  }, []);
};
