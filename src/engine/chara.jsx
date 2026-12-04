import React from 'react';
import {Img, staticFile, useCurrentFrame, useVideoConfig, random} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';

export const CHARA_SETS = {hanako: 'はなこ（切り絵・黄色いパーカー）', sumire: 'すみれ（切り絵・ジャンパースカート）'};
export const EXPRESSIONS = {normal: 'ふつう', smile: '笑顔', surprise: 'おどろき', trouble: 'こまる', think: 'かんがえる'};
const EXPR_KEYS = ['normal', 'smile', 'surprise', 'trouble', 'think', 'mouth_half', 'mouth_open', 'blink'];
export const CHARA_FILES = EXPR_KEYS;

// 画像の場所：編集画面（ブラウザ）は window.__CHARA_BASE__、コマンドで書き出すときは public/charas
export const charaUrl = (set, key, custom) => {
  if (set === 'custom') return (custom && (custom[key] || custom.normal)) || '';
  const base = typeof window !== 'undefined' && window.__CHARA_BASE__;
  return base ? `${base}${set}/${key}.png` : staticFile(`charas/${set}/${key}.png`);
};

const VoiceAmp = ({src, children}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const data = useAudioData(src);
  if (!data) return children(0);
  const v = visualizeAudio({fps, frame: f, audioData: data, numberOfSamples: 16});
  return children(Math.min(1, (v.slice(0, 8).reduce((a, b) => a + b, 0) / 8) * 6));
};

// c = {set, expr, pos, talk, move, custom}
export const Character = ({c, voice, height = 760}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const t = f / fps;
  if (!c || !c.set || c.pos === 'なし') return null;
  const draw = (amp) => {
    const talking = voice ? amp > 0.12 : c.talk === true || c.talk === 'はなす';
    let key = c.expr || 'normal';
    if (key === 'normal') {
      if (talking) {
        const level = voice ? amp : 0.5 + 0.5 * Math.sin(t * 22 + Math.sin(t * 7) * 2);
        key = level > 0.55 ? 'mouth_open' : level > 0.2 ? 'mouth_half' : 'normal';
      } else {
        const cyc = (f + Math.floor(random(c.set) * 50)) % 110; if (cyc < 5) key = 'blink';
      }
    }
    const x = c.pos === '左' ? 330 : c.pos === '中央' ? 960 : 1590;
    const move = c.move || 'ゆれ';
    const bob = move === 'ジャンプ' ? -Math.abs(Math.sin(t * 4)) * 40 : move === 'なし' ? 0 : Math.sin(t * 2.4) * 8 - (talking ? 6 : 0);
    const tilt = move === 'ゆれ' ? Math.sin(t * 1.6) * 1.5 : 0;
    const enter = Math.min(1, f / 12);
    return <div style={{position: 'absolute', left: x, bottom: -36, height, transform: `translateX(-50%) translateY(${bob + (1 - enter) * 300}px) rotate(${tilt}deg)`, transformOrigin: '50% 100%'}}>
      {/* 全部の絵を先に読みこんでおく（切りかえでちらつかないように） */}
      {EXPR_KEYS.map((k) => <Img key={k} src={charaUrl(c.set, k, c.custom)} style={{height: '100%', display: k === key ? 'block' : 'none'}} />)}
    </div>;
  };
  return voice ? <VoiceAmp src={voice}>{draw}</VoiceAmp> : draw(0);
};
