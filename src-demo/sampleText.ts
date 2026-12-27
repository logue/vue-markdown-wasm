// rslint-disable-next-line import/no-relative-parent-imports -- shared with the documentation site.
import logo from '../src-docs/public/logo.png';

/** Initial Markdown shown in the editor. */
export const sampleText = `# Markdown syntax guide

## Headers

# This is a Heading h1
## This is a Heading h2
###### This is a Heading h6

## Emphasis

*This text will be italic*
_This will also be italic_

**This text will be bold**
__This will also be bold__

_You **can** combine them_

## Lists

### Unordered

* Item 1
* Item 2
  * Item 2a
  * Item 2b

### Ordered

1. Item 1
1. Item 2
1. Item 3

### Task list

- [ ] Task Item 1
- [x] Task Item 2
- [ ] Task Item 3

## Images

![This is a alt text.](${logo} "This is a sample image.")

## Links

You may be using [Vue Markdown Wasm Live Preview](https://logue.dev/vue-markdown-wasm/).

## Blockquotes

> Markdown is a lightweight markup language with plain-text-formatting syntax, created in 2004 by John Gruber with Aaron Swartz.
>
>> Markdown is often used to format readme files, for writing messages in online discussion forums, and to create rich text using a plain text editor.

## Tables

| Left columns  | Center columns | Right columns |
|:------------- |:--------------:| -------------:|
| left foo      | center foo     | right foo     |
| left bar      | center bar     | right bar     |
| left baz      | center baz     | right baz     |

## Inline code

This web site is using \`markdown-wasm\`.

## Blocks of code

\`\`\`js
let message = 'Hello world';
alert(message);
\`\`\`
`;
