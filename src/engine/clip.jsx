import React from 'react';
import {Audio as MediaAudio} from '@remotion/media';
import {AbsoluteFill, Html5Audio, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {sceneCues, seUrl} from './sfx.js';
import {Background, Deco} from './bg.jsx';
import {Character} from './chara.jsx';
import {pal, fontStack} from './theme.js';
import {SCENES} from './scenes/index.js';

// 1つの場面（テンプレ1つ分）。clip = {scene, style:{palette,font,bg,motion,deco}, props, chara, voice, voiceSec, sfx:'あり'|'なし'}
// プレビューと Mac での書き出しは Html5Audio、ブラウザ書き出しだけ @remotion/media（Html5Audio が使えないため）
export const Clip = ({clip, theme, sfxVolume = 0.5, webExport = false}) => {
  const Audio = webExport ? MediaAudio : Html5Audio;
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const st = {...clip.style, ...(theme || {})};
  const p = pal(st.palette);
  const S = SCENES[clip.scene];
  if (!S) return <AbsoluteFill style={{background: '#000', color: '#fff', fontSize: 50, alignItems: 'center', justifyContent: 'center'}}>場面「{clip.scene}」がありません</AbsoluteFill>;
  const ch = clip.chara && clip.chara.set && clip.chara.pos !== 'なし' ? clip.chara : null;
  const area = !ch ? {x: 0, w: 1920} : ch.pos === '左' ? {x: 620, w: 1300} : ch.pos === '中央' ? {x: 0, w: 1920} : {x: 0, w: 1300};
  const ctx = {f, fps, p, m: st.motion || 'ぽよん', font: fontStack(st.font), area, layout: clip.props?.layout};
  return (
    <AbsoluteFill style={{fontFamily: ctx.font, color: p.text, overflow: 'hidden'}}>
      <Background type={st.bg} p={p} f={f} />
      <S.Component {...clip.props} ctx={ctx} />
      <Character c={ch} voice={clip.voice} />
      <Deco type={st.deco} p={p} f={f} />
      {clip.voice && <Audio src={clip.voice} volume={clip.voiceVolume ?? 1} />}
      {clip.sfx !== 'なし' && sfxVolume > 0 && sceneCues(clip.scene, clip.props).map((c, i) => <Sequence key={'se' + i} from={c.at} durationInFrames={60} layout="none"><Audio src={seUrl(c.se)} volume={c.v * sfxVolume} /></Sequence>)}
    </AbsoluteFill>
  );
};
export const clipFrames = (clip) => { const S = SCENES[clip.scene]; return Math.max(30, Math.round((S ? S.duration(clip.props || {}) : 3) * 30 * (clip.length || 1))); };
