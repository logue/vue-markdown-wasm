---
description: vue-markdown-wasm 组件触发的事件及其参数。
---

# 事件

| 事件     | 参数                           | 触发时机                                                                           |
| -------- | ------------------------------ | ---------------------------------------------------------------------------------- |
| `render` | `string \| Uint8Array \| null` | Markdown 转换完成时。DOM 会在之后更新，因此访问生成的元素之前请等待 `nextTick()`。 |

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
