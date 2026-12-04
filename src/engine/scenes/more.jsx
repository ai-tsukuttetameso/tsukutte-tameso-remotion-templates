import React from 'react';
import {Area, Card, Pill, PopText, Sweep, Burst, enter, ease, sp, Img, len, lines} from './common.jsx';

// 6. プロフィール
export const profile = {
  name: 'プロフィール', duration: (q) => 2.4 + (q.facts || []).length * 0.9 + 1.2,
  fields: [{key: 'role', label: '肩書き', type: 'text'}, {key: 'reading', label: 'よみがな・英語名', type: 'text'}, {key: 'name', label: '名前', type: 'text'},
    {key: 'facts', label: 'ひとこと（4つまで）', type: 'list', max: 4, item: [{key: 'icon', label: '絵文字', type: 'text'}, {key: 'text', label: '文', type: 'text'}]},
    {key: 'size', label: '名前の大きさ', type: 'number', min: 80, max: 220, step: 5}],
  Component: ({role, reading, name, facts = [], size = 140, ctx}) => {
    const {f, fps, p, m} = ctx;
    return <Area ctx={ctx}>
      <div style={{position: 'absolute', left: 120, top: 90, ...enter(f, 0, fps, 'スライド', -1)}}>
        <Pill p={p} style={{fontSize: 38}}>{role}</Pill>
        <div style={{fontSize: 46, letterSpacing: '.2em', opacity: 0.7, marginTop: 14}}>{reading}</div>
        <div style={{fontSize: size, fontWeight: 900, lineHeight: 1.1}}><PopText f={f} start={10} fps={fps} text={name} color={p.text} step={2.4} rise={50} /></div>
        <div style={{height: 16, borderRadius: 8, background: p.main, width: `${ease(f, 20, 40) * 100}%`, marginTop: 8}} />
      </div>
      {facts.map((x, i) => { const s = 2.0 * fps + i * 0.9 * fps;
        return <div key={i} style={{position: 'absolute', left: 120 + (i % 2) * ((ctx.area.w - 280) / 2 + 20), top: 520 + Math.floor(i / 2) * 200, width: (ctx.area.w - 300) / 2, height: 170, ...enter(f, s, fps, m)}}>
          <Card p={p} style={{height: '100%', display: 'flex', alignItems: 'center', gap: 24, padding: '0 30px'}}>
            <div style={{width: 100, height: 100, borderRadius: '50%', background: p.sub, fontSize: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>{x.icon}</div>
            <div style={{fontSize: 44, fontWeight: 800, lineHeight: 1.3}}>{x.text}</div><Sweep f={f} start={s + 10} /></Card></div>; })}
    </Area>;
  },
};

// 7. 商品を見せる
export const showcase = {
  name: '商品を見せる', duration: (q) => 3 + (q.features || []).length * 0.9,
  fields: [{key: 'image', label: '商品の画像', type: 'image'}, {key: 'catch', label: 'ひとことキャッチ', type: 'text'}, {key: 'name', label: '商品名', type: 'text'},
    {key: 'features', label: '特長（4つまで）', type: 'strings', max: 4}, {key: 'layout', label: 'レイアウト', type: 'select', options: ['くるっと', 'スポットライト', 'ならべる']}],
  Component: ({image, catch: cc, name, features = [], layout = 'くるっと', ctx}) => {
    const {f, fps, p} = ctx; const s = sp(f, 0, fps, 9); const W = ctx.area.w; const side = features.length > 0;
    const ix = side ? W * 0.3 : W / 2;
    return <Area ctx={ctx}>
      {layout === 'スポットライト' && <div style={{position: 'absolute', left: ix - 420, top: 80, width: 840, height: 840, borderRadius: '50%', background: `radial-gradient(circle, #ffffffee, ${p.sub}00 70%)`}} />}
      {layout === 'ならべる' && <div style={{position: 'absolute', left: ix - 300, top: 820, width: 600, height: 60, borderRadius: '50%', background: p.main, opacity: 0.25}} />}
      {image && <Img src={image} style={{position: 'absolute', left: ix, top: 470 + Math.sin(f / 14) * 10, height: 620, transform: `translate(-50%, -50%) scale(${s}) rotate(${layout === 'くるっと' ? (1 - s) * -540 : 0}deg)`, filter: 'drop-shadow(0 26px 24px rgba(0,0,0,.22))'}} />}
      <div style={{position: 'absolute', left: ix, top: 860, transform: 'translateX(-50%)', textAlign: 'center', whiteSpace: 'nowrap'}}>
        <div style={{...enter(f, 14, fps, 'ぽよん')}}><Pill p={p} style={{fontSize: 38, background: p.accent, color: '#fff'}}>{cc}</Pill></div>
        <div style={{fontSize: 96, fontWeight: 900}}><PopText f={f} start={20} fps={fps} text={name} color={p.text} step={2} rise={40} /></div></div>
      {features.map((x, i) => { const st = 2.2 * fps + i * 0.9 * fps;
        return <div key={i} style={{position: 'absolute', left: W * 0.56, top: 200 + i * 170, width: W * 0.4, height: 140, ...enter(f, st, fps, 'スライド')}}>
          <Card p={p} style={{height: '100%', display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px'}}>
            <div style={{width: 80, height: 80, flex: 'none', borderRadius: 22, background: p.main, color: p.onMain, fontSize: 50, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div>
            <div style={{fontSize: 46, fontWeight: 800}}>{x}</div><Sweep f={f} start={st + 10} /></Card></div>; })}
      <Burst f={f} start={8} x={ix} y={470} n={20} dist={500} seed="sc" colors={[p.main, p.accent, '#fff6a8']} />
    </Area>;
  },
};

// 8. ランキング
export const ranking = {
  name: 'ランキング', duration: (q) => 1.4 + (q.items || []).length * 1.3 + 1.2,
  fields: [{key: 'heading', label: '見出し', type: 'text'}, {key: 'items', label: '1位から順に（5つまで）', type: 'list', max: 5, item: [{key: 'label', label: '名前', type: 'text'}, {key: 'note', label: 'ひとこと', type: 'text'}]},
    {key: 'layout', label: '出す順番', type: 'select', options: ['下の順位から', '1位から']}],
  Component: ({heading, items = [], layout = '下の順位から', ctx}) => {
    const {f, fps, p, m} = ctx; const n = items.length; const h = Math.min(150, 740 / Math.max(1, n));
    const medal = ['#f5c542', '#c7ccd6', '#d99a6c'];
    return <Area ctx={ctx}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', fontSize: 80, fontWeight: 900, ...enter(f, 0, fps, 'ドン')}}>👑 {heading}</div>
      {items.map((it, i) => { const order = layout === '1位から' ? i : n - 1 - i; const st = 1.2 * fps + order * 1.3 * fps; const top1 = i === 0;
        return <div key={i} style={{position: 'absolute', left: 140, top: 220 + i * (h + 14), width: ctx.area.w - 280, height: h, ...enter(f, st, fps, top1 ? 'ドン' : m)}}>
          <Card p={p} style={{height: '100%', display: 'flex', alignItems: 'center', gap: 30, padding: '0 34px', border: top1 ? `6px solid ${medal[0]}` : 'none'}}>
            <div style={{width: h * 0.72, height: h * 0.72, flex: 'none', borderRadius: '50%', background: medal[i] || p.sub, color: i < 3 ? '#fff' : p.text, fontSize: h * 0.36, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}位</div>
            <div style={{fontSize: h * 0.4, fontWeight: 900}}>{it.label}</div>
            <div style={{marginLeft: 'auto', fontSize: h * 0.26, opacity: 0.7, fontWeight: 700}}>{it.note}</div>
            <Sweep f={f} start={st + 10} /></Card>
          {top1 && <Burst f={f} start={st + 4} x={(ctx.area.w - 280) / 2} y={h / 2} n={24} dist={520} seed="r1" colors={[medal[0], p.main, '#fff6a8']} />}
        </div>; })}
    </Area>;
  },
};

// 9. 手順
export const steps = {
  name: '手順', duration: (q) => 1.2 + (q.steps || []).length * 1.1 + 1,
  fields: [{key: 'heading', label: '見出し', type: 'text'}, {key: 'steps', label: '手順（5つまで）', type: 'strings', max: 5},
    {key: 'layout', label: 'ならべ方', type: 'select', options: ['よこ', 'たて']}],
  Component: ({heading, steps: ss = [], layout = 'よこ', ctx}) => {
    const {f, fps, p, m} = ctx; const n = Math.max(1, ss.length); const W = ctx.area.w; const yoko = layout === 'よこ';
    const cw = yoko ? (W - 240 - (n - 1) * 30) / n : W - 300;
    return <Area ctx={ctx}>
      <div style={{position: 'absolute', left: 120, top: 70, fontSize: 76, fontWeight: 900, ...enter(f, 0, fps, 'ふわっと')}}>{heading}</div>
      {yoko && <div style={{position: 'absolute', left: 120, top: 560, height: 12, borderRadius: 6, background: p.main, width: (W - 240) * ease(f, 20, 20 + n * 1.1 * fps)}} />}
      {ss.map((s, i) => { const st = 1 * fps + i * 1.1 * fps;
        const pos = yoko ? {left: 120 + i * (cw + 30), top: 300, width: cw, height: 520} : {left: 150, top: 220 + i * 160, width: cw, height: 140};
        return <div key={i} style={{position: 'absolute', ...pos, ...enter(f, st, fps, m)}}>
          <Card p={p} style={{height: '100%', display: 'flex', flexDirection: yoko ? 'column' : 'row', alignItems: 'center', justifyContent: yoko ? 'flex-start' : 'flex-start', gap: 22, padding: yoko ? '40px 24px' : '0 30px', boxSizing: 'border-box'}}>
            <div style={{fontSize: 30, fontWeight: 900, color: p.main, letterSpacing: '.1em'}}>STEP</div>
            <div style={{width: 120, height: 120, flex: 'none', borderRadius: '50%', background: p.main, color: p.onMain, fontSize: 70, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', ...(yoko ? {} : {width: 90, height: 90, fontSize: 50})}}>{i + 1}</div>
            <div style={{fontSize: yoko ? Math.min(46, cw / 7) : 48, fontWeight: 800, textAlign: yoko ? 'center' : 'left', lineHeight: 1.35}}>{s}</div>
            <Sweep f={f} start={st + 10} /></Card></div>; })}
    </Area>;
  },
};

// 10. お知らせ
export const news = {
  name: 'お知らせ', duration: (q) => 3 + len(q.body) * 0.06,
  fields: [{key: 'label', label: 'ラベル（例：お知らせ）', type: 'text'}, {key: 'headline', label: '見出し', type: 'textarea'}, {key: 'body', label: '本文', type: 'textarea'}, {key: 'date', label: '日付など', type: 'text'},
    {key: 'layout', label: 'レイアウト', type: 'select', options: ['ニュース', '掲示板', 'テロップ']}],
  Component: ({label, headline, body, date, layout = 'ニュース', ctx}) => {
    const {f, fps, p, m} = ctx; const W = ctx.area.w;
    if (layout === 'テロップ') return <Area ctx={ctx}>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 120, height: 220, background: p.main, transform: `scaleX(${ease(f, 0, 12)})`, transformOrigin: 'left'}} />
      <div style={{position: 'absolute', left: 80, bottom: 290, ...enter(f, 6, fps, 'スライド', -1)}}><Pill p={p} style={{background: p.accent, color: '#fff', fontSize: 44}}>{label}</Pill></div>
      <div style={{position: 'absolute', left: 80, right: 80, bottom: 150, fontSize: 84, fontWeight: 900, color: p.onMain, whiteSpace: 'nowrap', overflow: 'hidden'}}><PopText f={f} start={12} fps={fps} text={headline} color={p.onMain} step={1} rise={30} /></div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 40, height: 70, background: '#000000aa', color: '#fff', fontSize: 40, display: 'flex', alignItems: 'center', whiteSpace: 'nowrap'}}><div style={{transform: `translateX(${W - f * 9}px)`}}>{date}　{body}</div></div>
    </Area>;
    const board = layout === '掲示板';
    return <Area ctx={ctx}>
      <div style={{position: 'absolute', left: 140, top: 120, width: W - 280, height: 820, ...enter(f, 0, fps, m)}}>
        <Card p={p} style={{height: '100%', padding: '70px 80px', boxSizing: 'border-box', background: board ? '#fffdf3' : '#fff', transform: board ? 'rotate(-1.5deg)' : 'none'}}>
          {board && <div style={{position: 'absolute', left: '50%', top: 20, width: 46, height: 46, borderRadius: '50%', background: p.accent, transform: 'translateX(-50%)'}} />}
          <div style={{display: 'flex', alignItems: 'center', gap: 24}}><Pill p={p} style={{fontSize: 40}}>{label}</Pill><div style={{fontSize: 36, opacity: 0.6, fontWeight: 700}}>{date}</div></div>
          <div style={{fontSize: 84, fontWeight: 900, lineHeight: 1.25, marginTop: 34}}><PopText f={f} start={12} fps={fps} text={headline} color="#2b2730" step={1.2} rise={30} /></div>
          <div style={{height: 8, background: p.sub, borderRadius: 4, margin: '30px 0', width: `${ease(f, 30, 50) * 100}%`}} />
          <div style={{fontSize: 46, lineHeight: 1.6, fontWeight: 600, opacity: ease(f, 40, 56), whiteSpace: 'pre-wrap'}}>{body}</div>
          <Sweep f={f} start={34} /></Card></div>
    </Area>;
  },
};
