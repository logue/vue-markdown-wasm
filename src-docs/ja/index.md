---
description: vue-markdown-wasm は WebAssembly で Markdown を表示する Vue 3 コンポーネントです。Nuxt にも対応しています。
pageType: home

hero:
  name: vue-markdown-wasm
  text: Vue 3 向け Markdown コンポーネント
  tagline: markdown-wasm を Vue 3 で使えるようにする軽量なラッパーコンポーネント
  actions:
    - theme: brand
      text: はじめる
      link: /ja/guide/getting-started
    - theme: alt
      text: Playground
      link: /ja/playground
    - theme: alt
      text: GitHub
      link: https://github.com/logue/vue-markdown-wasm
  image:
    src: /logo.png
    alt: vue-markdown-wasm のロゴ
features:
  - title: WebAssembly で変換
    details: WebAssembly にコンパイルされたパーサー markdown-wasm が Markdown を HTML に変換します。
    icon: ⚡️
    link: /ja/guide/introduction
  - title: リアクティブ
    details: v-model または model-value でソースを渡すと、変更のたびに出力が更新されます。
    icon: 🔁
    link: /ja/guide/usage
  - title: 構文を選べる
    details: 表、タスクリスト、LaTeX 数式、Wiki リンクなどの構文をフラグで切り替えられます。
    icon: 🎛️
    link: /ja/api/parse-flags
  - title: Nuxt 対応
    details: サーバー上でも安全にレンダリングでき、Nuxt 用のプラグインも付属しています。
    icon: 🌐
    link: /ja/guide/ssr
---
