# つくってためそ 動画テンプレ

100個のテンプレをならべて、ブラウザだけで動画（MP4）を作れる道具です。
企画・実装 Claude ／ YouTube「AIでつくってためそ」

使ってみる：https://ai-tsukuttetameso.github.io/tsukutte-tameso-remotion-templates/

## できること

- 10ジャンル×10個＝100個のテンプレ（オープニング・自己紹介・商品紹介・ランキング・やり方・お知らせ・くらべる・クイズ・セール・エンディング）
- 組み合わせセット10種（選ぶだけで1本の形になる）
- 画像と文字のはめこみ。色10・書体10・背景10・出てくる動き6・飾り4から選べる
- 切り絵風のキャラ（はなこ・すみれ）＋自分の絵、表情5種、場所、口パク、声に合わせて口が動く
- 効果音つき（場面ごとに消せる）。BGMを入れると、声の間だけ自動で小さくなる
- 場面のつなぎ方（フェード・スライド・ワイプ・ズーム）
- 書き出しはブラウザの中だけ。入れた文字・画像・音声は外に送りません（書体だけ Google Fonts から読みこみます）
- 設定はファイルに保存・読み込みできます

おすすめのブラウザは Chrome か Edge です。書き出しの間は、そのタブを前に出したままにしてください。

## 自分のパソコンで動かす

Node.js 20 以上が必要です。

```
npm install
npm start          # http://localhost:3123 で編集画面が開く（「Macで書き出す」も使える）
node build.mjs --pages   # docs/ に GitHub Pages 用のページを作る
```

- `http://localhost:3123/selftest#preview` と `#export` で、100個ぜんぶの再生と書き出しを自動で確かめられます。
- コマンドで書き出す：`npx remotion render src/root.jsx Project out.mp4 --props=設定.json`

## フォルダの中身

```
editor/            編集画面（editor.jsx）と自動テスト（selftest.jsx）
src/engine/        動画の中身：場面15種（scenes/）、色・書体（theme.js）、背景、キャラ、効果音の位置（sfx.js）
src/catalog/       100個のテンプレ（catalog.js）と組み合わせセット（sets.js）
public/charas/     キャラの絵（1人8枚）
public/se/         効果音（tools/make_se.py で作ったもの）
public/thumbs/     テンプレの見本画像（tools_thumbs.mjs で作る）
docs/              GitHub Pages で公開しているページ
```

## 素材とライセンス

- この道具のプログラムは MIT ライセンスです（LICENSE）。
- 動画を作る部分に [Remotion](https://www.remotion.dev/) を使っています。Remotion は、個人と3人以下の会社は無料で使えます。それより大きい会社は Remotion のライセンスが必要です。くわしくは https://www.remotion.dev/license を見てください。
- キャラクターの絵は AI（Codex の画像生成）で作ったものです。
- 効果音は、この道具のためにプログラムで作ったものです（tools/make_se.py）。自由に使えます。
- 書体は Google Fonts（SIL Open Font License）を読みこんでいます。
- 動画に入れる画像・音楽は、使ってよいものだけを入れてください。
