---
description: vue-markdown-wasm 组件实例公开的方法。
---

# 实例 API

| 方法                      | 说明                                                                                                                                     |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `render(source, options)` | 使用给定的[解析器选项](https://github.com/logue/markdown-wasm)转换 Markdown 并返回结果。它也会触发 `render` 事件，但不会改变显示的内容。 |

```vue
<script lang="ts" setup>
  import { ref } from 'vue';
  import VueMarkdown from 'vue-markdown-wasm';

  const markdown = ref<InstanceType<typeof VueMarkdown>>();

  const convert = () => {
    console.log(markdown.value?.render('**Hello**', { xhtml: false }));
  };
</script>

<template>
  <vue-markdown ref="markdown" model-value="# Hello" />
  <button type="button" @click="convert">Convert</button>
</template>
```

:::info
请在首次 `render` 事件之后调用，此时 WebAssembly 已加载完成。在服务端会返回空字符串。
:::
