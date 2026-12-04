import React from 'react';
import {AbsoluteFill, Html5Audio, interpolate} from 'remotion';
import {Audio as MediaAudio} from '@remotion/media';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {Clip, clipFrames} from './clip.jsx';
import {useFonts} from './fonts.jsx';

export const TR_FRAMES = 15;
const zoom = () => ({component: ({children, presentationDirection, presentationProgress}) => {
  const s = presentationDirection === 'entering' ? interpolate(presentationProgress, [0, 1], [1.4, 1]) : interpolate(presentationProgress, [0, 1], [1, 0.7]);
  const o = presentationDirection === 'entering' ? presentationProgress : 1 - presentationProgress;
  return <AbsoluteFill style={{transform: `scale(${s})`, opacity: o}}>{children}</AbsoluteFill>;
}, props: {}});
const pres = (t) => t === 'スライド' ? slide({direction: 'from-right'}) : t === 'ワイプ' ? wipe({direction: 'from-left'}) : t === 'ズーム' ? zoom() : fade();

// project = {clips:[clip], theme:{palette,font}|null, bgm, bgmVolume}
export const projectFrames = (project) => {
  const cs = project.clips || []; if (!cs.length) return 30;
  let total = cs.reduce((a, c) => a + clipFrames(c), 0);
  cs.slice(1).forEach((c) => { if ((c.transition || 'フェード') !== 'なし') total -= TR_FRAMES; });
  return Math.max(30, total);
};

// 各場面が始まるコマ
export const clipStarts = (project) => { let a = 0; return (project.clips || []).map((c, i) => { if (i > 0 && (c.transition || 'フェード') !== 'なし') a -= TR_FRAMES; const s = a; a += clipFrames(c); return s; }); };
// 声が鳴っているあいだはBGMを下げる（0〜1 の下げ具合）
const duckAt = (f, spans) => { let w = 0; for (const [a, b] of spans) { const up = Math.min(1, Math.max(0, (f - a + 6) / 6)); const down = Math.min(1, Math.max(0, (b + 12 - f) / 12)); w = Math.max(w, Math.min(up, down)); } return w; };

const allText = (project) => JSON.stringify((project.clips || []).map((c) => c.props)).replace(/data:[^"]+/g, '');

export const ProjectVideo = (project) => {
  useFonts(allText(project));
  const cs = project.clips || [];
  const theme = project.theme && (project.theme.palette || project.theme.font) ? Object.fromEntries(Object.entries(project.theme).filter(([, v]) => v)) : null;
  const Audio = project.webExport ? MediaAudio : Html5Audio;
  const st = clipStarts(project);
  const spans = cs.map((c, i) => c.voice && c.voiceSec ? [st[i], st[i] + Math.min(clipFrames(c), Math.round(c.voiceSec * 30))] : null).filter(Boolean);
  if (!cs.length) return <AbsoluteFill style={{background: '#222', color: '#fff', fontSize: 60, alignItems: 'center', justifyContent: 'center'}}>テンプレを追加してください</AbsoluteFill>;
  return <AbsoluteFill style={{background: '#000'}}>
    <TransitionSeries>
      {cs.flatMap((c, i) => {
        const out = [];
        if (i > 0 && (c.transition || 'フェード') !== 'なし') out.push(<TransitionSeries.Transition key={'t' + i} presentation={pres(c.transition || 'フェード')} timing={linearTiming({durationInFrames: TR_FRAMES})} />);
        out.push(<TransitionSeries.Sequence key={'s' + i} durationInFrames={clipFrames(c)}><Clip clip={c} theme={theme} sfxVolume={project.sfxVolume ?? 0.5} webExport={!!project.webExport} /></TransitionSeries.Sequence>);
        return out;
      })}
    </TransitionSeries>
    {project.bgm && <Audio src={project.bgm} loop loopVolumeCurveBehavior="extend" volume={(f) => { const base = project.bgmVolume ?? 0.3; const d = project.duck === false ? 0 : duckAt(f, spans); return base * (1 - d * (1 - (project.duckLevel ?? 0.3))); }} />}
  </AbsoluteFill>;
};
