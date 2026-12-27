---
description: Method exposed by the vue-markdown-wasm component instance.
---

# Instance API

| Method                    | Description                                                                                                                                                                          |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `render(source, options)` | Converts Markdown with the given [parser options](https://github.com/logue/markdown-wasm) and returns the output. It also emits `render`, but does not change the displayed content. |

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
Call it after the first `render` event, when WebAssembly has been loaded. On the server it returns an empty string.
:::
