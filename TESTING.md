# Testing Guide

このプロジェクトは [Rstest](https://rstest.rs/) を使用してテストを行っています。設定は `rstack.config.ts` の `define.test` にあります。

## テストの実行

```bash
# 全テストを 1 回実行
pnpm run test

# ウォッチモードでテストを実行(開発時に便利)
pnpm run test:watch
```

## テストの構成

テストは対象のソースと同じ階層の `__tests__/` に置きます。

- **`VueMarkdown.spec.ts`**: レンダリング、props とパーサーのオプションの対応、`render` イベント
- **`VueMarkdown.ssr.spec.ts`**: DOM のない Node 環境でのレンダリング
- **`install.spec.ts`**: グローバル登録と `Meta`
- **`nuxt.spec.ts`**: Nuxt プラグイン
- **`setup.ts`**: 全テスト共通の準備と後片付け

## モック

- **`@logue/markdown-wasm`**: `setup.ts` でモックしています。Node 上では WebAssembly を読み込めないため、実際の変換結果はデモ(`pnpm run dev`)で確認してください。

## テストの追加

新しい機能を追加する場合は、対応するテストも追加してください。

```typescript
import { flushPromises, mount } from '@vue/test-utils';
import { describe, expect, it } from 'rstack/test';

import VueMarkdown from '@/index';

describe('New Feature', () => {
  it('should work correctly', async () => {
    const wrapper = mount(VueMarkdown, { props: { modelValue: 'test' } });
    // WebAssembly の読み込みとレンダリングを待つ
    await flushPromises();

    expect(wrapper.html()).toContain('test');
    wrapper.unmount();
  });
});
```

## 参考リンク

- [Rstest Documentation](https://rstest.rs/)
- [Vue Test Utils](https://test-utils.vuejs.org/)
- [Happy DOM](https://github.com/capricorn86/happy-dom)
