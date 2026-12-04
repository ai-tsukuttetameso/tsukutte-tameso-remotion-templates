import React from 'react';
import {Area, Card, Pill, PopText, Sweep, Burst, enter, ease, sp, Img, len} from './common.jsx';

// 1. タイトル
export const title = {
  name: 'タイトル', duration: (q) => 3.2 + len(q.title) * 0.05,
  fields: [{key: 'label', label: '小さい見出し', type: 'text'}, {key: 'title', label: 'タイトル（改行できます）', type: 'textarea'}, {key: 'subtitle', label: 'サブタイトル', type: 'text'},
    {key: 'image', label: '画像（なくてもOK）', type: 'image'}, {key: 'size', label: '文字の大きさ', type: 'number', min: 60, max: 240, step: 5},
    {key: 'layout', label: 'レイアウト', type: 'select', options: ['まんなか', 'ひだり', '帯', 'わく']}],
  Component: ({label, title, subtitle, image, size = 140, layout = 'まんなか', ctx}) => {
    const {f, fps, p, m} = ctx; const n = len(title);
    const left = layout === 'ひだり';
    const box = layout === 'わく' ? {border: `10px solid ${p.main}`, borderRadius: 40, padding: '40px 80px', background: `${p.bg1}e6`} : {};
    const band = layout === '帯';
    return <Area ctx={ctx} style={{display: 'flex', flexDirection: 'column', alignItems: left ? 'flex-start' : 'center', justifyContent: 'center', padding: left ? '0 140px' : 0, boxSizing: 'border-box'}}>
      {band && <div style={{position: 'absolute', left: 0, right: 0, top: 540 - size * 0.9, height: size * 1.8, background: p.main, transform: `scaleX(${ease(f, 0, 14)})`, transformOrigin: 'left'}} />}
      {image && <Img src={image} style={{height: 280, objectFit: 'contain', marginBottom: 16, ...enter(f, 4, fps, m)}} />}
      {label && <div style={{...enter(f, 2, fps, 'ふわっと')}}><Pill p={p} style={{fontSize: 40, marginBottom: 18, background: band ? '#fff' : p.main, color: band ? p.main : p.onMain}}>{label}</Pill></div>}
      <div style={{position: 'relative', fontSize: size, fontWeight: 900, lineHeight: 1.2, textAlign: left ? 'left' : 'center', ...box, ...(layout === 'わく' ? enter(f, 0, fps, m) : {})}}>
        <PopText f={f} start={8} fps={fps} text={title} color={band ? p.onMain : p.text} step={Math.max(0.8, 2.4 - n * 0.06)} rise={60} />
        <Sweep f={f} start={10 + n * 2} />
      </div>
      {subtitle && <div style={{marginTop: 26, fontSize: 50, fontWeight: 700, opacity: ease(f, 20 + n, 32 + n), transform: `translateY(${(1 - ease(f, 20 + n, 32 + n)) * 30}px)`, color: band ? p.text : p.text}}>{subtitle}</div>}
      <Burst f={f} start={10 + n * 2} x={ctx.area.w / 2} y={540} n={16} dist={520} seed="t" colors={[p.main, p.accent, '#fff6a8']} />
    </Area>;
  },
};

// 2. 箇条書き
export const list = {
  name: '箇条書き', duration: (q) => 1.4 + (q.items || []).length * 0.9 + 1.4,
  fields: [{key: 'heading', label: '見出し', type: 'text'}, {key: 'items', label: '項目（6つまで）', type: 'strings', max: 6},
    {key: 'layout', label: 'レイアウト', type: 'select', options: ['カード', 'チェック', '番号', 'ふきだし']}],
  Component: ({heading, items = [], layout = 'カード', ctx}) => {
    const {f, fps, p, m} = ctx; const n = items.length; const h = Math.min(150, 720 / Math.max(1, n));
    return <Area ctx={ctx}>
      <div style={{position: 'absolute', left: 120, top: 70, fontSize: 76, fontWeight: 900, ...enter(f, 0, fps, 'ふわっと')}}>{heading}
        <div style={{height: 14, borderRadius: 7, background: p.main, width: `${ease(f, 6, 22) * 100}%`, marginTop: 6}} /></div>
      {items.map((it, i) => { const s = 30 + i * 27; const bub = layout === 'ふきだし';
        return <div key={i} style={{position: 'absolute', left: bub && i % 2 ? 360 : 140, top: 230 + i * (h + 16), width: ctx.area.w - 520, height: h, ...enter(f, s, fps, m, i % 2 ? -1 : 1)}}>
          <Card p={p} style={{height: '100%', display: 'flex', alignItems: 'center', gap: 26, padding: '0 34px', borderRadius: bub ? 60 : 26}}>
            {layout !== 'ふきだし' && <div style={{width: h * 0.62, height: h * 0.62, flex: 'none', borderRadius: layout === '番号' ? '50%' : 18, background: p.main, color: p.onMain, fontSize: h * 0.4, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${sp(f, s + 5, fps, 6)})`}}>{layout === '番号' ? i + 1 : layout === 'チェック' ? '✓' : '●'}</div>}
            <div style={{fontSize: Math.min(56, h * 0.42), fontWeight: 800}}>{it}</div>
            <Sweep f={f} start={s + 12} />
          </Card></div>; })}
    </Area>;
  },
};

// 3. 大きな数字
export const number = {
  name: '大きな数字', duration: () => 4,
  fields: [{key: 'label', label: '上の文字', type: 'text'}, {key: 'prefix', label: '数字の前（例：約）', type: 'text'}, {key: 'value', label: '数字', type: 'number', min: 0, max: 100000, step: 1},
    {key: 'unit', label: '単位', type: 'text'}, {key: 'note', label: '下の文字', type: 'text'}],
  Component: ({label, prefix, value = 100, unit, note, ctx}) => {
    const {f, fps, p, m} = ctx; const k = ease(f, 10, 60); const v = Math.round(value * (1 - Math.pow(1 - k, 3)));
    return <Area ctx={ctx} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontSize: 60, fontWeight: 800, ...enter(f, 0, fps, 'ふわっと')}}>{label}</div>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 16, color: p.main, fontWeight: 900, ...enter(f, 6, fps, m)}}>
        <span style={{fontSize: 90}}>{prefix}</span><span style={{fontSize: 300, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{v.toLocaleString()}</span><span style={{fontSize: 110}}>{unit}</span></div>
      <div style={{fontSize: 48, fontWeight: 700, marginTop: 20, opacity: ease(f, 62, 74)}}>{note}</div>
      <Burst f={f} start={60} x={ctx.area.w / 2} y={540} n={20} dist={560} seed="n" colors={[p.main, p.accent, '#fff6a8']} />
    </Area>;
  },
};

// 4. しゃべる（ふきだし。キャラと一緒に）
export const talk = {
  name: 'ふきだしトーク', duration: (q) => (q.lines || []).reduce((a, l) => a + 1.2 + len(l.text) * 0.09, 0.6),
  fields: [{key: 'lines', label: 'セリフ（表情は キャラの表情 を使います）', type: 'list', max: 6, item: [{key: 'text', label: 'セリフ', type: 'text'}]}],
  Component: ({lines: ls = [], ctx}) => {
    const {f, fps, p} = ctx; let t0 = 0.3 * fps; let cur = 0;
    const starts = ls.map((l) => { const s = t0; t0 += (1.2 + len(l.text) * 0.09) * fps; return s; });
    starts.forEach((s, i) => { if (f >= s) cur = i; });
    const l = ls[cur] || {text: ''};
    return <Area ctx={ctx}>
      <div key={cur} style={{position: 'absolute', left: 120, right: 80, top: 230, minHeight: 300, ...enter(f, starts[cur] || 0, fps, 'ぽよん')}}>
        <Card p={p} style={{padding: '60px 70px', borderRadius: 60, fontSize: 70, fontWeight: 800, lineHeight: 1.45, border: `8px solid ${p.main}`, boxShadow: 'none'}}>
          <PopText f={f} start={(starts[cur] || 0) + 4} fps={fps} text={l.text} color="#2b2730" step={1.2} rise={20} />
        </Card>
        <div style={{position: 'absolute', right: 120, bottom: -60, width: 0, height: 0, borderLeft: '40px solid transparent', borderRight: '40px solid transparent', borderTop: `70px solid ${p.main}`}} />
      </div>
      <div style={{position: 'absolute', left: 120, bottom: 70, display: 'flex', gap: 14}}>{ls.map((_, i) => <div key={i} style={{width: 22, height: 22, borderRadius: 11, background: i <= cur ? p.main : p.sub}} />)}</div>
    </Area>;
  },
};

// 5. カウントダウン
export const countdown = {
  name: 'カウントダウン', duration: (q) => (q.from || 3) + 1.6,
  fields: [{key: 'title', label: '上の文字', type: 'text'}, {key: 'from', label: 'いくつから', type: 'number', min: 1, max: 10, step: 1}, {key: 'endText', label: '最後の文字', type: 'text'}],
  Component: ({title, from = 3, endText, ctx}) => {
    const {f, fps, p} = ctx; const sec = Math.floor(f / fps); const n = from - sec; const inSec = (f % fps) / fps;
    return <Area ctx={ctx} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontSize: 64, fontWeight: 800, marginBottom: 20}}>{title}</div>
      <div style={{position: 'relative', width: 520, height: 520}}>
        <svg width={520} height={520} style={{position: 'absolute', inset: 0}}><circle cx={260} cy={260} r={230} fill="#ffffff" stroke={p.sub} strokeWidth={30} />
          {n > 0 && <circle cx={260} cy={260} r={230} fill="none" stroke={p.main} strokeWidth={30} strokeDasharray={`${(1 - inSec) * 1445} 2000`} transform="rotate(-90 260 260)" strokeLinecap="round" />}</svg>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: n > 0 ? 300 : Math.min(150, Math.floor(400 / Math.max(1, String(endText || '').length))), whiteSpace: 'nowrap', fontWeight: 900, color: p.main, transform: `scale(${n > 0 ? 1.3 - 0.3 * Math.min(1, inSec * 4) : sp(f, from * fps, fps, 7)})`}}>{n > 0 ? n : endText}</div>
      </div>
      <Burst f={f} start={from * fps} x={ctx.area.w / 2} y={560} n={22} dist={600} seed="cd" colors={[p.main, p.accent, '#fff6a8']} />
    </Area>;
  },
};
