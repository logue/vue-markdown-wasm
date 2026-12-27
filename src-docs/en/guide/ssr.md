---
description: Using vue-markdown-wasm with server-side rendering frameworks such as Nuxt.
---

# Server-Side Rendering

The component is SSR compatible. WebAssembly is only loaded in the browser (in `onMounted`), so the server outputs an empty container element and the Markdown is rendered after hydration.

## Nuxt

Register the bundled plugin to make `<VueMarkdown>` available in every template:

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
Because the content is rendered in the browser, it is not included in the HTML sent by the server. Search engines that do not run JavaScript cannot read it.
:::
