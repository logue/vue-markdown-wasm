---
description: Event emitted by the vue-markdown-wasm component and its payload.
---

# Events

| Event    | Payload                        | Emitted when                                                                                                                  |
| -------- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| `render` | `string \| Uint8Array \| null` | The Markdown was converted. The DOM is updated afterwards, so wait for `nextTick()` before you access the generated elements. |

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
