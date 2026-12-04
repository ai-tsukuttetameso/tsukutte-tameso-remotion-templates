import React from 'react';
import {Area, Card, Pill, PopText, Sweep, Burst, enter, ease, sp, Img, len} from './common.jsx';

// 11. くらべる
export const compare = {
  name: 'くらべる', duration: (q) => 2 + Math.max((q.leftPoints || []).length, (q.rightPoints || []).length) * 0.8 + 1.6,
  fields: [{key: 'heading', label: '見出し', type: 'text'}, {key: 'leftTitle', label: '左の名前', type: 'text'}, {key: 'leftPoints', label: '左のポイント', type: 'strings', max: 4},
    {key: 'rightTitle', label: '右の名前', type: 'text'}, {key: 'rightPoints', label: '右のポイント', type: 'strings', max: 4}, {key: 'verdict', label: '結論（なくてもOK）', type: 'text'}],
  Component: ({heading, leftTitle, leftPoints = [], rightTitle, rightPoints = [], verdict, ctx}) => {
    const {f, fps, p, m} = ctx; const W = ctx.area.w; const cw = (W - 360) / 2; const n = Math.max(leftPoints.length, rightPoints.length);
    const col = (title, pts, x, color, dir) => <div style={{position: 'absolute', left: x, top: 220, width: cw, ...enter(f, 8, fps, 'スライド', dir)}}>
      <div style={{background: color, color: '#fff', fontSize: 64, fontWeight: 900, textAlign: 'center', padding: '18px 0', borderRadius: '30px 30px 0 0'}}>{title}</div>
      <Card p={p} style={{borderRadius: '0 0 30px 30px', padding: '20px 34px', minHeight: 420}}>
        {pts.map((t, i) => <div key={i} style={{fontSize: 44, fontWeight: 800, padding: '14px 0', borderBottom: '3px dashed #eee', ...enter(f, 1.4 * fps + i * 0.8 * fps, fps, 'ふわっと')}}>・{t}</div>)}</Card></div>;
    const vs = sp(f, 14, fps, 6); const vst = (2 + n * 0.8) * fps;
    return <Area ctx={ctx}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', fontSize: 72, fontWeight: 900}}>{heading}</div>
      {col(leftTitle, leftPoints, 120, p.main, -1)}{col(rightTitle, rightPoints, W - 120 - cw, p.accent, 1)}
      <div style={{position: 'absolute', left: W / 2 - 90, top: 420, width: 180, height: 180, borderRadius: '50%', background: '#2b2730', color: '#fff', fontSize: 80, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${vs}) rotate(${(1 - vs) * 180}deg)`}}>VS</div>
      {verdict && <div style={{position: 'absolute', left: 0, right: 0, bottom: 60, textAlign: 'center', ...enter(f, vst, fps, 'ドン')}}><Pill p={p} style={{fontSize: 56, padding: '16px 60px'}}>{verdict}</Pill></div>}
      {verdict && <Burst f={f} start={vst + 4} x={W / 2} y={980} n={18} dist={420} seed="v" colors={[p.main, p.accent, '#fff6a8']} />}
    </Area>;
  },
};

// 12. ビフォーアフター
export const beforeafter = {
  name: 'ビフォーアフター', duration: () => 5,
  fields: [{key: 'beforeImage', label: 'ビフォーの画像', type: 'image'}, {key: 'afterImage', label: 'アフターの画像', type: 'image'},
    {key: 'beforeLabel', label: 'ビフォーの文字', type: 'text'}, {key: 'afterLabel', label: 'アフターの文字', type: 'text'}, {key: 'caption', label: '下の説明', type: 'text'}],
  Component: ({beforeImage, afterImage, beforeLabel = 'BEFORE', afterLabel = 'AFTER', caption, ctx}) => {
    const {f, fps, p} = ctx; const W = ctx.area.w; const bw = W - 280, bh = 700;
    const wipe = ease(f, 1.6 * fps, 3.2 * fps); // 0→1 でアフターが広がる
    const ph = (src, bg, label) => src ? <Img src={src} style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : <div style={{width: '100%', height: '100%', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 120, fontWeight: 900, color: '#ffffffcc'}}>{label}</div>;
    return <Area ctx={ctx}>
      <div style={{position: 'absolute', left: 140, top: 100, width: bw, height: bh, borderRadius: 30, overflow: 'hidden', boxShadow: `0 12px 0 ${p.main}55`, ...enter(f, 0, fps, 'ズーム')}}>
        {ph(beforeImage, '#9aa0a6', beforeLabel)}
        <div style={{position: 'absolute', top: 0, bottom: 0, right: 0, width: `${wipe * 100}%`, overflow: 'hidden'}}>
          <div style={{position: 'absolute', top: 0, right: 0, width: bw, height: bh}}>{ph(afterImage, p.main, afterLabel)}</div></div>
        <div style={{position: 'absolute', top: 0, bottom: 0, right: `${wipe * 100}%`, width: 10, background: '#fff', opacity: wipe > 0 && wipe < 1 ? 1 : 0}} />
        <div style={{position: 'absolute', left: 24, top: 24, opacity: 1 - wipe}}><Pill p={p} style={{background: '#555', color: '#fff', fontSize: 40}}>{beforeLabel}</Pill></div>
        <div style={{position: 'absolute', right: 24, top: 24, opacity: wipe}}><Pill p={p} style={{fontSize: 40}}>{afterLabel}</Pill></div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 850, textAlign: 'center', fontSize: 60, fontWeight: 900, opacity: ease(f, 3.3 * fps, 3.7 * fps)}}>{caption}</div>
      <Burst f={f} start={3.2 * fps} x={W / 2} y={450} n={20} dist={600} seed="ba" colors={[p.main, p.accent, '#fff6a8']} />
    </Area>;
  },
};

// 13. クイズ
export const quiz = {
  name: 'クイズ', duration: (q) => 2 + (q.seconds || 3) + 2.6,
  fields: [{key: 'label', label: 'ラベル（例：Q.1）', type: 'text'}, {key: 'question', label: '問題', type: 'textarea'}, {key: 'choices', label: '選択肢（4つまで）', type: 'strings', max: 4},
    {key: 'answer', label: '正解の番号', type: 'number', min: 1, max: 4, step: 1}, {key: 'seconds', label: '考える時間（秒）', type: 'number', min: 1, max: 10, step: 1}, {key: 'explain', label: '解説', type: 'text'}],
  Component: ({label = 'Q', question, choices = [], answer = 1, seconds = 3, explain, ctx}) => {
    const {f, fps, p, m} = ctx; const W = ctx.area.w; const t0 = 2 * fps, t1 = t0 + seconds * fps; const reveal = f >= t1;
    const left = Math.max(0, Math.ceil((t1 - f) / fps));
    const cw = (W - 300) / 2;
    return <Area ctx={ctx}>
      <div style={{position: 'absolute', left: 120, top: 60, right: 120, display: 'flex', alignItems: 'center', gap: 30, ...enter(f, 0, fps, 'ドン')}}>
        <div style={{width: 150, height: 150, borderRadius: 30, background: p.main, color: p.onMain, fontSize: 70, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>{label}</div>
        <div style={{fontSize: 66, fontWeight: 900, lineHeight: 1.3}}><PopText f={f} start={6} fps={fps} text={question} color={p.text} step={1} rise={20} /></div></div>
      {choices.map((c, i) => { const ok = i + 1 === answer; const st = 1.2 * fps + i * 6;
        return <div key={i} style={{position: 'absolute', left: 120 + (i % 2) * (cw + 60), top: 380 + Math.floor(i / 2) * 210, width: cw, height: 180, ...enter(f, st, fps, m),
          transform: `${enter(f, st, fps, m).transform || ''} scale(${reveal && ok ? 1 + 0.06 * sp(f, t1, fps, 6) : 1})`, opacity: reveal && !ok ? 0.35 : enter(f, st, fps, m).opacity}}>
          <Card p={p} style={{height: '100%', display: 'flex', alignItems: 'center', gap: 26, padding: '0 30px', border: reveal && ok ? `8px solid ${p.accent}` : 'none'}}>
            <div style={{width: 100, height: 100, borderRadius: '50%', background: reveal && ok ? p.accent : p.sub, color: reveal && ok ? '#fff' : p.text, fontSize: 56, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>{['A', 'B', 'C', 'D'][i]}</div>
            <div style={{fontSize: 52, fontWeight: 800}}>{c}</div></Card></div>; })}
      {!reveal && f >= t0 && <div style={{position: 'absolute', right: 60, bottom: 50, width: 150, height: 150, borderRadius: '50%', background: '#2b2730', color: '#fff', fontSize: 90, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1.2 - 0.2 * ((f % fps) / fps)})`}}>{left}</div>}
      {reveal && <div style={{position: 'absolute', left: 0, right: 0, bottom: 60, textAlign: 'center', ...enter(f, t1 + 10, fps, 'ぽよん')}}><Pill p={p} style={{background: p.accent, color: '#fff', fontSize: 50, padding: '14px 50px'}}>正解は {['A', 'B', 'C', 'D'][answer - 1]}！ {explain}</Pill></div>}
      <Burst f={f} start={t1} x={120 + ((answer - 1) % 2) * (cw + 60) + cw / 2} y={470 + Math.floor((answer - 1) / 2) * 210} n={22} dist={420} seed="qz" colors={[p.accent, p.main, '#fff6a8']} />
    </Area>;
  },
};

// 14. 価格・セール
export const price = {
  name: '価格・セール', duration: () => 4.6,
  fields: [{key: 'badge', label: 'バッジ（例：50%OFF）', type: 'text'}, {key: 'name', label: '商品名・キャンペーン名', type: 'text'}, {key: 'oldPrice', label: '元の値段（なくてもOK）', type: 'text'},
    {key: 'price', label: '値段', type: 'text'}, {key: 'period', label: '期間など', type: 'text'}, {key: 'image', label: '画像（なくてもOK）', type: 'image'}],
  Component: ({badge, name, oldPrice, price: pr, period, image, ctx}) => {
    const {f, fps, p} = ctx; const W = ctx.area.w; const st = 1.2 * fps; const s = sp(f, st, fps, 7);
    return <Area ctx={ctx}>
      {image && <Img src={image} style={{position: 'absolute', left: W * 0.27, top: 500, height: 560, transform: `translate(-50%,-50%) scale(${sp(f, 0, fps, 9)})`, filter: 'drop-shadow(0 20px 20px rgba(0,0,0,.2))'}} />}
      <div style={{position: 'absolute', left: image ? W * 0.5 : 0, right: 0, top: 120, textAlign: 'center'}}>
        <div style={{fontSize: 70, fontWeight: 900, ...enter(f, 0, fps, 'ふわっと')}}>{name}</div>
        {oldPrice && <div style={{fontSize: 60, fontWeight: 700, opacity: 0.55, marginTop: 30, position: 'relative', display: 'inline-block'}}>{oldPrice}
          <div style={{position: 'absolute', left: -10, right: -10, top: '50%', height: 8, background: p.accent, transform: `scaleX(${ease(f, 16, 30)}) rotate(-6deg)`, transformOrigin: 'left'}} /></div>}
        <div style={{fontSize: 200, fontWeight: 900, color: p.main, lineHeight: 1.1, transform: `scale(${2.4 - 1.4 * s})`, opacity: Math.min(1, s * 3)}}>{pr}</div>
        <div style={{fontSize: 48, fontWeight: 800, marginTop: 10, opacity: ease(f, st + 20, st + 34)}}>{period}</div></div>
      {badge && <div style={{position: 'absolute', left: image ? W * 0.06 : W * 0.1, top: 70, width: 300, height: 300, borderRadius: '50%', background: p.accent, color: '#fff', fontSize: 76, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', lineHeight: 1.05,
        transform: `rotate(${-14 + Math.sin(f / 6) * 3}deg) scale(${sp(f, 6, fps, 6)})`, boxShadow: '0 10px 0 rgba(0,0,0,.15)'}}>{badge}</div>}
      <Burst f={f} start={st + 2} x={image ? W * 0.75 : W / 2} y={450} n={24} dist={520} seed="pr" colors={[p.main, p.accent, '#fff6a8']} />
    </Area>;
  },
};

// 15. エンディング
export const ending = {
  name: 'エンディング', duration: () => 5,
  fields: [{key: 'message', label: '大きい文字', type: 'textarea'}, {key: 'sub', label: '小さい文字', type: 'text'}, {key: 'button1', label: 'ボタン1（例：チャンネル登録）', type: 'text'}, {key: 'button2', label: 'ボタン2（例：高評価）', type: 'text'},
    {key: 'next', label: '次回予告など', type: 'text'}],
  Component: ({message, sub, button1, button2, next, ctx}) => {
    const {f, fps, p, m} = ctx; const W = ctx.area.w; const click = 2.4 * fps;
    const btn = (txt, x, bg, st) => txt ? <div style={{position: 'absolute', left: x, top: 560, transform: `translateX(-50%) scale(${sp(f, st, fps, 8) * (f > click && f < click + 8 ? 0.9 : 1)})`}}>
      <div style={{background: f > click && txt === button1 ? '#888' : bg, color: '#fff', fontSize: 58, fontWeight: 900, padding: '24px 60px', borderRadius: 999, boxShadow: '0 10px 0 rgba(0,0,0,.18)', whiteSpace: 'nowrap', position: 'relative', overflow: 'hidden'}}>{f > click && txt === button1 ? '登録済み ✓' : txt}<Sweep f={f} start={st + 16} /></div></div> : null;
    return <Area ctx={ctx}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontSize: 110, fontWeight: 900, lineHeight: 1.2}}><PopText f={f} start={0} fps={fps} text={message} color={p.text} step={1.6} rise={50} /></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', fontSize: 48, fontWeight: 700, opacity: ease(f, 16, 30)}}>{sub}</div>
      {btn(button1, button2 ? W / 2 - 300 : W / 2, '#ff3b3b', 24)}{btn(button2, W / 2 + 300, p.main, 32)}
      {button1 && <div style={{position: 'absolute', left: (button2 ? W / 2 - 300 : W / 2) + 60, top: 660, fontSize: 100, transform: `translate(${(1 - ease(f, click - 20, click)) * 200}px, ${(1 - ease(f, click - 20, click)) * 160}px)`, opacity: ease(f, click - 26, click - 18) * (1 - ease(f, click + 30, click + 40))}}>👆</div>}
      {next && <div style={{position: 'absolute', left: 0, right: 0, bottom: 90, textAlign: 'center', ...enter(f, 3.2 * fps, fps, 'ふわっと')}}><Pill p={p} style={{fontSize: 44, background: p.accent, color: '#fff'}}>{next}</Pill></div>}
      <Burst f={f} start={click} x={button2 ? W / 2 - 300 : W / 2} y={610} n={20} dist={360} seed="en" colors={['#ff3b3b', p.main, '#fff6a8']} />
    </Area>;
  },
};
