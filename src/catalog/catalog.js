import {BOTTLE, MUG, GIFT, BEFORE, AFTER} from './images.js';
// 10ジャンル × 10テンプレ。style は「色/書体/背景/動き/飾り」
export const GENRES = ['オープニング', '自己紹介', '商品紹介', 'ランキング', 'やり方・手順', 'お知らせ', 'くらべる', 'クイズ', 'セール', 'エンディング'];
const T = [];
const add = (genre, name, scene, style, props, chara) => {
  const [palette, font, bg, motion, deco] = style.split('/');
  T.push({id: `${GENRES.indexOf(genre) + 1}-${T.filter((t) => t.genre === genre).length + 1}`, genre, name, scene, style: {palette, font, bg, motion, deco}, props, chara: chara || null});
};
const ch = (set, expr = 'normal', pos = '右', talk = false, move = 'ゆれ') => ({set, expr, pos, talk, move});

// 1 オープニング
const G1 = 'オープニング';
add(G1, 'ポップに開幕', 'title', 'さくら/ふとまる/ドット/ぽよん/キラキラ', {label: 'AIでいろいろ作ってみる', title: 'つくって、ためそ！', subtitle: 'きょうも何か作ってみよう', size: 150, layout: 'まんなか'});
add(G1, 'ネオンの夜', 'title', 'ネオン/ずっしり/キラキラ/ズーム/なし', {label: 'TONIGHT', title: 'ネオンナイト', subtitle: 'はじまるよ', size: 170, layout: 'わく'});
add(G1, '帯でシュッ', 'title', 'ソーダ/かっちり/むじ/スライド/なし', {label: 'SEASON 2', title: 'あたらしい季節', subtitle: '新シリーズ スタート', size: 140, layout: '帯'});
add(G1, '手書きノート', 'title', 'レモン/てがき/ノート/ふわっと/なし', {label: 'きょうのテーマ', title: '週末の\n作りおき', subtitle: '3品・30分でできる', size: 140, layout: 'ひだり'});
add(G1, 'ゲーム風スタート', 'title', 'ナイト/ドット/チェック/ドン/キラキラ', {label: 'PRESS START', title: 'ステージ 1', subtitle: 'ぼうけんのはじまり', size: 170, layout: 'わく'});
add(G1, 'カウントダウン開幕', 'countdown', 'ビタミン/ずっしり/集中線/ドン/紙ふぶき', {title: 'まもなくスタート', from: 3, endText: 'スタート！'});
add(G1, 'キャラがあいさつ', 'talk', 'ラベンダー/まるもじ/まる/ぽよん/キラキラ', {lines: [{text: 'やっほー！'}, {text: 'きょうもいっしょに\n作ってみよう！'}]}, ch('hanako', 'smile', '右', true, 'ジャンプ'));
add(G1, 'くすみで上品', 'title', 'くすみ/かっちり/なみ/ふわっと/なし', {label: 'Daily Note', title: 'ていねいな暮らし', subtitle: 'vol.12', size: 130, layout: 'まんなか'});
add(G1, 'ドンと登場', 'title', 'モノトーン/ずっしり/集中線/ドン/紙ふぶき', {label: '', title: '大発表', subtitle: '最後まで見てね', size: 230, layout: 'まんなか'});
add(G1, 'シリーズ回数入り', 'title', 'ミント/まるゴシック/ストライプ/スライド/なし', {label: '第32回', title: '人とAIの境目', subtitle: 'AIの絵を25回直してみた', size: 140, layout: 'ひだり'}, ch('sumire', 'normal', '右'));

// 2 自己紹介
const G2 = '自己紹介';
add(G2, '名前カード', 'profile', 'さくら/まるゴシック/ドット/ぽよん/キラキラ', {role: 'テスト用キャラ', reading: 'TAMESHI HANAKO', name: 'ためし はなこ', size: 140, facts: [{icon: '🎨', text: 'AIに描いてもらった'}, {icon: '💃', text: 'おどるのが好き'}]}, ch('hanako', 'smile', '右'));
add(G2, 'ひとこと4つ', 'profile', 'ミント/まるもじ/まる/スライド/なし', {role: '会社員エンジニア', reading: 'YAMADA TARO', name: '山田 たろう', size: 140, facts: [{icon: '💻', text: 'IT歴 15年'}, {icon: '☕', text: 'コーヒー好き'}, {icon: '🏃', text: '週末はランニング'}, {icon: '🤖', text: '趣味でAI'}]});
add(G2, 'キャラが自己紹介', 'talk', 'くすみ/やさしい/なみ/ぽよん/なし', {lines: [{text: 'はじめまして、すみれです。'}, {text: 'このチャンネルの\n案内役をしています。'}, {text: 'よろしくお願いします！'}]}, ch('sumire', 'normal', '右', true));
add(G2, '名前ドーン', 'title', 'ビタミン/ずっしり/集中線/ドン/紙ふぶき', {label: 'はじめまして', title: 'はなこです！', subtitle: 'よろしくね', size: 200, layout: '帯'}, ch('hanako', 'surprise', '右', false, 'ジャンプ'));
add(G2, '数字で紹介', 'number', 'ソーダ/かっちり/むじ/ズーム/なし', {label: 'エンジニアをして', prefix: '約', value: 20, unit: '年', note: 'いまは趣味でAIを使っています'});
add(G2, '好きなもの', 'list', 'さくら/ふとまる/まる/ぽよん/キラキラ', {heading: '好きなもの', items: ['あまいもの', 'ねこ', 'キラキラしたもの'], layout: 'カード'}, ch('hanako', 'smile', '右'));
add(G2, 'できること', 'list', 'ミント/まるゴシック/ノート/スライド/なし', {heading: 'できること', items: ['アプリづくり', '動画づくり', 'AIの使いこなし'], layout: 'チェック'});
add(G2, 'これまでの流れ', 'steps', 'ラベンダー/まるもじ/グラデーション/ぽよん/なし', {heading: 'これまで', steps: ['学生時代', 'エンジニアに', 'AIで動画'], layout: 'よこ'});
add(G2, 'ナイト名刺', 'profile', 'ナイト/かっちり/キラキラ/ふわっと/なし', {role: 'Creator', reading: 'TAMESO', name: 'ためそ', size: 150, facts: [{icon: '🌙', text: '夜型'}, {icon: '🎧', text: '作業中は音楽'}]}, ch('sumire', 'smile', '右'));
add(G2, 'ゆるいメモ', 'list', 'レモン/てがき/ノート/ふわっと/なし', {heading: 'わたしのこと', items: ['朝はにがて', 'でも料理はすき', '最近はAIにはまり中'], layout: 'ふきだし'});

// 3 商品紹介
const G3 = '商品紹介';
add(G3, 'くるっと登場', 'showcase', 'ミント/まるゴシック/集中線/ぽよん/キラキラ', {image: BOTTLE, catch: 'ひと吹きで、うるおい', name: 'アクアミスト', features: ['持ち歩けるミニサイズ', 'メイクの上からOK', '香りは3種類'], layout: 'くるっと'});
add(G3, 'スポットライト', 'showcase', 'ナイト/ずっしり/キラキラ/ズーム/なし', {image: GIFT, catch: '冬の限定セット', name: 'ギフトボックス', features: [], layout: 'スポットライト'});
add(G3, 'ここがすごい', 'list', 'ソーダ/かっちり/ドット/スライド/なし', {heading: 'ここがすごい', items: ['3秒でセット完了', '電池が2週間もつ', '洗って使える'], layout: 'チェック'});
add(G3, '価格ドン', 'price', 'ビタミン/ずっしり/集中線/ドン/紙ふぶき', {badge: 'NEW', name: 'ねこマグ', oldPrice: '', price: '¥1,980', period: '12月1日 発売', image: MUG});
add(G3, '満足度', 'number', 'さくら/ふとまる/まる/ぽよん/キラキラ', {label: '使った人の満足度', prefix: '', value: 96, unit: '%', note: '（自社アンケート・100人）'});
add(G3, '使い方', 'steps', 'ミント/まるもじ/むじ/ぽよん/なし', {heading: '使い方', steps: ['キャップを外す', '顔から20cm離す', 'シュッとひと吹き'], layout: 'よこ'});
add(G3, 'いつものと比べる', 'compare', 'ソーダ/まるゴシック/ストライプ/スライド/なし', {heading: 'いつものと何がちがう？', leftTitle: 'いつもの', leftPoints: ['重い', 'すぐ乾く'], rightTitle: 'アクアミスト', rightPoints: ['軽い', 'うるおい長持ち'], verdict: '持ち歩くならこっち！'});
add(G3, 'ビフォーアフター', 'beforeafter', 'ラベンダー/まるもじ/グラデーション/ズーム/なし', {beforeImage: BEFORE, afterImage: AFTER, beforeLabel: '使う前', afterLabel: '使った後', caption: 'こんなにちがう！'});
add(G3, 'お客さんの声', 'talk', 'くすみ/やさしい/なみ/ぽよん/なし', {lines: [{text: '朝の乾燥が気にならなくなりました！'}, {text: '小さいから\nポーチに入るのがうれしい。'}]}, ch('sumire', 'smile', '右', true));
add(G3, 'ならべて見せる', 'showcase', 'くすみ/かっちり/むじ/ふわっと/なし', {image: MUG, catch: 'てざわりのいい陶器', name: 'ねこマグ', features: ['電子レンジOK', '350ml'], layout: 'ならべる'});

// 4 ランキング
const G4 = 'ランキング';
const R5 = [{label: 'いちごタルト', note: '断トツ人気'}, {label: 'チーズケーキ', note: '根強い'}, {label: 'モンブラン', note: '秋の定番'}, {label: 'プリン', note: 'なつかしい'}, {label: 'ショートケーキ', note: '王道'}];
add(G4, '下からジャジャン', 'ranking', 'レモン/ふとまる/集中線/ぽよん/キラキラ', {heading: '人気スイーツ', items: R5, layout: '下の順位から'});
add(G4, '1位から発表', 'ranking', 'ソーダ/かっちり/ストライプ/スライド/なし', {heading: '売れたアプリ', items: R5.slice(0, 4).map((x, i) => ({label: ['メモ帳', '電卓', 'タイマー', 'カレンダー'][i], note: x.note})), layout: '1位から'});
add(G4, 'トップ3', 'ranking', 'ナイト/ずっしり/キラキラ/ドン/紙ふぶき', {heading: 'ベスト3', items: R5.slice(0, 3), layout: '下の順位から'});
add(G4, 'ランキング予告', 'title', 'ビタミン/ずっしり/集中線/ドン/紙ふぶき', {label: 'ランキング', title: '人気ベスト5', subtitle: '1位はどれ？', size: 190, layout: 'まんなか'});
add(G4, '第1位を発表', 'title', 'レモン/ずっしり/キラキラ/ドン/紙ふぶき', {label: '第1位', title: 'いちごタルト', subtitle: '3年連続！', size: 170, layout: '帯'});
add(G4, '番号つきリスト', 'list', 'ミント/まるゴシック/ノート/スライド/なし', {heading: 'おすすめ5選', items: R5.map((x) => x.label), layout: '番号'});
add(G4, 'ゲーム風ランキング', 'ranking', 'ネオン/ドット/チェック/ドン/なし', {heading: 'HIGH SCORE', items: [{label: 'AAA', note: '99999'}, {label: 'BBB', note: '87500'}, {label: 'CCC', note: '64200'}], layout: '下の順位から'});
add(G4, '発表カウントダウン', 'countdown', 'さくら/ふとまる/ドット/ドン/キラキラ', {title: 'ランキング発表まで', from: 5, endText: '発表！'});
add(G4, 'ひとこと付き', 'ranking', 'くすみ/やさしい/なみ/ふわっと/なし', {heading: '冬のおすすめ', items: [{label: 'ゆず湯', note: 'ぽかぽか'}, {label: 'こたつ', note: '出られない'}, {label: '鍋', note: '野菜たっぷり'}], layout: '下の順位から'});
add(G4, 'キャラが発表', 'talk', 'ラベンダー/まるもじ/集中線/ぽよん/紙ふぶき', {lines: [{text: '第1位は……'}, {text: 'なんと、いちごタルト！'}]}, ch('hanako', 'surprise', '右', true, 'ジャンプ'));

// 5 やり方・手順
const G5 = 'やり方・手順';
add(G5, '3ステップ（よこ）', 'steps', 'ミント/まるゴシック/ドット/ぽよん/なし', {heading: 'かんたん3ステップ', steps: ['材料を切る', 'まぜる', '焼く'], layout: 'よこ'});
add(G5, '4ステップ（たて）', 'steps', 'ソーダ/かっちり/ノート/スライド/なし', {heading: 'インストールの手順', steps: ['サイトを開く', 'ダウンロード', 'ファイルを開く', '完了！'], layout: 'たて'});
add(G5, '準備するもの', 'list', 'レモン/てがき/ノート/ふわっと/なし', {heading: '準備するもの', items: ['パソコン', 'インターネット', 'やる気'], layout: 'チェック'});
add(G5, 'うまくいくコツ', 'list', 'さくら/ふとまる/まる/ぽよん/キラキラ', {heading: 'うまくいくコツ', items: ['はじめは小さく', '1つずつ試す', '記録をのこす'], layout: '番号'});
add(G5, '注意ポイント', 'news', 'ビタミン/かっちり/ストライプ/ドン/なし', {label: '注意', headline: 'ここだけは気をつけて', body: 'パスワードは人に教えない。\n保存する前に、もう一度確認しよう。', date: 'POINT', layout: '掲示板'});
add(G5, 'わかったかな？クイズ', 'quiz', 'ラベンダー/まるもじ/グラデーション/ぽよん/なし', {label: 'Q', question: '最初にやるのはどれ？', choices: ['焼く', '材料を切る', 'まぜる'], answer: 2, seconds: 3, explain: 'まずは切るところから'});
add(G5, 'かかる時間', 'number', 'ミント/ずっしり/むじ/ズーム/なし', {label: 'かかる時間は', prefix: 'たった', value: 10, unit: '分', note: 'はじめての人でも'});
add(G5, 'キャラが解説', 'talk', 'くすみ/やさしい/なみ/ふわっと/なし', {lines: [{text: 'ここがポイントだよ。'}, {text: '焦らず、\n1つずつやってみてね。'}]}, ch('sumire', 'think', '右', true));
add(G5, 'まとめ', 'list', 'ソーダ/まるゴシック/ドット/スライド/なし', {heading: 'まとめ', items: ['3ステップでできる', '10分で完成', 'コツは小さく始める'], layout: 'カード'});
add(G5, 'やる前とやった後', 'beforeafter', 'レモン/ふとまる/グラデーション/ズーム/キラキラ', {beforeImage: BEFORE, afterImage: AFTER, beforeLabel: 'やる前', afterLabel: 'やった後', caption: '部屋がすっきり！'});

// 6 お知らせ
const G6 = 'お知らせ';
add(G6, 'ニュース風', 'news', 'ソーダ/かっちり/むじ/ふわっと/なし', {label: 'お知らせ', headline: '新しい動画を公開しました', body: '今回は「人とAIの境目」。\nAIの絵を25回直してみました。', date: '2026.12.11', layout: 'ニュース'});
add(G6, '掲示板', 'news', 'レモン/てがき/チェック/ぽよん/なし', {label: 'おしらせ', headline: '年末年始もお休みなし！', body: '12月も毎日19時に投稿します。', date: '12月', layout: '掲示板'});
add(G6, 'テロップ速報', 'news', 'モノトーン/ずっしり/むじ/スライド/なし', {label: '速報', headline: 'チャンネル登録 1000人 達成', body: 'いつも見てくれてありがとうございます！', date: 'NEWS', layout: 'テロップ'});
add(G6, '公開日ドン', 'title', 'さくら/ずっしり/集中線/ドン/紙ふぶき', {label: '12月11日（木）', title: '19時 公開', subtitle: 'お楽しみに！', size: 200, layout: '帯'});
add(G6, 'まもなく公開', 'countdown', 'ナイト/ずっしり/キラキラ/ドン/キラキラ', {title: 'まもなく公開', from: 3, endText: '公開！'});
add(G6, 'ここが変わりました', 'list', 'ミント/まるゴシック/ドット/スライド/なし', {heading: 'ここが変わりました', items: ['画質が4Kに', '字幕が見やすく', '毎日投稿に'], layout: 'チェック'});
add(G6, '登録者ありがとう', 'number', 'ビタミン/ふとまる/まる/ドン/紙ふぶき', {label: 'チャンネル登録者', prefix: '', value: 1000, unit: '人', note: 'ありがとうございます！'});
add(G6, 'キャラがお知らせ', 'talk', 'ラベンダー/まるもじ/まる/ぽよん/キラキラ', {lines: [{text: 'お知らせです！'}, {text: '来週から\n新シリーズが始まります。'}]}, ch('hanako', 'smile', '右', true));
add(G6, 'これからの予定', 'steps', 'くすみ/かっちり/なみ/ふわっと/なし', {heading: 'これからの予定', steps: ['12月：新シリーズ', '1月：生配信', '2月：100回記念'], layout: 'たて'});
add(G6, 'ネオン速報', 'news', 'ネオン/ずっしり/キラキラ/スライド/なし', {label: 'BREAKING', headline: '新作アプリ公開', body: '概要欄からすぐ遊べます', date: 'NOW', layout: 'テロップ'});

// 7 くらべる
const G7 = 'くらべる';
add(G7, 'VS対決', 'compare', 'ビタミン/ずっしり/集中線/ドン/なし', {heading: 'どっちがいい？', leftTitle: 'Aの案', leftPoints: ['安い', '早い'], rightTitle: 'Bの案', rightPoints: ['きれい', '長持ち'], verdict: '用途で選ぼう'});
add(G7, 'ビフォーアフター', 'beforeafter', 'ソーダ/かっちり/むじ/ズーム/なし', {beforeImage: BEFORE, afterImage: AFTER, beforeLabel: 'BEFORE', afterLabel: 'AFTER', caption: '1か月でこう変わった'});
add(G7, '何倍ちがう？', 'number', 'レモン/ずっしり/集中線/ドン/紙ふぶき', {label: '速さのちがいは', prefix: '', value: 3, unit: '倍', note: '同じ指示なのに'});
add(G7, 'AI対決', 'compare', 'ナイト/かっちり/キラキラ/スライド/なし', {heading: '同じ指示で作らせたら', leftTitle: 'AI その1', leftPoints: ['見た目が派手', '機能は少なめ'], rightTitle: 'AI その2', rightPoints: ['見た目はシンプル', '機能がたくさん'], verdict: 'あなたはどっち派？'});
add(G7, '結論', 'title', 'ミント/まるゴシック/ドット/ぽよん/キラキラ', {label: '結論', title: '使い分けが正解', subtitle: '理由は3つ', size: 150, layout: 'わく'});
add(G7, 'よい点・ざんねんな点', 'compare', 'くすみ/やさしい/なみ/ふわっと/なし', {heading: '使ってみた感想', leftTitle: 'よいところ', leftPoints: ['軽い', 'デザインがかわいい'], rightTitle: 'ざんねんなところ', rightPoints: ['少し高い', '色が2つだけ'], verdict: ''});
add(G7, '3つを比べる', 'ranking', 'ソーダ/まるもじ/ストライプ/スライド/なし', {heading: '使いやすさ', items: [{label: 'アプリA', note: 'かんたん'}, {label: 'アプリB', note: 'ふつう'}, {label: 'アプリC', note: '多機能'}], layout: '1位から'});
add(G7, 'キャラの感想', 'talk', 'さくら/ふとまる/まる/ぽよん/キラキラ', {lines: [{text: 'え、こんなにちがうの！？'}, {text: '思っていたより\n差が出ました。'}]}, ch('sumire', 'surprise', '右', true));
add(G7, 'くすみビフォーアフター', 'beforeafter', 'くすみ/かっちり/むじ/ふわっと/なし', {beforeImage: BEFORE, afterImage: AFTER, beforeLabel: '前', afterLabel: '後', caption: 'ていねいに直しました'});
add(G7, 'ネオンVS', 'compare', 'ネオン/ずっしり/キラキラ/ドン/なし', {heading: 'ROUND 1', leftTitle: 'RED', leftPoints: ['パワー', 'スピード'], rightTitle: 'BLUE', rightPoints: ['テクニック', 'スタミナ'], verdict: 'FIGHT!'});

// 8 クイズ
const G8 = 'クイズ';
add(G8, '4択クイズ', 'quiz', 'ラベンダー/まるもじ/ドット/ぽよん/なし', {label: 'Q.1', question: 'いちばん大きい動物は？', choices: ['ゾウ', 'シロナガスクジラ', 'キリン', 'カバ'], answer: 2, seconds: 3, explain: '体長30mにも'});
add(G8, '2択クイズ', 'quiz', 'ビタミン/ずっしり/集中線/ドン/なし', {label: 'Q', question: 'AIが書いたのはどっち？', choices: ['A の文', 'B の文'], answer: 1, seconds: 4, explain: '言い回しがヒント'});
add(G8, 'じっくり考える', 'quiz', 'ミント/まるゴシック/ノート/ふわっと/なし', {label: 'Q.3', question: '1から10まで全部足すと？', choices: ['45', '50', '55', '60'], answer: 3, seconds: 6, explain: '1+10 が5組'});
add(G8, 'クイズタイトル', 'title', 'さくら/ふとまる/ドット/ドン/キラキラ', {label: 'Q', title: 'わかるかな？\nAIクイズ', subtitle: '全部で5問', size: 150, layout: 'まんなか'});
add(G8, 'シンキングタイム', 'countdown', 'ソーダ/ずっしり/ストライプ/ドン/なし', {title: 'シンキングタイム', from: 5, endText: '答えは？'});
add(G8, '正解発表', 'title', 'レモン/ずっしり/集中線/ドン/紙ふぶき', {label: '正解は…', title: 'B！', subtitle: 'わかったかな？', size: 240, layout: '帯'});
add(G8, 'キャラが出題', 'talk', 'くすみ/やさしい/まる/ぽよん/なし', {lines: [{text: 'ここで問題です。'}, {text: 'AIが描いた絵は\nどれでしょう？'}]}, ch('hanako', 'think', '右', true));
add(G8, 'ゲーム風クイズ', 'quiz', 'ナイト/ドット/チェック/ドン/なし', {label: 'Q', question: 'ドット絵の「ドット」とは？', choices: ['点', '線', '面'], answer: 1, seconds: 3, explain: '小さな四角の点'});
add(G8, '正解率', 'number', 'さくら/ふとまる/まる/ズーム/キラキラ', {label: '正解できた人', prefix: '', value: 37, unit: '%', note: 'むずかしかった？'});
add(G8, 'ネオンクイズ', 'quiz', 'ネオン/かっちり/キラキラ/スライド/なし', {label: 'Q', question: '光の三原色に入らないのは？', choices: ['赤', '緑', '青', '黄'], answer: 4, seconds: 3, explain: '赤・緑・青'});

// 9 セール
const G9 = 'セール';
add(G9, '半額セール', 'price', 'ビタミン/ずっしり/集中線/ドン/紙ふぶき', {badge: '50%\nOFF', name: 'ウィンターセール', oldPrice: '¥3,960', price: '¥1,980', period: '12月25日まで', image: GIFT});
add(G9, '期間限定', 'price', 'さくら/ふとまる/ドット/ぽよん/キラキラ', {badge: '限定', name: 'ねこマグ ピンク', oldPrice: '¥2,480', price: '¥1,980', period: '今週末だけ', image: MUG});
add(G9, '終了まであと', 'countdown', 'モノトーン/ずっしり/むじ/ドン/なし', {title: 'セール終了まで', from: 5, endText: 'お早めに！'});
add(G9, 'クーポンコード', 'title', 'ミント/かっちり/チェック/ドン/キラキラ', {label: 'クーポンコード', title: 'TAMESO10', subtitle: '10%OFF・12月31日まで', size: 170, layout: 'わく'});
add(G9, '特典いろいろ', 'list', 'レモン/ふとまる/まる/ぽよん/紙ふぶき', {heading: '今だけの特典', items: ['送料無料', 'おまけ付き', 'ポイント2倍'], layout: 'チェック'});
add(G9, '最大〇%OFF', 'number', 'ビタミン/ずっしり/集中線/ドン/紙ふぶき', {label: 'ブラックフライデー', prefix: '最大', value: 70, unit: '%OFF', note: '11月28日〜12月1日'});
add(G9, '参加方法', 'steps', 'ソーダ/まるゴシック/ドット/スライド/なし', {heading: '参加方法', steps: ['フォローする', 'いいねする', 'コメントする'], layout: 'よこ'});
add(G9, '新価格', 'price', 'ソーダ/かっちり/ストライプ/ズーム/なし', {badge: 'NEW', name: 'アクアミスト', oldPrice: '', price: '¥1,480', period: '12月から新しい値段に', image: BOTTLE});
add(G9, 'キャラがおすすめ', 'talk', 'くすみ/やさしい/なみ/ぽよん/キラキラ', {lines: [{text: 'いまならお得！'}, {text: 'くわしくは\n概要欄を見てね。'}]}, ch('sumire', 'smile', '右', true));
add(G9, 'ネオンセール', 'price', 'ネオン/ずっしり/キラキラ/ドン/紙ふぶき', {badge: 'SALE', name: 'ナイトセール', oldPrice: '¥5,000', price: '¥2,500', period: '今夜24時まで'});

// 10 エンディング
const G10 = 'エンディング';
add(G10, '登録のお願い', 'ending', 'さくら/ふとまる/ドット/ぽよん/キラキラ', {message: '見てくれて\nありがとう！', sub: 'よかったら登録してね', button1: 'チャンネル登録', button2: '高評価', next: '次回もお楽しみに'});
add(G10, 'ご視聴ありがとう', 'title', 'くすみ/かっちり/なみ/ふわっと/なし', {label: 'Thank you', title: 'ご視聴\nありがとうございました', subtitle: '', size: 120, layout: 'まんなか'});
add(G10, '次回予告', 'news', 'ソーダ/まるゴシック/ストライプ/スライド/なし', {label: '次回予告', headline: 'AIに家計簿アプリを\n作らせてみた', body: '12月13日（土）19時 公開', date: 'NEXT', layout: '掲示板'});
add(G10, 'キャラがお願い', 'talk', 'ラベンダー/まるもじ/まる/ぽよん/キラキラ', {lines: [{text: '最後まで見てくれてありがとう！'}, {text: 'チャンネル登録と\nコメント、待ってるね！'}]}, ch('hanako', 'smile', '右', true, 'ジャンプ'));
add(G10, 'コメント募集', 'list', 'レモン/てがき/ノート/ぽよん/なし', {heading: 'コメントで教えてね', items: ['作ってほしいもの', 'ためしてほしいこと', '動画の感想'], layout: 'ふきだし'});
add(G10, 'きょうのまとめ', 'list', 'ミント/まるゴシック/ドット/スライド/なし', {heading: 'きょうのまとめ', items: ['AIの絵は25回で変わる', '最後は人の目が大事', '次回は家計簿'], layout: '番号'});
add(G10, 'また見てね', 'ending', 'ソーダ/まるもじ/まる/ぽよん/なし', {message: 'また見てね！', sub: '毎日19時に投稿中', button1: 'チャンネル登録', button2: '', next: ''}, ch('sumire', 'smile', '右'));
add(G10, 'ナイトエンド', 'ending', 'ナイト/かっちり/キラキラ/ふわっと/キラキラ', {message: 'おやすみなさい', sub: 'また明日', button1: 'チャンネル登録', button2: '高評価', next: '次回：星空を作る'});
add(G10, 'またね', 'title', 'くすみ/てがき/ノート/ふわっと/なし', {label: '', title: 'またね〜', subtitle: 'see you', size: 200, layout: 'まんなか'}, ch('sumire', 'smile', '右', false, 'ジャンプ'));
add(G10, '紙ふぶきで締め', 'ending', 'ビタミン/ずっしり/集中線/ドン/紙ふぶき', {message: '100回達成！', sub: 'ありがとうございました', button1: 'チャンネル登録', button2: '高評価', next: 'これからもよろしく'});

export const CATALOG = T;
export const toClip = (t) => ({template: t.id, scene: t.scene, style: {...t.style}, props: JSON.parse(JSON.stringify(t.props)), chara: t.chara ? {...t.chara} : null, transition: 'フェード', length: 1});
