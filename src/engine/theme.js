// 色・書体・背景・動きの候補。テンプレはこの名前で指定する
export const PALETTES = {
  'さくら':     {bg1: '#ffe3ef', bg2: '#fff6fa', main: '#ff6fa3', sub: '#ffd0e2', accent: '#8f7bff', text: '#2b2730', onMain: '#ffffff'},
  'ラベンダー': {bg1: '#ece6ff', bg2: '#fbf9ff', main: '#8f7bff', sub: '#dcd3ff', accent: '#ff8fb8', text: '#27233a', onMain: '#ffffff'},
  'ミント':     {bg1: '#dff6ef', bg2: '#f7fffc', main: '#2fb49a', sub: '#c6efe4', accent: '#ff8a5b', text: '#1f2d2a', onMain: '#ffffff'},
  'レモン':     {bg1: '#fff4c7', bg2: '#fffdf2', main: '#f5b400', sub: '#ffe9a0', accent: '#3d7bff', text: '#2e2a1f', onMain: '#2e2a1f'},
  'ソーダ':     {bg1: '#dff1ff', bg2: '#f6fbff', main: '#2f8cff', sub: '#cbe6ff', accent: '#ff5d8f', text: '#1d2836', onMain: '#ffffff'},
  'ナイト':     {bg1: '#1b1830', bg2: '#2c2550', main: '#9b7bff', sub: '#3a3266', accent: '#ffd166', text: '#f4f1ff', onMain: '#ffffff'},
  'くすみ':     {bg1: '#efe6e9', bg2: '#faf6f7', main: '#c98aa0', sub: '#e7d2da', accent: '#8e86b8', text: '#3a3136', onMain: '#ffffff'},
  'ビタミン':   {bg1: '#ffe2cf', bg2: '#fff7f1', main: '#ff6b35', sub: '#ffd2b8', accent: '#00a6a6', text: '#2f2119', onMain: '#ffffff'},
  'モノトーン': {bg1: '#ececec', bg2: '#fafafa', main: '#222222', sub: '#d6d6d6', accent: '#ff3b5c', text: '#1a1a1a', onMain: '#ffffff'},
  'ネオン':     {bg1: '#0c0f1f', bg2: '#141a35', main: '#00e5ff', sub: '#1f2a55', accent: '#ff2bd6', text: '#eafcff', onMain: '#06121a'},
};
export const FONTS = {
  'まるゴシック': '"Zen Maru Gothic"', 'まるもじ': '"M PLUS Rounded 1c"', 'すっきり': '"Noto Sans JP"', 'ふとまる': '"Mochiy Pop One"',
  'ずっしり': '"Dela Gothic One"', 'ロックンロール': '"RocknRoll One"', 'てがき': '"Yusei Magic"', 'ドット': '"DotGothic16"',
  'かっちり': '"Zen Kaku Gothic New"', 'やさしい': '"Kosugi Maru"',
};
export const FONT_CSS = 'https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@500;700;900&family=M+PLUS+Rounded+1c:wght@500;800&family=Noto+Sans+JP:wght@500;700;900&family=Mochiy+Pop+One&family=Dela+Gothic+One&family=RocknRoll+One&family=Yusei+Magic&family=DotGothic16&family=Zen+Kaku+Gothic+New:wght@500;700;900&family=Kosugi+Maru&display=block';
export const fontStack = (name) => `${FONTS[name] || FONTS['まるゴシック']}, "Hiragino Maru Gothic ProN", "Hiragino Sans", sans-serif`;
export const BACKGROUNDS = ['グラデーション', 'ドット', 'ストライプ', 'チェック', '集中線', 'なみ', 'キラキラ', 'ノート', 'まる', 'むじ'];
export const MOTIONS = ['ぽよん', 'スライド', 'ズーム', 'くるっと', 'ふわっと', 'ドン'];
export const DECOS = ['キラキラ', '紙ふぶき', 'あわ', 'なし'];
export const TRANSITIONS = ['フェード', 'スライド', 'ワイプ', 'ズーム', 'なし'];
export const PALETTE_NAMES = Object.keys(PALETTES);
export const FONT_NAMES = Object.keys(FONTS);
export const pal = (name) => PALETTES[name] || PALETTES['さくら'];
