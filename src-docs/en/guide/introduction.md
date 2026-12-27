---
description: What vue-markdown-wasm is, which environments it supports, and what it provides.
---

# Introduction

**vue-markdown-wasm** is a Vue 3 component that converts Markdown to HTML with [markdown-wasm](https://github.com/logue/markdown-wasm), a Markdown parser compiled to WebAssembly.

## Features

- **`v-model` binding** for the Markdown source.
- **Parser options as props**: syntax flags, HTML or XHTML output, headline anchors, and more.
- **`render` event** with the generated HTML.
- **`on-code-block` callback** to replace the output of code blocks, for example with a syntax highlighter.
- **SSR compatibility** and a plugin for Nuxt.

## Supported environments

| Environment    | Version                         |
| -------------- | ------------------------------- |
| Vue            | `^3.5.0`                        |
| markdown-wasm  | `@logue/markdown-wasm` `^2.0.0` |
| Vite (if used) | `>=8.0.0`                       |
| Output         | ESM (default) and UMD build     |

`vue` and `@logue/markdown-wasm` are peer dependencies.

:::info
Vue 2 is not supported. Use version 1.0.1 for Vue 2 projects.
:::

## Next steps

- [Getting Started](./getting-started) — install the package and render Markdown.
- [Playground](../playground) — try the live demo.
- [Props](../api/props) — the full list of options.
