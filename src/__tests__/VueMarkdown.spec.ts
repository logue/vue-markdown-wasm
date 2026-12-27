import { describe, expect, it, rs } from 'rstack/test';

import { parse } from '@logue/markdown-wasm';
import { flushPromises, mount } from '@vue/test-utils';

import VueMarkdown from '@/index';

/** Root element of a mounted component, which Vue Test Utils types as `any`. */
const rootOf = (wrapper: { element: unknown }): HTMLElement => wrapper.element as HTMLElement;

describe('VueMarkdown', () => {
  it('renders the parsed markdown after mount', async () => {
    const wrapper = mount(VueMarkdown, { props: { modelValue: 'Hello' } });
    expect(rootOf(wrapper).innerHTML).toBe('');

    await flushPromises();
    expect(rootOf(wrapper).tagName).toBe('ARTICLE');
    expect(wrapper.classes()).toContain('vue-markdown');
    expect(rootOf(wrapper).innerHTML).toBe('<p>Hello</p>');
    wrapper.unmount();
  });

  it('uses the tag prop for the root element', () => {
    const wrapper = mount(VueMarkdown, { props: { tag: 'section' } });
    expect(rootOf(wrapper).tagName).toBe('SECTION');
    wrapper.unmount();
  });

  it('passes the default options to the parser', async () => {
    const wrapper = mount(VueMarkdown, { props: { modelValue: 'Hello' } });
    await flushPromises();
    expect(parse).toHaveBeenLastCalledWith('Hello', {
      parseFlags: 0,
      xhtml: true,
      bytes: false,
      allowJSURIs: false,
      onCodeBlock: undefined,
      debug: false,
      verbatimEntities: true,
      disableHeadlineAnchors: false
    });
    wrapper.unmount();
  });

  it('maps props to parser options', async () => {
    const onCodeBlock = rs.fn(() => '');
    const wrapper = mount(VueMarkdown, {
      props: {
        modelValue: 'Hello',
        parseFlags: 0x01_00,
        format: 'html',
        allowJsUri: true,
        verbatimEntities: false,
        disableHeadlineAnchors: true,
        onCodeBlock
      }
    });
    await flushPromises();
    expect(parse).toHaveBeenLastCalledWith('Hello', {
      parseFlags: 0x01_00,
      xhtml: false,
      bytes: false,
      allowJSURIs: true,
      onCodeBlock,
      debug: false,
      verbatimEntities: false,
      disableHeadlineAnchors: true
    });
    wrapper.unmount();
  });

  it('renders again and emits render when a prop changes', async () => {
    const wrapper = mount(VueMarkdown, { props: { modelValue: 'before' } });
    await flushPromises();
    await wrapper.setProps({ modelValue: 'after' });
    await flushPromises();
    expect(rootOf(wrapper).innerHTML).toBe('<p>after</p>');
    expect(wrapper.emitted('render')).toEqual([['<p>before</p>'], ['<p>after</p>']]);
    wrapper.unmount();
  });

  it('decodes Uint8Array output', async () => {
    rs.mocked(parse).mockReturnValueOnce(new TextEncoder().encode('<p>bytes</p>'));
    const wrapper = mount(VueMarkdown, { props: { modelValue: 'bytes', bytes: true } });
    await flushPromises();
    expect(rootOf(wrapper).innerHTML).toBe('<p>bytes</p>');
    wrapper.unmount();
  });
});
