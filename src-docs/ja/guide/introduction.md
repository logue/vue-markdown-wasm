---
description: vue-markdown-wasm の概要、動作環境、提供する機能について説明します。
---

# はじめに

**vue-markdown-wasm** は、WebAssembly にコンパイルされた Markdown パーサー [markdown-wasm](https://github.com/logue/markdown-wasm) を使って、Markdown を HTML に変換する Vue 3 コンポーネントです。

## 機能

- Markdown ソースの **`v-model` バインディング**
- **パーサーのオプションを props で指定**:構文フラグ、HTML / XHTML 出力、見出しのアンカーなど
- 生成した HTML を受け取れる **`render` イベント**
- シンタックスハイライトなどのためにコードブロックの出力を差し替えられる **`on-code-block` コールバック**
- **SSR 対応**と Nuxt 用プラグイン

## 動作環境

| 環境               | バージョン                      |
| ------------------ | ------------------------------- |
| Vue                | `^3.5.0`                        |
| markdown-wasm      | `@logue/markdown-wasm` `^2.0.0` |
| Vite(使用する場合) | `>=8.0.0`                       |
| 出力形式           | ESM(デフォルト)と UMD ビルド    |

`vue` と `@logue/markdown-wasm` は peer dependencies です。

:::info
Vue 2 には対応していません。Vue 2 のプロジェクトではバージョン 1.0.1 を使ってください。
:::

## 次のステップ

- [はじめかた](./getting-started) — パッケージをインストールして Markdown を表示します。
- [Playground](../playground) — ブラウザで動作を試せます。
- [Props](../api/props) — 指定できるオプションの一覧です。
