---
description: Nuxt などのサーバーサイドレンダリング環境で vue-markdown-wasm を使う方法を説明します。
---

# サーバーサイドレンダリング

このコンポーネントは SSR に対応しています。WebAssembly はブラウザ上(`onMounted`)でのみ読み込まれるため、サーバーは空のコンテナ要素だけを出力し、Markdown はハイドレーションの後に表示されます。

## Nuxt

付属のプラグインを登録すると、どのテンプレートでも `<VueMarkdown>` を使えるようになります。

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
内容はブラウザで生成されるため、サーバーが返す HTML には含まれません。JavaScript を実行しない検索エンジンからは読み取れません。
:::
