import { describe, expect, it } from 'rstack/test';

import { createApp } from 'vue';

import VueMarkdown, { install, Meta } from '@/index';

describe('install', () => {
  it('registers the component globally', () => {
    const app = createApp({});
    app.use(install);
    expect(app.component('VueMarkdown')).toBe(VueMarkdown);
  });
});

describe('Meta', () => {
  it('has the version and build date', () => {
    expect(Meta).toHaveProperty('version');
    expect(Meta).toHaveProperty('date');
  });
});
