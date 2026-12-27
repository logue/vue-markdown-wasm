---
description: vue-markdown-wasm コンポーネントのインスタンスが公開するメソッドです。
---

# インスタンス API

| メソッド                  | 説明                                                                                                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `render(source, options)` | 指定した[パーサーのオプション](https://github.com/logue/markdown-wasm)で Markdown を変換し、結果を返します。`render` イベントも発生しますが、表示中の内容は変わりません。 |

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
WebAssembly の読み込みが終わる、最初の `render` イベント以降に呼び出してください。サーバー上では空文字列を返します。
:::
