import { describe, expect, it } from 'rstack/test';

import { createApp } from 'vue';

import VueMarkdown from '@/index';
import nuxtPlugin from '@/nuxt';

describe('Nuxt plugin', () => {
  it('registers the component on the Vue app', () => {
    const vueApp = createApp({});
    nuxtPlugin({ vueApp });
    expect(vueApp.component('VueMarkdown')).toBe(VueMarkdown);
  });
});
