import { afterEach, rs } from 'rstack/test';

// Mock the WebAssembly module, so that specs do not depend on its output.
rs.mock('@logue/markdown-wasm', () => ({
  parse: rs.fn((source: string) => `<p>${source}</p>`),
  ready: rs.fn(() => Promise.resolve()),
  ParseFlags: { DEFAULT: 0 }
}));

/**
 * Shared test setup, registered through `setupFiles` in `rstack.config.ts`.
 *
 * Clears the DOM after every test so specs do not leak elements into each other.
 */
afterEach(() => {
  // The SSR spec runs without a DOM.
  if (typeof document !== 'undefined') {
    document.body.innerHTML = '';
  }
});
