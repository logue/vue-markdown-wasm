---
description: 在 Nuxt 等服务端渲染框架中使用 vue-markdown-wasm。
---

# 服务端渲染

本组件兼容 SSR。WebAssembly 只在浏览器中（`onMounted` 时）加载，因此服务端只会输出空的容器元素，Markdown 会在水合之后渲染。

## Nuxt

注册附带的插件后，即可在任意模板中使用 `<VueMarkdown>`：

```ts filename="plugins/vue-markdown-wasm.ts"
import VueMarkdownPlugin from 'vue-markdown-wasm/nuxt';

export default defineNuxtPlugin(nuxtApp => VueMarkdownPlugin(nuxtApp));
```

```vue
<script lang="ts" setup>
  const source = ref('# Hello World\n\nThis is **Markdown**.');
</script>

<template>
  <VueMarkdown :model-value="source" />
</template>
```

:::info
由于内容在浏览器中生成，因此不会包含在服务端返回的 HTML 中。不执行 JavaScript 的搜索引擎无法读取这些内容。
:::
