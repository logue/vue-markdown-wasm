---
description: Markdown の構文を切り替える ParseFlags と、定義済みの組み合わせの一覧です。
---

# ParseFlags

`@logue/markdown-wasm` から `ParseFlags` を import し、組み合わせを [`parse-flags`](./props) に渡します。

## フラグ

| フラグ                        | 説明                                                                       |
| ----------------------------- | -------------------------------------------------------------------------- |
| `COLLAPSE_WHITESPACE`         | テキスト中の連続する空白を 1 つにまとめます。                              |
| `PERMISSIVE_ATX_HEADERS`      | ATX 見出しのスペースを省略できるようにします(`###header`)。                |
| `PERMISSIVE_URL_AUTO_LINKS`   | `<...>` で囲まれていない URL もリンクにします。                            |
| `PERMISSIVE_EMAIL_AUTO_LINKS` | `<...>` で囲まれていないメールアドレスもリンクにします。                   |
| `PERMISSIVE_WWW_AUTOLINKS`    | `www.` で始まるアドレスをリンクにします。                                  |
| `NO_INDENTED_CODE_BLOCKS`     | インデントによるコードブロックを無効にします。フェンス形式だけが使えます。 |
| `NO_HTML_BLOCKS`              | 生の HTML ブロックを無効にします。                                         |
| `NO_HTML_SPANS`               | インラインの生の HTML を無効にします。                                     |
| `TABLES`                      | 表を有効にします。                                                         |
| `STRIKETHROUGH`               | 取り消し線を有効にします。                                                 |
| `TASK_LISTS`                  | タスクリストを有効にします。                                               |
| `LATEX_MATH_SPANS`            | `$` と `$$` で囲んだ LaTeX 数式を有効にします。                            |
| `WIKI_LINKS`                  | Wiki リンクを有効にします。                                                |
| `UNDERLINE`                   | 下線を有効にします。`_` は強調として扱われなくなります。                   |
| `HARD_SOFT_BREAKS`            | すべてのソフト改行をハード改行として扱います。                             |

## 組み合わせ

| 名前                   | フラグ                                                                                                                |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `DEFAULT`              | `COLLAPSE_WHITESPACE \| PERMISSIVE_ATX_HEADERS \| PERMISSIVE_URL_AUTO_LINKS \| STRIKETHROUGH \| TABLES \| TASK_LISTS` |
| `NO_HTML`              | `NO_HTML_BLOCKS \| NO_HTML_SPANS`                                                                                     |
| `PERMISSIVE_AUTOLINKS` | `PERMISSIVE_EMAIL_AUTO_LINKS \| PERMISSIVE_URL_AUTO_LINKS \| PERMISSIVE_WWW_AUTOLINKS`                                |
| `DIALECT_COMMONMARK`   | `0`                                                                                                                   |
| `DIALECT_GITHUB`       | `PERMISSIVE_AUTOLINKS \| TABLES \| STRIKETHROUGH \| TASK_LISTS`                                                       |
