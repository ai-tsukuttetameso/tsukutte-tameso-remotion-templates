// テンプレ編集 v2：100テンプレから選んで、ならべて、1本の動画にする
import React, {useEffect, useMemo, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Player} from '@remotion/player';
import {renderMediaOnWeb} from '@remotion/web-renderer';
import {ProjectVideo, projectFrames, TR_FRAMES, clipStarts} from '../src/engine/project.jsx';
import {SETS, setToProject} from '../src/catalog/sets.js';
import {sceneCues, SE_NAMES, seUrl} from '../src/engine/sfx.js';
import {clipFrames} from '../src/engine/clip.jsx';
import {SCENES} from '../src/engine/scenes/index.js';
import {CATALOG, GENRES, toClip} from '../src/catalog/catalog.js';
import {PALETTE_NAMES, FONT_NAMES, BACKGROUNDS, MOTIONS, DECOS, TRANSITIONS, PALETTES} from '../src/engine/theme.js';
import {CHARA_SETS, EXPRESSIONS, CHARA_FILES, charaUrl} from '../src/engine/chara.jsx';

// 画像の置き場所（サーバーでも、1枚のページでも同じ相対パス）
if (typeof window !== 'undefined') { window.__CHARA_BASE__ = window.__CHARA_BASE__ || 'charas/'; window.__SE_BASE__ = window.__SE_BASE__ || 'se/'; }
const THUMB = (id) => `thumbs/${id}.jpeg`;

const clone = (x) => JSON.parse(JSON.stringify(x));
const KEY = 'remotion-templates-v2';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; } };
const save = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); return true; } catch { return false; } };
const byId = Object.fromEntries(CATALOG.map((t) => [t.id, t]));
const START = () => setToProject(SETS[0]);

const readUrl = (file) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); });
const shrinkImage = (file, max = 1400) => new Promise((res, rej) => {
  readUrl(file).then((src) => { const img = new Image(); img.onload = () => {
    const k = Math.min(1, max / Math.max(img.width, img.height)); const c = document.createElement('canvas');
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    res(c.toDataURL('image/png')); }; img.onerror = rej; img.src = src; }, rej);
});
const audioSec = (src) => new Promise((res) => { const a = new Audio(); a.onloadedmetadata = () => res(a.duration || 0); a.onerror = () => res(0); a.src = src; });
// ファイルを保存（claude.ai の中では downloads の仕組みを使う。ふつうのブラウザではリンクで保存）
const saveFile = async (blob, name) => {
  try { const d = window.claude && await window.claude.use('downloads'); if (d) { await d.save({filename: name, data: blob}); return true; } } catch (e) { console.warn('downloads', e); }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); return true;
};
const sec = (fr) => (fr / 30).toFixed(1);

const Field = ({f, value, onChange}) => {
  if (f.type === 'text') return <input type="text" value={value ?? ''} onChange={(e) => onChange(e.target.value)} />;
  if (f.type === 'textarea') return <textarea rows={3} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />;
  if (f.type === 'number') return <div className="row"><input type="range" min={f.min} max={f.max} step={f.step} value={value ?? f.min} onChange={(e) => onChange(Number(e.target.value))} /><output>{value}</output></div>;
  if (f.type === 'select') return <select value={value ?? f.options[0]} onChange={(e) => onChange(e.target.value)}>{f.options.map((o) => <option key={o}>{o}</option>)}</select>;
  if (f.type === 'image') return <div className="img">
    {value ? <img src={value} alt="" /> : <div className="noimg">画像なし</div>}
    <div className="col"><label className="btn small">画像をえらぶ<input type="file" accept="image/*" hidden onChange={async (e) => { const fl = e.target.files[0]; if (fl) onChange(await shrinkImage(fl)); e.target.value = ''; }} /></label>
      {value && <button className="btn small ghost" onClick={() => onChange('')}>はずす</button>}</div></div>;
  if (f.type === 'strings') { const arr = value || []; return <div className="list">
    {arr.map((v, i) => <div className="row" key={i}><input type="text" value={v} onChange={(e) => { const n = [...arr]; n[i] = e.target.value; onChange(n); }} />
      <button className="btn small ghost" aria-label="消す" onClick={() => onChange(arr.filter((_, k) => k !== i))}>×</button></div>)}
    {arr.length < (f.max || 9) && <button className="btn small ghost" onClick={() => onChange([...arr, ''])}>＋ 追加</button>}</div>; }
  if (f.type === 'list') { const arr = value || []; return <div className="list">
    {arr.map((v, i) => <div className="row" key={i}>{f.item.map((it) => <input key={it.key} type="text" placeholder={it.label} className={it.key === 'icon' ? 'icon' : ''} value={v[it.key] || ''}
      onChange={(e) => { const n = clone(arr); n[i][it.key] = e.target.value; onChange(n); }} />)}
      <button className="btn small ghost" aria-label="消す" onClick={() => onChange(arr.filter((_, k) => k !== i))}>×</button></div>)}
    {arr.length < (f.max || 9) && <button className="btn small ghost" onClick={() => onChange([...arr, Object.fromEntries(f.item.map((it) => [it.key, '']))])}>＋ 追加</button>}</div>; }
  return null;
};
const Sel = ({label, value, options, onChange, names}) => <div className="field"><label>{label}</label>
  <select value={value ?? ''} onChange={(e) => onChange(e.target.value)}>{options.map((o) => <option key={o} value={o}>{names ? names[o] ?? o : o}</option>)}</select></div>;
const Swatches = ({value, onChange, allowNone}) => <div className="sw">
  {allowNone && <button className={'none' + (!value ? ' on' : '')} onClick={() => onChange('')}>テンプレのまま</button>}
  {PALETTE_NAMES.map((n) => { const q = PALETTES[n]; return <button key={n} title={n} aria-label={n} className={value === n ? 'on' : ''} onClick={() => onChange(n)}
    style={{background: `linear-gradient(135deg, ${q.bg1} 0 50%, ${q.main} 50% 75%, ${q.accent} 75%)`}}><span>{n}</span></button>; })}
</div>;

// テンプレをえらぶ画面（ジャンルで絞りこみ）
const Gallery = ({onPick, onSet, onClose}) => {
  const [g, setG] = useState('セット');
  return <div className="overlay" role="dialog" aria-label="テンプレをえらぶ" onClick={(e) => e.target === e.currentTarget && onClose()}>
    <div className="sheet">
      <div className="sheethead"><h2>テンプレを追加</h2><button className="btn small ghost" onClick={onClose}>閉じる</button></div>
      <div className="chips"><button className={g === 'セット' ? 'on set' : 'set'} onClick={() => setG('セット')}>★ 組み合わせセット</button>{GENRES.map((x, i) => <button key={x} className={x === g ? 'on' : ''} onClick={() => setG(x)}>{i + 1}. {x}</button>)}</div>
      {g === 'セット' ? <div className="sets">{SETS.map((x) => <div key={x.id} className="setcard">
        <div className="strip">{x.clips.map((k, i) => <img key={i} src={THUMB(k.id)} alt="" loading="lazy" />)}</div>
        <b>{x.name}</b><small>{x.desc}（{x.clips.length}場面）</small>
        <div className="row"><button className="btn small primary" onClick={() => onSet(x, 'replace')}>これで始める</button><button className="btn small" onClick={() => onSet(x, 'append')}>うしろに足す</button></div>
      </div>)}</div> : <div className="grid">{CATALOG.filter((t) => t.genre === g).map((t) => <button key={t.id} className="tcard" onClick={() => onPick(t)}>
        <img src={THUMB(t.id)} alt="" loading="lazy" /><span><b>{t.id}</b> {t.name}</span></button>)}</div>}
      <p className="note">{g === 'セット' ? '「これで始める」は今の内容を置きかえます（元にもどせないので、必要なら先に「設定を保存」してください）。' : ''}押すと、選んでいる場面のうしろに追加されます。何回でも追加できます。</p>
    </div>
  </div>;
};

const CharaPanel = ({c, onChange, voice, onVoice}) => {
  const ch = c || {set: '', expr: 'normal', pos: '右', talk: false, move: 'ゆれ'};
  const set = (k, v) => onChange({...ch, [k]: v});
  const onCustom = async (key, file) => { const url = await shrinkImage(file, 900); onChange({...ch, set: 'custom', custom: {...(ch.custom || {}), [key]: url}}); };
  const labels = {...EXPRESSIONS, mouth_half: '口すこし', mouth_open: '口あける', blink: 'まばたき'};
  return <div className="panel">
    <div className="field"><label>キャラクター</label>
      <div className="charas">
        <button className={!ch.set ? 'on' : ''} onClick={() => onChange(null)}>なし</button>
        {Object.entries(CHARA_SETS).map(([k, n]) => <button key={k} className={ch.set === k ? 'on' : ''} onClick={() => onChange({...ch, set: k})}><img src={charaUrl(k, 'normal')} alt="" />{n.split('（')[0]}</button>)}
        <button className={ch.set === 'custom' ? 'on' : ''} onClick={() => set('set', 'custom')}>じぶんの絵</button>
      </div></div>
    {ch.set && <>
      <div className="field"><label>表情</label><div className="exprs">
        {Object.entries(EXPRESSIONS).map(([k, n]) => <button key={k} className={(ch.expr || 'normal') === k ? 'on' : ''} onClick={() => set('expr', k)}>
          <span className="face"><img src={charaUrl(ch.set, k, ch.custom)} alt="" /></span>{n}</button>)}</div>
        <p className="note">「ふつう」のときだけ、口パクとまばたきが動きます。</p></div>
      <div className="two">
        <Sel label="場所" value={ch.pos || '右'} options={['右', '左', '中央']} onChange={(v) => set('pos', v)} />
        <Sel label="動き" value={ch.move || 'ゆれ'} options={['ゆれ', 'ジャンプ', 'なし']} onChange={(v) => set('move', v)} />
      </div>
      <label className="check"><input type="checkbox" checked={ch.talk === true || ch.talk === 'はなす'} onChange={(e) => set('talk', e.target.checked)} /> 口パクする（声がなくても動く）</label>
      {ch.set === 'custom' && <div className="field"><label>じぶんの絵（背景が透明なPNGがおすすめ。「ふつう」だけでもOK）</label>
        <div className="custom">{CHARA_FILES.map((k) => <label key={k} className="slot">
          {ch.custom?.[k] ? <img src={ch.custom[k]} alt="" /> : <span>＋</span>}<small>{labels[k]}</small>
          <input type="file" accept="image/*" hidden onChange={(e) => { const fl = e.target.files[0]; if (fl) onCustom(k, fl); e.target.value = ''; }} /></label>)}</div></div>}
    </>}
    <div className="field"><label>声（この場面で流す音声。キャラの口が声に合わせて動きます）</label>
      <div className="row">{voice ? <><audio src={voice} controls /><button className="btn small ghost" onClick={() => onVoice('')}>はずす</button></>
        : <label className="btn small">音声ファイルをえらぶ<input type="file" accept="audio/*" hidden onChange={async (e) => { const fl = e.target.files[0]; if (fl) onVoice(await readUrl(fl)); e.target.value = ''; }} /></label>}</div></div>
  </div>;
};

const App = () => {
  const [project, setProject] = useState(() => { const s = load(); return s && Array.isArray(s.clips) ? s : START(); });
  const [sel, setSel] = useState(0);
  const [tab, setTab] = useState('文字');
  const [gallery, setGallery] = useState(false);
  const [server, setServer] = useState(false);
  const [job, setJob] = useState(null);
  const [web, setWeb] = useState(null);
  const [saveWarn, setSaveWarn] = useState(false);
  const player = useRef(null);
  const clips = project.clips;
  const cur = clips[sel];
  const total = projectFrames(project);
  // 各場面が始まるコマ（ならべたときの位置）
  const starts = useMemo(() => clipStarts(project), [clips]);

  useEffect(() => { const t = setTimeout(() => setSaveWarn(!save(project)), 400); return () => clearTimeout(t); }, [project]);
  useEffect(() => { fetch('/api/ping').then((r) => r.ok && setServer(true)).catch(() => {}); }, []);
  useEffect(() => { if (sel >= clips.length) setSel(Math.max(0, clips.length - 1)); }, [clips.length]);

  const upd = (fn) => setProject((p) => { const n = clone(p); fn(n); return n; });
  const updClip = (fn) => upd((n) => fn(n.clips[sel]));
  const jump = (i) => { setSel(i); player.current?.seekTo(starts[i] + (i > 0 ? TR_FRAMES : 0)); };
  const add = (t) => { const i = clips.length ? sel + 1 : 0; upd((n) => n.clips.splice(i, 0, toClip(t))); setSel(i); setGallery(false); };
  const useSet = (x, how) => { const pj = setToProject(x);
    if (how === 'replace') { setProject((p) => ({...pj, bgm: p.bgm, bgmVolume: p.bgmVolume, sfxVolume: p.sfxVolume ?? 0.5})); setSel(0); }
    else { const at = clips.length; upd((n) => { n.clips.push(...pj.clips.map((c) => { if (x.theme.palette) c.style.palette = x.theme.palette; if (x.theme.font) c.style.font = x.theme.font; return c; })); }); setSel(at); }
    setGallery(false); player.current?.seekTo(0); };
  const move = (i, d) => { const j = i + d; if (j < 0 || j >= clips.length) return; upd((n) => { [n.clips[i], n.clips[j]] = [n.clips[j], n.clips[i]]; }); setSel(j); };
  const dup = (i) => { upd((n) => n.clips.splice(i + 1, 0, clone(n.clips[i]))); setSel(i + 1); };
  const del = (i) => upd((n) => n.clips.splice(i, 1));

  const setVoice = async (url) => {
    const need = url ? await audioSec(url) : 0;
    updClip((c) => { c.voice = url || undefined; c.voiceSec = url ? need : undefined; if (url && need) { const base = SCENES[c.scene].duration(c.props || {}); const k = Math.ceil(((need + 0.4) / base) * 10) / 10; if (k > (c.length || 1)) c.length = k; } });
  };

  const render = async () => {
    setJob({state: 'start', progress: 0});
    try {
      const r = await fetch('/api/render', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({id: 'Project', props: project})});
      const {job: jid, error} = await r.json(); if (error) throw error;
      const poll = async () => { const s = await (await fetch('/api/status?job=' + jid)).json(); setJob(s); if (s.state === 'running') setTimeout(poll, 800); };
      poll();
    } catch (e) { setJob({state: 'error', message: String(e)}); }
  };
  const renderWeb = async () => {
    setWeb({state: 'running', progress: 0});
    try {
      const t0 = performance.now();
      const {getBlob} = await renderMediaOnWeb({
        composition: {component: ProjectVideo, id: 'Project', width: 1920, height: 1080, fps: 30, durationInFrames: total, defaultProps: {...project, webExport: true}},
        inputProps: {...project, webExport: true}, licenseKey: 'free-license', onProgress: (p) => setWeb({state: 'running', progress: p.progress}),
      });
      const blob = await getBlob();
      setWeb({state: 'done', blob, url: URL.createObjectURL(blob), size: blob.size, sec: ((performance.now() - t0) / 1000).toFixed(0)});
    } catch (e) { console.error(e); setWeb({state: 'error', message: String(e && e.message || e)}); }
  };
  const exportJson = () => {
    const blob = new Blob([JSON.stringify({kind: 'remotion-templates-project', version: 2, project}, null, 2)], {type: 'application/json'});
    saveFile(blob, 'どうが_設定.json');
  };
  const importJson = async (e) => {
    const fl = e.target.files[0]; if (!fl) return; e.target.value = '';
    try { const j = JSON.parse(await fl.text()); const p = j.project || j; if (!Array.isArray(p.clips)) throw 0; setProject(p); setSel(0); }
    catch { setJob({state: 'error', message: '設定ファイルを読めませんでした'}); }
  };

  const S = cur && SCENES[cur.scene];
  const T = cur && byId[cur.template];
  return <div className="app">
    <header><div><h1>Remotion テンプレ編集</h1><p>10ジャンル・100個のテンプレをならべて、1本の動画にできます。文字・色・キャラの表情を変えるとすぐ反映されます。</p></div></header>
    <div className="main">
      <section className="preview">
        <div className="stage"><Player ref={player} component={ProjectVideo} inputProps={project} durationInFrames={total} fps={30} compositionWidth={1920} compositionHeight={1080}
          style={{width: '100%', aspectRatio: '16 / 9'}} controls loop acknowledgeRemotionLicense
          errorFallback={({error}) => <div style={{color: '#fff', padding: 20, fontSize: 28}}>プレビューでエラー：{String(error.message)}</div>} /></div>
        <p className="meta">ぜんぶで {sec(total)} 秒・場面 {clips.length} 個・1920×1080・30fps</p>
        <div className="timeline" aria-label="ならび順">
          {clips.map((c, i) => <div key={i} className={'clip' + (i === sel ? ' on' : '')}>
            {i > 0 && <select className="tr" aria-label="場面のつなぎ方" value={c.transition || 'フェード'} onChange={(e) => upd((n) => { n.clips[i].transition = e.target.value; })}>{TRANSITIONS.map((x) => <option key={x}>{x}</option>)}</select>}
            <button className="pick" onClick={() => jump(i)}><img src={THUMB(c.template)} alt="" /><span>{i + 1}. {byId[c.template]?.name || c.scene}</span><small>{sec(clipFrames(c))}秒{c.chara?.set ? '・キャラ' : ''}{c.voice ? '・声' : ''}</small></button>
            <div className="ops">
              <button aria-label="前へ" disabled={i === 0} onClick={() => move(i, -1)}>◀</button>
              <button aria-label="うしろへ" disabled={i === clips.length - 1} onClick={() => move(i, 1)}>▶</button>
              <button aria-label="複製" onClick={() => dup(i)}>⧉</button>
              <button aria-label="消す" onClick={() => del(i)}>✕</button>
            </div>
          </div>)}
          <button className="addclip" onClick={() => setGallery(true)}>＋<span>テンプレを追加</span></button>
        </div>
        <div className="actions">
          <button className="btn primary" disabled={web?.state === 'running' || !clips.length} onClick={renderWeb}>MP4に書き出す（ブラウザ）</button>
          {server && <button className="btn" disabled={job?.state === 'running' || job?.state === 'start' || !clips.length} onClick={render}>Macで書き出す（高速）</button>}
          <button className="btn" onClick={exportJson}>設定を保存</button>
          <label className="btn">設定を読み込む<input type="file" accept="application/json" hidden onChange={importJson} /></label>
          <button className="btn ghost" onClick={() => setGallery(true)}>セットから選ぶ</button>
        </div>
        {web && <div className={'job ' + web.state}>
          {web.state === 'running' && <><div className="bar"><i style={{width: `${Math.round(web.progress * 100)}%`}} /></div><span>書き出し中… {Math.round(web.progress * 100)}%（このタブを開いたままにしてください）</span></>}
          {web.state === 'done' && <span id="webdone">できました（{(web.size / 1e6).toFixed(1)}MB・{web.sec}秒）：<button className="btn small primary" onClick={() => saveFile(web.blob, 'どうが.mp4')}>MP4を保存</button> <a href={web.url} target="_blank" rel="noreferrer">別タブで見る</a></span>}
          {web.state === 'error' && <span id="weberr">書き出しに失敗：{web.message}</span>}
        </div>}
        {job && <div className={'job ' + job.state}>
          {(job.state === 'running' || job.state === 'start') && <><div className="bar"><i style={{width: `${Math.round((job.progress || 0) * 100)}%`}} /></div><span>Macで書き出し中… {Math.round((job.progress || 0) * 100)}%</span></>}
          {job.state === 'done' && <span>できました：<a href={'/out/' + encodeURIComponent(job.file)} target="_blank" rel="noreferrer">{job.file}</a>（out フォルダにも保存済み）</span>}
          {job.state === 'error' && <span>うまくいきませんでした：{job.message}</span>}
        </div>}
        {saveWarn && <p className="note warn">画像や音声が大きく、この画面には自動で保存できませんでした。「設定を保存」でファイルに残してください。</p>}
      </section>

      <section className="form">
        {!cur ? <div className="empty"><p>まだ場面がありません。</p><button className="btn primary" onClick={() => setGallery(true)}>テンプレを追加</button></div> : <>
          <div className="formhead"><img src={THUMB(cur.template)} alt="" /><div><b>{sel + 1}. {T?.name}</b><small>{T?.genre}・{S?.name}・{T?.id}</small></div></div>
          <div className="tabs" role="tablist">{['文字', '見た目', 'キャラ', '全体'].map((x) => <button key={x} role="tab" aria-selected={tab === x} className={tab === x ? 'on' : ''} onClick={() => setTab(x)}>{x}</button>)}</div>
          {tab === '文字' && <div className="panel">
            {S.fields.map((f) => <div className="field" key={f.key}><label>{f.label}</label><Field f={f} value={cur.props[f.key]} onChange={(v) => updClip((c) => { c.props[f.key] = v; })} /></div>)}
            <div className="field"><label>長さ（{sec(clipFrames(cur))}秒）</label><div className="row"><input type="range" min={0.5} max={3} step={0.1} value={cur.length || 1} onChange={(e) => updClip((c) => { c.length = Number(e.target.value); })} /><output>×{(cur.length || 1).toFixed(1)}</output></div></div>
            <button className="btn ghost small" onClick={() => updClip((c) => { c.props = clone(T.props); c.length = 1; })}>文字を最初にもどす</button>
          </div>}
          {tab === '見た目' && <div className="panel">
            <div className="field"><label>色</label><Swatches value={cur.style.palette} onChange={(v) => updClip((c) => { c.style.palette = v; })} /></div>
            <Sel label="書体" value={cur.style.font} options={FONT_NAMES} onChange={(v) => updClip((c) => { c.style.font = v; })} />
            <div className="two">
              <Sel label="背景" value={cur.style.bg} options={BACKGROUNDS} onChange={(v) => updClip((c) => { c.style.bg = v; })} />
              <Sel label="出てくる動き" value={cur.style.motion} options={MOTIONS} onChange={(v) => updClip((c) => { c.style.motion = v; })} />
            </div>
            <Sel label="飾り" value={cur.style.deco} options={DECOS} onChange={(v) => updClip((c) => { c.style.deco = v; })} />
            <div className="field"><label>効果音</label>
              <div className="seg">{['あり', 'なし'].map((x) => <button key={x} className={(cur.sfx || 'あり') === x ? 'on' : ''} onClick={() => updClip((c) => { c.sfx = x; })}>{x}</button>)}</div>
              <p className="note">この場面で鳴る音：{[...new Set(sceneCues(cur.scene, cur.props).map((c) => SE_NAMES[c.se]))].join('・') || 'なし'}</p></div>
            <button className="btn ghost small" onClick={() => updClip((c) => { c.style = {...T.style}; })}>見た目を最初にもどす</button>
            {(project.theme?.palette || project.theme?.font) && <p className="note warn">「全体」で色や書体をそろえているので、そちらが優先されます。</p>}
          </div>}
          {tab === 'キャラ' && <CharaPanel c={cur.chara} onChange={(v) => updClip((c) => { c.chara = v; })} voice={cur.voice} onVoice={setVoice} />}
          {tab === '全体' && <div className="panel">
            <div className="field"><label>全部の場面の色をそろえる</label><Swatches allowNone value={project.theme?.palette} onChange={(v) => upd((n) => { n.theme = {...(n.theme || {}), palette: v}; })} /></div>
            <Sel label="全部の場面の書体をそろえる" value={project.theme?.font || ''} options={['', ...FONT_NAMES]} names={{'': 'テンプレのまま'}} onChange={(v) => upd((n) => { n.theme = {...(n.theme || {}), font: v}; })} />
            <div className="field"><label>効果音の音量（全部の場面）</label>
              <div className="row"><input type="range" min={0} max={1} step={0.05} value={project.sfxVolume ?? 0.5} onChange={(e) => upd((n) => { n.sfxVolume = Number(e.target.value); })} /><output>{Math.round((project.sfxVolume ?? 0.5) * 100)}</output></div>
              <div className="sebtns">{Object.entries(SE_NAMES).map(([k, n]) => <button key={k} className="btn small ghost" onClick={() => { const a = new Audio(seUrl(k)); a.volume = project.sfxVolume ?? 0.5; a.play().catch(() => {}); }}>▶ {n}</button>)}</div>
              <p className="note">効果音はこの道具のために作った音なので、自由に使えます。</p></div>
            <div className="field"><label>BGM（動画の最初から最後まで、くり返し流れます）</label>
              <div className="row">{project.bgm ? <><audio src={project.bgm} controls /><button className="btn small ghost" onClick={() => upd((n) => { n.bgm = ''; })}>はずす</button></>
                : <label className="btn small">音楽ファイルをえらぶ<input type="file" accept="audio/*" hidden onChange={async (e) => { const fl = e.target.files[0]; if (fl) { const u = await readUrl(fl); upd((n) => { n.bgm = u; }); } e.target.value = ''; }} /></label>}</div>
              {project.bgm && <div className="row"><span className="note">音量</span><input type="range" min={0} max={1} step={0.05} value={project.bgmVolume ?? 0.25} onChange={(e) => upd((n) => { n.bgmVolume = Number(e.target.value); })} /><output>{Math.round((project.bgmVolume ?? 0.25) * 100)}</output></div>}
              {project.bgm && <><label className="check"><input type="checkbox" checked={project.duck !== false} onChange={(e) => upd((n) => { n.duck = e.target.checked; })} /> 声が鳴っているあいだはBGMを小さくする</label>
                {project.duck !== false && <div className="row"><span className="note">下げたときの大きさ</span><input type="range" min={0} max={0.8} step={0.05} value={project.duckLevel ?? 0.3} onChange={(e) => upd((n) => { n.duckLevel = Number(e.target.value); })} /><output>{Math.round((project.duckLevel ?? 0.3) * 100)}%</output></div>}</>}
              <p className="note">使ってよい音楽だけを選んでください。</p></div>
          </div>}
        </>}
      </section>
    </div>
    <footer className="note">キャラの絵はAIで作ったものです。動画はブラウザの中だけで作られ、入力した文字・画像・音声はどこにも送られません（書体だけ Google Fonts から読みこみます）。Remotion の利用条件：個人と3人以下の会社は無料、それより大きい会社はライセンスが必要です。</footer>
    {gallery && <Gallery onPick={add} onSet={useSet} onClose={() => setGallery(false)} />}
  </div>;
};
createRoot(document.getElementById('root')).render(<App />);
