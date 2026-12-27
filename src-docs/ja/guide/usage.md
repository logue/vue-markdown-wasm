---
description: Markdown の構文の選び方、コードブロックのカスタマイズ、信頼できない入力の扱い方を説明します。
---

# 基本的な使い方

## 構文を選ぶ

[`ParseFlags`](../api/parse-flags) を `|` で組み合わせて `parse-flags` に渡します。

```vue
<script lang="ts" setup>
  import { ParseFlags } from '@logue/markdown-wasm';
  import { ref } from 'vue';
  import VueMarkdown from 'vue-markdown-wasm';

  const source = ref('Inline math: $E = mc^2$');
  const parseFlags = ParseFlags.DEFAULT | ParseFlags.LATEX_MATH_SPANS;
</script>

<template>
  <vue-markdown v-model="source" :parse-flags="parseFlags" />
</template>
```

## コードブロックをカスタマイズする

`on-code-block` は、コードブロックごとに言語とコードを受け取って呼び出されます。返した文字列は**エスケープされずに** `<pre><code>` の中身と置き換わるので、コードの一部をそのまま返す場合は自分でエスケープしてください。`null` を返すと標準の出力になります。次の例では [highlight.js](https://highlightjs.org/) を使っています。

````vue
<script lang="ts" setup>
  import hljs from 'highlight.js/lib/common';
  import { ref } from 'vue';
  import VueMarkdown from 'vue-markdown-wasm';

  const source = ref('```js\nconst answer = 42;\n```');

  const onCodeBlock = (language: string, body: string | Uint8Array): string | null =>
    hljs.getLanguage(language) ? hljs.highlight(String(body), { language }).value : null;
</script>

<template>
  <vue-markdown v-model="source" :on-code-block="onCodeBlock" />
</template>
````

:::info
このコールバックはコードブロックごとに WebAssembly と JavaScript の間を行き来するため、レンダリングが遅くなります。
:::

## 信頼できない入力

生成された HTML は `innerHTML` で挿入され、**サニタイズされません**。Markdown に含まれる生の HTML は、標準ではそのまま出力されます。ユーザーが書いたテキストを表示する場合は無効にしてください。

```vue
<template>
  <vue-markdown :model-value="source" :parse-flags="ParseFlags.DEFAULT | ParseFlags.NO_HTML" />
</template>
```

:::warning
`NO_HTML` が無効にするのは生の HTML だけです。信頼できない入力を扱う場合は、Content Security Policy でもページを保護し、`allow-js-uri` は有効にしないでください。
:::
