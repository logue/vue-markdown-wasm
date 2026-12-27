---
description: 用于开启或关闭 Markdown 语法的 ParseFlags 及预定义组合的列表。
---

# ParseFlags

从 `@logue/markdown-wasm` 导入 `ParseFlags`，并将其组合传给 [`parse-flags`](./props)。

## 标志

| 标志                          | 说明                                          |
| ----------------------------- | --------------------------------------------- |
| `COLLAPSE_WHITESPACE`         | 将文本中的连续空白合并为一个空格。            |
| `PERMISSIVE_ATX_HEADERS`      | ATX 标题不要求空格（`###header`）。           |
| `PERMISSIVE_URL_AUTO_LINKS`   | 即使没有 `<...>` 也将 URL 识别为链接。        |
| `PERMISSIVE_EMAIL_AUTO_LINKS` | 即使没有 `<...>` 也将电子邮件地址识别为链接。 |
| `PERMISSIVE_WWW_AUTOLINKS`    | 将以 `www.` 开头的地址识别为链接。            |
| `NO_INDENTED_CODE_BLOCKS`     | 禁用缩进代码块，仅支持围栏代码块。            |
| `NO_HTML_BLOCKS`              | 禁用原始 HTML 块。                            |
| `NO_HTML_SPANS`               | 禁用行内原始 HTML。                           |
| `TABLES`                      | 启用表格。                                    |
| `STRIKETHROUGH`               | 启用删除线。                                  |
| `TASK_LISTS`                  | 启用任务列表。                                |
| `LATEX_MATH_SPANS`            | 启用 `$` 和 `$$` 包裹的 LaTeX 公式。          |
| `WIKI_LINKS`                  | 启用 Wiki 链接。                              |
| `UNDERLINE`                   | 启用下划线，`_` 不再表示强调。                |
| `HARD_SOFT_BREAKS`            | 将所有软换行视为硬换行。                      |

## 组合

| 名称                   | 标志                                                                                                                  |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `DEFAULT`              | `COLLAPSE_WHITESPACE \| PERMISSIVE_ATX_HEADERS \| PERMISSIVE_URL_AUTO_LINKS \| STRIKETHROUGH \| TABLES \| TASK_LISTS` |
| `NO_HTML`              | `NO_HTML_BLOCKS \| NO_HTML_SPANS`                                                                                     |
| `PERMISSIVE_AUTOLINKS` | `PERMISSIVE_EMAIL_AUTO_LINKS \| PERMISSIVE_URL_AUTO_LINKS \| PERMISSIVE_WWW_AUTOLINKS`                                |
| `DIALECT_COMMONMARK`   | `0`                                                                                                                   |
| `DIALECT_GITHUB`       | `PERMISSIVE_AUTOLINKS \| TABLES \| STRIKETHROUGH \| TASK_LISTS`                                                       |
