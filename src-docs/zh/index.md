---
description: vue-markdown-wasm 是使用 WebAssembly 渲染 Markdown 的 Vue 3 组件，并支持 Nuxt。
pageType: home

hero:
  name: vue-markdown-wasm
  text: 适用于 Vue 3 的 Markdown 组件
  tagline: 一个轻量的封装组件，让 markdown-wasm 可以在 Vue 3 中使用。
  actions:
    - theme: brand
      text: 快速开始
      link: /zh/guide/getting-started
    - theme: alt
      text: 演练场
      link: /zh/playground
    - theme: alt
      text: GitHub
      link: https://github.com/logue/vue-markdown-wasm
  image:
    src: /logo.png
    alt: vue-markdown-wasm 标志
features:
  - title: 基于 WebAssembly
    details: 由编译为 WebAssembly 的解析器 markdown-wasm 将 Markdown 转换为 HTML。
    icon: ⚡️
    link: /zh/guide/introduction
  - title: 响应式
    details: 通过 v-model 或 model-value 传入源文本，每次变更都会更新输出。
    icon: 🔁
    link: /zh/guide/usage
  - title: 可配置的语法
    details: 通过标志开启或关闭表格、任务列表、LaTeX 公式、Wiki 链接等语法。
    icon: 🎛️
    link: /zh/api/parse-flags
  - title: 支持 Nuxt
    details: 可以在服务端安全渲染，并附带 Nuxt 插件。
    icon: 🌐
    link: /zh/guide/ssr
---
