---
description: 介绍 vue-markdown-wasm 是什么、支持哪些环境以及提供哪些功能。
---

# 简介

**vue-markdown-wasm** 是一个 Vue 3 组件，使用编译为 WebAssembly 的 Markdown 解析器 [markdown-wasm](https://github.com/logue/markdown-wasm) 将 Markdown 转换为 HTML。

## 功能

- Markdown 源文本的 **`v-model` 绑定**
- **解析器选项即 props**：语法标志、HTML / XHTML 输出、标题锚点等
- 可获取生成的 HTML 的 **`render` 事件**
- 可替换代码块输出（例如用于语法高亮）的 **`on-code-block` 回调**
- **SSR 兼容**以及 Nuxt 插件

## 运行环境

| 环境           | 版本                            |
| -------------- | ------------------------------- |
| Vue            | `^3.5.0`                        |
| markdown-wasm  | `@logue/markdown-wasm` `^2.0.0` |
| Vite（如使用） | `>=8.0.0`                       |
| 输出格式       | ESM（默认）和 UMD 构建          |

`vue` 和 `@logue/markdown-wasm` 是 peer dependencies。

:::info
不支持 Vue 2。Vue 2 项目请使用 1.0.1 版本。
:::

## 下一步

- [快速开始](./getting-started) — 安装并渲染 Markdown。
- [演练场](../playground) — 在线体验演示。
- [Props](../api/props) — 所有选项的列表。
