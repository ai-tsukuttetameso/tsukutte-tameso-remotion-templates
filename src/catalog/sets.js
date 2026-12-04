// 組み合わせセット：テンプレを何個かならべた「1本分のひな形」。props は元のテンプレに上書きする
import {CATALOG, toClip} from './catalog.js';
import {BOTTLE} from './images.js';
const byId = Object.fromEntries(CATALOG.map((t) => [t.id, t]));
const c = (id, props = {}, extra = {}) => ({id, props, ...extra});
export const SETS = [
  {id: 'S1', name: '商品紹介ショート', desc: '登場 → 特長 → くらべる → 値段 → 登録のお願い', theme: {palette: 'ソーダ', font: ''}, clips: [
    c('1-3', {label: 'NEW ITEM', title: 'アクアミスト', subtitle: 'ひと吹きで、うるおい'}),
    c('3-1'),
    c('3-7', {heading: 'いつものと何がちがう？'}, {transition: 'スライド'}),
    c('3-4', {badge: 'NEW', name: 'アクアミスト', oldPrice: '', price: '¥1,480', period: '12月1日 発売', image: BOTTLE}, {transition: 'ズーム'}),
    c('10-1')]},
  {id: 'S2', name: '自己紹介', desc: 'あいさつ → 名前カード → 数字 → 好きなもの → これまで → お願い', theme: {palette: 'さくら', font: ''}, clips: [
    c('1-7'), c('2-1'), c('2-5', {}, {transition: 'ズーム'}), c('2-6'), c('2-8', {}, {transition: 'スライド'}), c('10-4')]},
  {id: 'S3', name: 'ランキング発表', desc: '予告 → カウントダウン → 下から発表 → 1位ドン → まとめ', theme: {palette: 'レモン', font: ''}, clips: [
    c('4-4'), c('4-8'), c('4-1', {}, {transition: 'ワイプ'}), c('4-5', {}, {transition: 'ズーム'}),
    c('10-6', {heading: 'きょうのまとめ', items: ['1位はいちごタルト', '2位はチーズケーキ', 'コメントで推しを教えてね']})]},
  {id: 'S4', name: 'やり方解説', desc: 'テーマ → 準備 → 手順 → 注意 → クイズ → まとめ', theme: {palette: 'ミント', font: ''}, clips: [
    c('1-4', {label: 'きょうのテーマ', title: 'はじめての\nパンケーキ', subtitle: '3ステップ・10分'}),
    c('5-3', {items: ['ホットケーキミックス', 'たまご・牛乳', 'フライパン']}),
    c('5-1', {heading: 'かんたん3ステップ', steps: ['まぜる', '焼く', 'ひっくり返す']}),
    c('5-5', {headline: 'ここだけは気をつけて', body: '火は弱火で。\nふつふつ泡が出たら、ひっくり返そう。'}),
    c('5-6', {question: 'ひっくり返すタイミングは？', choices: ['すぐ', '泡が出たら', '10分後'], answer: 2, explain: '表面に泡が出たら'}),
    c('5-9', {items: ['弱火でじっくり', '泡が出たら返す', '10分でできる']})]},
  {id: 'S5', name: 'お知らせ', desc: 'キャラが告知 → ニュース → 変わったこと → 予定 → 公開日', theme: {palette: 'ラベンダー', font: ''}, clips: [
    c('6-8'), c('6-1'), c('6-6', {}, {transition: 'スライド'}), c('6-9'), c('6-4', {}, {transition: 'ズーム'})]},
  {id: 'S6', name: 'AIくらべ', desc: 'ドン → 対決 → 何倍ちがう → ビフォーアフター → 感想 → 結論', theme: {palette: 'ナイト', font: ''}, clips: [
    c('1-9', {title: 'AI対決', subtitle: '同じ指示で作らせたら'}), c('7-4'), c('7-3', {}, {transition: 'ズーム'}), c('7-2'), c('7-8'), c('7-5', {}, {transition: 'ワイプ'})]},
  {id: 'S7', name: 'クイズ番組', desc: 'タイトル → キャラが出題 → 4択 → 2択 → 正解率 → また見てね', theme: {palette: 'ラベンダー', font: ''}, clips: [
    c('8-4'), c('8-7'), c('8-1', {}, {transition: 'スライド'}), c('8-2', {}, {transition: 'スライド'}), c('8-9'), c('10-7')]},
  {id: 'S8', name: 'セール告知', desc: '最大〇%OFF → 半額 → 特典 → クーポン → 終了まで', theme: {palette: 'ビタミン', font: ''}, clips: [
    c('9-6'), c('9-1', {}, {transition: 'ズーム'}), c('9-5'), c('9-4', {}, {transition: 'スライド'}), c('9-3')]},
  {id: 'S9', name: 'YouTube 1本の型', desc: 'カウントダウン → タイトル → 自己紹介 → 次回予告 → 登録のお願い', theme: {palette: '', font: ''}, clips: [
    c('1-6'), c('1-10'), c('2-3'), c('10-3', {}, {transition: 'スライド'}), c('10-1')]},
  {id: 'S10', name: 'ゲーム風', desc: 'スタート → ランキング → クイズ → 対決 → エンド', theme: {palette: 'ネオン', font: 'ドット'}, clips: [
    c('1-5'), c('4-7', {}, {transition: 'ワイプ'}), c('8-10'), c('7-10', {}, {transition: 'ズーム'}), c('10-8')]},
];
export const setToProject = (s) => ({
  clips: s.clips.map((x, i) => { const t = byId[x.id]; const cl = toClip(t); Object.assign(cl.props, JSON.parse(JSON.stringify(x.props || {}))); cl.transition = i === 0 ? 'フェード' : x.transition || 'フェード'; return cl; }),
  theme: {...s.theme}, bgm: '', bgmVolume: 0.25, sfxVolume: 0.5,
});
