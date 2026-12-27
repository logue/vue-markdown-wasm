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

`on-code-block` is called for each code block. The returned string is inserted into the HTML **without escaping**. Return `null` to use the default output:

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
