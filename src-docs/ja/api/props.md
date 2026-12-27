---
description: vue-markdown-wasm コンポーネントが受け取る props の一覧です。型とデフォルト値を記載しています。
---

# Props

props はテンプレートではケバブケース(`parse-flags`)、JavaScript ではキャメルケース(`parseFlags`)で書きます。いずれかの props が変わると、Markdown は再レンダリングされます。

| Prop                       | 型                                                                 | デフォルト           | 説明                                                                                                         |
| -------------------------- | ------------------------------------------------------------------ | -------------------- | ------------------------------------------------------------------------------------------------------------ |
| `model-value`              | `string \| Uint8Array`                                             | `''`                 | Markdown ソース。`v-model` で使います。                                                                      |
| `tag`                      | `string`                                                           | `'article'`          | ルート要素のタグ名                                                                                           |
| `parse-flags`              | `number`                                                           | `ParseFlags.DEFAULT` | [`ParseFlags`](./parse-flags) の組み合わせ                                                                   |
| `format`                   | `'html' \| 'xhtml'`                                                | `'xhtml'`            | 出力形式                                                                                                     |
| `bytes`                    | `boolean`                                                          | `false`              | パーサーの戻り値を文字列ではなく `Uint8Array` にします。`render` イベントにもそのまま渡されます。            |
| `allow-js-uri`             | `boolean`                                                          | `false`              | リンクの `javascript:` URI を許可します。                                                                    |
| `verbatim-entities`        | `boolean`                                                          | `true`               | 特殊文字を HTML の実体参照で出力します。                                                                     |
| `disable-headline-anchors` | `boolean`                                                          | `false`              | 見出しのアンカータグを無効にします。                                                                         |
| `on-code-block`            | `(langname: string, body: string \| Uint8Array) => MarkdownOutput` | `undefined`          | コードブロックごとに呼び出され、出力を差し替えられます。[基本的な使い方](../guide/usage)を参照してください。 |
| `debug`                    | `boolean`                                                          | `false`              | デバッグログを有効にします。                                                                                 |

:::warning
パーサーは同じメモリを使い回すため、`Uint8Array` は次のレンダリングまでしか有効ではありません。保持する場合は `slice()` でコピーしてください。
:::
