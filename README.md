# vue-markdown-wasm

<p align="center">
  <img src="./src-docs/public/logo.png" alt="logo" width="300" height="300" />
</p>

[![jsdelivr CDN](https://data.jsdelivr.com/v1/package/npm/vue-markdown-wasm/badge)](https://www.jsdelivr.com/package/npm/vue-markdown-wasm)
[![NPM Downloads](https://img.shields.io/npm/dm/vue-markdown-wasm.svg?style=flat)](https://www.npmjs.com/package/vue-markdown-wasm)
[![Open in unpkg](https://img.shields.io/badge/Open%20in-unpkg-blue)](https://uiwjs.github.io/npm-unpkg/#/pkg/vue-markdown-wasm/file/README.md)
[![npm version](https://img.shields.io/npm/v/vue-markdown-wasm.svg)](https://www.npmjs.com/package/vue-markdown-wasm)
[![Open in Gitpod](https://shields.io/badge/Open%20in-Gitpod-green?logo=Gitpod)](https://gitpod.io/#https://github.com/logue/vue-markdown-wasm)
[![X Follow](https://img.shields.io/twitter/follow/logue256?style=plastic)](https://x.com/logue256)
[![GitHub Sponsors](https://img.shields.io/github/sponsors/logue?label=Sponsor&logo=github&color=ea4aaa)](https://github.com/sponsors/logue)

A component for rendering Markdown with [markdown-wasm](https://github.com/logue/markdown-wasm) in Vue. Requires Vue 3.5 or later.

**📖 Documentation: <https://logue.dev/vue-markdown-wasm/>**
([English](https://logue.dev/vue-markdown-wasm/) | [日本語](https://logue.dev/vue-markdown-wasm/ja/) | [简体中文](https://logue.dev/vue-markdown-wasm/zh/))

## Installation

```sh
pnpm add vue-markdown-wasm @logue/markdown-wasm
```

## Quick Start

```vue
<script lang="ts" setup>
  import { ref } from 'vue';
  import VueMarkdown from 'vue-markdown-wasm';

  const source = ref('# Hello\n\nThis is **Markdown**.');
</script>

<template>
  <vue-markdown v-model="source" />
</template>
```

Props, parser flags, events, Nuxt and more are covered in the [documentation](https://logue.dev/vue-markdown-wasm/).

> [!WARNING]
> The generated HTML is not sanitized. See [Untrusted input](https://logue.dev/vue-markdown-wasm/guide/usage#untrusted-input) before rendering text written by users.

## Using from a CDN (jsDelivr)

Load the ESM files through an [import map](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/script/type/importmap):

```html
<script type="importmap">
  {
    "imports": {
      "vue": "https://cdn.jsdelivr.net/npm/vue@3/dist/vue.esm-browser.prod.js",
      "@logue/markdown-wasm": "https://cdn.jsdelivr.net/npm/@logue/markdown-wasm@1/dist/markdown.es.js",
      "vue-markdown-wasm": "https://cdn.jsdelivr.net/npm/vue-markdown-wasm@1/dist/index.es.js"
    }
  }
</script>

<div id="app">
  <vue-markdown v-model="source"></vue-markdown>
</div>

<script type="module">
  import { createApp, ref } from 'vue';
  import VueMarkdown from 'vue-markdown-wasm';

  createApp({
    components: { VueMarkdown },
    setup: () => ({ source: ref('# Hello') })
  }).mount('#app');
</script>
```

The `*.umd.js` file is for CommonJS / AMD loaders and cannot be used from a plain `<script>` tag.

## Links

- [Documentation](https://logue.dev/vue-markdown-wasm/)
- [Demo](https://logue.dev/vue-markdown-wasm/demo/)
- [CHANGELOG](./CHANGELOG.md)

## License

©2022-2026 by Logue.
Licensed under the [MIT License](LICENSE).
