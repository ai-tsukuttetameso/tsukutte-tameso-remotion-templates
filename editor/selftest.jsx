// 全テンプレの自動テスト（開発用）。/selftest#preview または #export
import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Player} from '@remotion/player';
import {renderMediaOnWeb} from '@remotion/web-renderer';
import {ProjectVideo, projectFrames} from '../src/engine/project.jsx';
import {CATALOG, toClip} from '../src/catalog/catalog.js';
window.__CHARA_BASE__ = 'charas/'; window.__SE_BASE__ = 'se/';

const cases = () => {
  const cs = CATALOG.map((t) => ({id: t.id, name: t.name, project: {clips: [toClip(t)], theme: null, sfxVolume: 0.5}}));
  // 声・BGM・キャラ・つなぎを全部入れた組み合わせ
  const mix = ['1-7', '2-1', '4-1', '8-1', '10-1'].map((id) => toClip(CATALOG.find((t) => t.id === id)));
  mix[1].voice = 'se/_test_voice.wav'; mix[1].voiceSec = 2.3; mix[1].chara = {set: 'sumire', expr: 'normal', pos: '左', talk: false, move: 'ゆれ'};
  mix[2].transition = 'ワイプ'; mix[3].transition = 'ズーム'; mix[4].transition = 'スライド';
  cs.push({id: 'MIX', name: '声・BGM・キャラ入り', project: {clips: mix, theme: {palette: 'ミント', font: ''}, bgm: 'se/_test_bgm.mp3', bgmVolume: 0.3, sfxVolume: 0.5}});
  return cs;
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const PreviewTest = () => {
  const list = useRef(cases()).current;
  const [i, setI] = useState(0); const [res, setRes] = useState([]);
  const ref = useRef(null);
  useEffect(() => {
    if (i >= list.length) { window.__done = true; return; }
    const p = ref.current; let last = -1, same = 0, done = false; const t0 = Date.now();
    const finish = (r) => { if (done) return; done = true; clearInterval(iv); setRes((x) => { const n = [...x, {id: list[i].id, ...r, sec: ((Date.now() - t0) / 1000).toFixed(1)}]; window.__results = n; return n; }); setTimeout(() => setI(i + 1), 100); };
    const onEnd = () => finish({ok: true});
    const onErr = (e) => finish({ok: false, why: 'error ' + (e.detail?.error?.message || '')});
    p.addEventListener('ended', onEnd); p.addEventListener('error', onErr);
    p.play();
    const total = projectFrames(list[i].project);
    const iv = setInterval(() => { const f = p.getCurrentFrame(); if (f === last) { same += 250; if (same > 4000) finish({ok: false, why: `止まった frame ${f}/${total}`}); } else { same = 0; last = f; } }, 250);
    return () => { clearInterval(iv); p.removeEventListener('ended', onEnd); p.removeEventListener('error', onErr); };
  }, [i]);
  const c = list[Math.min(i, list.length - 1)];
  return <div><h1>プレビュー自動テスト {res.length}/{list.length}</h1>
    {i < list.length && <Player key={c.id} ref={ref} component={ProjectVideo} inputProps={c.project} durationInFrames={projectFrames(c.project)} fps={30} compositionWidth={1920} compositionHeight={1080}
      style={{width: 480}} playbackRate={4} initiallyMuted acknowledgeRemotionLicense />}
    <pre id="out">{res.filter((r) => !r.ok).map((r) => JSON.stringify(r)).join('\n') || 'NGなし'}</pre></div>;
};

const ExportTest = () => {
  const [res, setRes] = useState([]);
  useEffect(() => { (async () => {
    const out = [];
    for (const c of cases()) {
      const t0 = Date.now(); const pj = {...c.project, webExport: true}; const want = projectFrames(pj) / 30;
      try {
        const {getBlob} = await renderMediaOnWeb({composition: {component: ProjectVideo, id: 'P', width: 1920, height: 1080, fps: 30, durationInFrames: projectFrames(pj), defaultProps: pj}, inputProps: pj, licenseKey: 'free-license'});
        const blob = await getBlob(); const url = URL.createObjectURL(blob);
        const v = document.createElement('video'); v.muted = true; v.src = url; await new Promise((r) => { v.onloadeddata = r; v.onerror = r; });
        const b = await new AudioContext().decodeAudioData(await blob.arrayBuffer());
        const ok = Math.abs(v.duration - want) < 0.2 && Math.abs(b.duration - want) < 0.2;
        out.push({id: c.id, ok, want: want.toFixed(1), video: v.duration.toFixed(1), audio: b.duration.toFixed(1), sec: ((Date.now() - t0) / 1000).toFixed(0)}); URL.revokeObjectURL(url);
      } catch (e) { out.push({id: c.id, ok: false, why: String(e && e.message || e).slice(0, 200)}); }
      window.__results = [...out]; setRes([...out]); await sleep(100);
    }
    window.__done = true;
  })(); }, []);
  return <div><h1>書き出し自動テスト {res.length}/101</h1><pre id="out">{res.filter((r) => !r.ok).map((r) => JSON.stringify(r)).join('\n') || 'NGなし'}</pre></div>;
};
createRoot(document.getElementById('root')).render(location.hash === '#export' ? <ExportTest /> : <PreviewTest />);
