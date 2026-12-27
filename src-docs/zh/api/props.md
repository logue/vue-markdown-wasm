---
description: vue-markdown-wasm 组件接受的所有 props，包括类型和默认值。
---

# Props

props 在模板中使用 kebab-case（`parse-flags`），在 JavaScript 中使用 camelCase（`parseFlags`）。任何 props 变化时都会重新渲染 Markdown。

| Prop                       | 类型                                                               | 默认值               | 说明                                                                  |
| -------------------------- | ------------------------------------------------------------------ | -------------------- | --------------------------------------------------------------------- |
| `model-value`              | `string \| Uint8Array`                                             | `''`                 | Markdown 源文本，与 `v-model` 一起使用。                              |
| `tag`                      | `string`                                                           | `'article'`          | 根元素的标签名                                                        |
| `parse-flags`              | `number`                                                           | `ParseFlags.DEFAULT` | [`ParseFlags`](./parse-flags) 的组合                                  |
| `format`                   | `'html' \| 'xhtml'`                                                | `'xhtml'`            | 输出格式                                                              |
| `bytes`                    | `boolean`                                                          | `false`              | 让解析器返回 `Uint8Array` 而不是字符串，`render` 事件也会原样收到它。 |
| `allow-js-uri`             | `boolean`                                                          | `false`              | 允许链接中的 `javascript:` URI。                                      |
| `verbatim-entities`        | `boolean`                                                          | `true`               | 将特殊字符输出为 HTML 实体引用。                                      |
| `disable-headline-anchors` | `boolean`                                                          | `false`              | 禁用标题中的锚点标签。                                                |
| `on-code-block`            | `(langname: string, body: string \| Uint8Array) => MarkdownOutput` | `undefined`          | 每个代码块都会调用，可替换其输出。请参阅[基本用法](../guide/usage)。  |
| `debug`                    | `boolean`                                                          | `false`              | 启用调试日志。                                                        |

:::warning
解析器会重复使用同一块内存，因此 `Uint8Array` 仅在下一次渲染之前有效。如需保留，请调用 `slice()` 复制。
:::
