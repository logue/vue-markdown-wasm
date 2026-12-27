// @rstest-environment node
import { describe, expect, it } from 'rstack/test';

import { parse, ready } from '@logue/markdown-wasm';
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';

import VueMarkdown from '@/index';

describe('VueMarkdown (SSR)', () => {
  it('renders an empty container without loading WebAssembly', async () => {
    const html = await renderToString(createSSRApp(VueMarkdown, { modelValue: '# Hello' }));

    expect(html).toBe('<article class="vue-markdown"></article>');
    expect(ready).not.toHaveBeenCalled();
    expect(parse).not.toHaveBeenCalled();
  });
});
