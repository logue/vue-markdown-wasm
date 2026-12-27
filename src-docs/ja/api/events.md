---
description: vue-markdown-wasm コンポーネントが発行するイベントとその引数です。
---

# イベント

| イベント | 引数                           | 発生するタイミング                                                                                                          |
| -------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| `render` | `string \| Uint8Array \| null` | Markdown が変換されたとき。DOM はその後に更新されるので、生成された要素には `nextTick()` を待ってからアクセスしてください。 |

```vue
<script lang="ts" setup>
  import { ref } from 'vue';
  import VueMarkdown, { type MarkdownOutput } from 'vue-markdown-wasm';

  const source = ref('# Hello');

  const onRender = (output: MarkdownOutput) => {
    console.log(output);
  };
</script>

<template>
  <vue-markdown v-model="source" @render="onRender" />
</template>
```
