import { describe, expect, it, rs } from 'rstack/test';

import { ready } from '@logue/markdown-wasm';
import { flushPromises, mount } from '@vue/test-utils';

import VueMarkdown from '@/index';

// Undo the mock of `setup.ts` to run the real parser.
rs.unmock('@logue/markdown-wasm');

describe('VueMarkdown with the real markdown-wasm', () => {
  it('converts markdown and replaces code blocks', async () => {
    await ready();
    const wrapper = mount(VueMarkdown, {
      props: {
        modelValue: '**bold**\n\n```js\n1 < 2\n```',
        onCodeBlock: (language: string, body: string | Uint8Array) =>
          `<i>${language}:${String(String(body).length)}</i>`
      }
    });
    await rs.waitFor(() => {
      expect(wrapper.emitted('render')).toHaveLength(1);
    });
    await flushPromises();
    expect(wrapper.html()).toContain('<strong>bold</strong>');
    expect(wrapper.html()).toContain('<i>js:6</i>');
    wrapper.unmount();
  });
});
