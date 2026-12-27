---
description: Complete list of props accepted by the vue-markdown-wasm component, with types and defaults.
---

# Props

Props are written in kebab-case in templates (`parse-flags`) and camelCase in JavaScript (`parseFlags`). The Markdown is rendered again when any prop changes.

| Prop                       | Type                                                               | Default              | Description                                                                                       |
| -------------------------- | ------------------------------------------------------------------ | -------------------- | ------------------------------------------------------------------------------------------------- |
| `model-value`              | `string \| Uint8Array`                                             | `''`                 | The Markdown source. Use with `v-model`.                                                          |
| `tag`                      | `string`                                                           | `'article'`          | Tag name of the root element.                                                                     |
| `parse-flags`              | `number`                                                           | `ParseFlags.DEFAULT` | Combination of [`ParseFlags`](./parse-flags).                                                     |
| `format`                   | `'html' \| 'xhtml'`                                                | `'xhtml'`            | Output format.                                                                                    |
| `bytes`                    | `boolean`                                                          | `false`              | Makes the parser return a `Uint8Array` instead of a string. The `render` event receives it as is. |
| `allow-js-uri`             | `boolean`                                                          | `false`              | Allows `javascript:` URIs in links.                                                               |
| `verbatim-entities`        | `boolean`                                                          | `true`               | Outputs special characters as HTML entity references.                                             |
| `disable-headline-anchors` | `boolean`                                                          | `false`              | Disables anchor tags in headlines.                                                                |
| `on-code-block`            | `(langname: string, body: string \| Uint8Array) => MarkdownOutput` | `undefined`          | Called for each code block to replace its output. See [Usage](../guide/usage).                    |
| `debug`                    | `boolean`                                                          | `false`              | Enables debug logging.                                                                            |

:::warning
The `Uint8Array` is only valid until the next render, because the parser reuses the same memory. Call `slice()` to keep a copy.
:::
