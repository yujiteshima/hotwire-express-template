# Hotwire + Express template (Turbo/Stream + Stimulus + Modal)

Express + EJS で Hotwire (Turbo Drive/Frames/Streams) と Stimulus を使う最小テンプレです。
- コメントCRUD（Create / Update）
- Turbo Streamで複数DOM更新
- モーダル：`#modal` outlet を `replace` して表示、`turbo-frame` で中身をロード

## Requirements
- Node.js 18+ 推奨

## Setup
```bash
npm install
npm run build
npm start
```

開発（自動再起動）:
```bash
npm run dev
```

> 注意: `npm run dev` はサーバーだけ再起動します。クライアント変更時は `npm run build` を再実行してください。

## Hotwireの要点
- Streamレスポンスは `Content-Type: text/vnd.turbo-stream.html`
- `#modal` は常設。開くときは Streamで `replace target="modal"`。
- モーダルの中身は `<turbo-frame id="modal_content" src="...">` で遅延ロード。
- 更新成功時に「アイテム更新 + モーダル閉じる + フラッシュ」を同じStreamで返す。

## Structure
- `src/views/features/*` … feature単位の components / streams / pages
- `src/views/shared/*` … 共通コンポーネント
- `src/client/*` … Turbo + Stimulus（esbuildでbundle）
