---
description: List of ParseFlags, which turn Markdown syntax on or off, and the predefined combinations.
---

# ParseFlags

Import `ParseFlags` from `@logue/markdown-wasm` and pass a combination to the [`parse-flags`](./props) prop.

## Flags

| Flag                          | Description                                                   |
| ----------------------------- | ------------------------------------------------------------- |
| `COLLAPSE_WHITESPACE`         | Collapses non-trivial whitespace in text into a single space. |
| `PERMISSIVE_ATX_HEADERS`      | Does not require a space in ATX headers (`###header`).        |
| `PERMISSIVE_URL_AUTO_LINKS`   | Recognizes URLs as links even without `<...>`.                |
| `PERMISSIVE_EMAIL_AUTO_LINKS` | Recognizes e-mail addresses as links even without `<...>`.    |
| `PERMISSIVE_WWW_AUTOLINKS`    | Recognizes addresses starting with `www.` as links.           |
| `NO_INDENTED_CODE_BLOCKS`     | Disables indented code blocks. Only fenced code works.        |
| `NO_HTML_BLOCKS`              | Disables raw HTML blocks.                                     |
| `NO_HTML_SPANS`               | Disables raw inline HTML.                                     |
| `TABLES`                      | Enables tables.                                               |
| `STRIKETHROUGH`               | Enables strikethrough.                                        |
| `TASK_LISTS`                  | Enables task lists.                                           |
| `LATEX_MATH_SPANS`            | Enables `$` and `$$` containing LaTeX equations.              |
| `WIKI_LINKS`                  | Enables wiki links.                                           |
| `UNDERLINE`                   | Enables underline. `_` no longer means emphasis.              |
| `HARD_SOFT_BREAKS`            | Treats all soft line breaks as hard breaks.                   |

## Combinations

| Name                   | Flags                                                                                                                 |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `DEFAULT`              | `COLLAPSE_WHITESPACE \| PERMISSIVE_ATX_HEADERS \| PERMISSIVE_URL_AUTO_LINKS \| STRIKETHROUGH \| TABLES \| TASK_LISTS` |
| `NO_HTML`              | `NO_HTML_BLOCKS \| NO_HTML_SPANS`                                                                                     |
| `PERMISSIVE_AUTOLINKS` | `PERMISSIVE_EMAIL_AUTO_LINKS \| PERMISSIVE_URL_AUTO_LINKS \| PERMISSIVE_WWW_AUTOLINKS`                                |
| `DIALECT_COMMONMARK`   | `0`                                                                                                                   |
| `DIALECT_GITHUB`       | `PERMISSIVE_AUTOLINKS \| TABLES \| STRIKETHROUGH \| TASK_LISTS`                                                       |
