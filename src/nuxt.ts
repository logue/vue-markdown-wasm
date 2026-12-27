import type { App } from 'vue';

import { install } from '@/index';

/**
 * Nuxt plugin for vue-markdown-wasm.
 * Registers the VueMarkdown component globally.
 *
 * This is a plain function, because importing `#app` from a package in `node_modules`
 * fails on the Nuxt server unless the package is listed in `build.transpile`.
 *
 * @example
 * export default defineNuxtPlugin(nuxtApp => VueMarkdownPlugin(nuxtApp));
 *
 * @param nuxtApp - Nuxt application instance.
 */
export default function nuxtPlugin(nuxtApp: { vueApp: App }): void {
  install(nuxtApp.vueApp);
}
