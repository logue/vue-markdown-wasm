---
description: How to choose the Markdown syntax, customize code blocks, and handle untrusted input.
---

# Usage

## Choosing the syntax

Combine [`ParseFlags`](../api/parse-flags) with `|` and pass them to `parse-flags`:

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

## Customizing code blocks

`on-code-block` is called for each code block with the language and the code. The returned string replaces the contents of `<pre><code>` **without escaping**, so escape any part of the code that you return yourself. Return `null` to use the default output. This example uses [highlight.js](https://highlightjs.org/):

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
The callback crosses the boundary between WebAssembly and JavaScript for every code block, so it makes rendering slower.
:::

## Untrusted input

The generated HTML is inserted with `innerHTML` and is **not sanitized**. Raw HTML in the Markdown source is output as is by default. Disable it when you render text written by users:

```vue
<template>
  <vue-markdown :model-value="source" :parse-flags="ParseFlags.DEFAULT | ParseFlags.NO_HTML" />
</template>
```

:::warning
`NO_HTML` only disables raw HTML. For untrusted input, also protect the page with a Content Security Policy, and do not enable `allow-js-uri`.
:::
