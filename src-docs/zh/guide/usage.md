---
description: 介绍如何选择 Markdown 语法、自定义代码块以及处理不可信的输入。
---

# 基本用法

## 选择语法

用 `|` 组合 [`ParseFlags`](../api/parse-flags)，并传给 `parse-flags`：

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

## 自定义代码块

每个代码块都会调用 `on-code-block`。返回的字符串会**不经转义**直接插入 HTML。返回 `null` 则使用默认输出：

````vue
<script lang="ts" setup>
  import { ref } from 'vue';
  import VueMarkdown from 'vue-markdown-wasm';

  const source = ref('```mermaid\ngraph TD; A-->B;\n```');

  const escapeHtml = (text: string): string =>
    text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

  const onCodeBlock = (language: string, body: string | Uint8Array): string | null => {
    if (language !== 'mermaid') {
      return null;
    }
    const text = typeof body === 'string' ? body : new TextDecoder().decode(body);
    return `<div class="mermaid">${escapeHtml(text)}</div>`;
  };
</script>

<template>
  <vue-markdown v-model="source" :on-code-block="onCodeBlock" />
</template>
````

:::info
该回调会为每个代码块在 WebAssembly 与 JavaScript 之间往返，因此会降低渲染速度。
:::

## 不可信的输入

生成的 HTML 通过 `innerHTML` 插入，**不会进行净化**。默认情况下，Markdown 中的原始 HTML 会原样输出。渲染用户编写的文本时，请将其禁用：

```vue
<template>
  <vue-markdown :model-value="source" :parse-flags="ParseFlags.DEFAULT | ParseFlags.NO_HTML" />
</template>
```

:::warning
`NO_HTML` 只会禁用原始 HTML。处理不可信的输入时，还应使用 Content Security Policy 保护页面，并且不要启用 `allow-js-uri`。
:::
