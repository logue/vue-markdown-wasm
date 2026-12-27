<script lang="ts" setup vapor>
  import { markdown } from '@codemirror/lang-markdown';
  import { ParseFlags } from '@logue/markdown-wasm';
  import { computed, type Ref, ref } from 'vue';
  import CodeMirror from 'vue-codemirror6';
  import VueMarkdown from 'vue-markdown-wasm';

  import { isEmbedded } from '../composables/useEmbed';
  import { sampleText } from '../sampleText';

  defineProps<{
    dark: boolean;
  }>();

  /** Flags which can be toggled one by one. */
  const flags = [
    {
      name: 'COLLAPSE_WHITESPACE',
      help: "In TEXT, collapse non-trivial whitespace into single ' '"
    },
    { name: 'LATEX_MATH_SPANS', help: 'Enable $ and $$ containing LaTeX equations.' },
    { name: 'NO_HTML_BLOCKS', help: 'Disable raw HTML blocks.' },
    { name: 'NO_HTML_SPANS', help: 'Disable raw HTML (inline).' },
    {
      name: 'NO_INDENTED_CODE_BLOCKS',
      help: 'Disable indented code blocks. (Only fenced code works.)'
    },
    { name: 'PERMISSIVE_ATX_HEADERS', help: 'Do not require space in ATX headers ( ###header )' },
    { name: 'PERMISSIVE_EMAIL_AUTO_LINKS', help: 'Recognize e-mails as links even without <...>' },
    { name: 'PERMISSIVE_URL_AUTO_LINKS', help: 'Recognize URLs as links even without <...>' },
    { name: 'PERMISSIVE_WWW_AUTOLINKS', help: "Enable WWW autolinks (without proto; just 'www.')" },
    { name: 'STRIKETHROUGH', help: 'Enable strikethrough extension.' },
    { name: 'TABLES', help: 'Enable tables extension.' },
    { name: 'TASK_LISTS', help: 'Enable task list extension.' },
    { name: 'WIKI_LINKS', help: 'Enable wiki links extension.' },
    { name: 'UNDERLINE', help: "Enable underline extension (disables '_' for emphasis)" },
    { name: 'HARD_SOFT_BREAKS', help: 'Force all soft breaks to act as hard breaks.' }
  ] as const;

  /** Sets of flags. */
  const presets = [
    { label: 'DEFAULT', value: ParseFlags.DEFAULT },
    { label: 'NO_HTML', value: ParseFlags.NO_HTML },
    { label: 'COMMONMARK', value: ParseFlags.DIALECT_COMMONMARK },
    { label: 'GITHUB', value: ParseFlags.DIALECT_GITHUB }
  ];

  /** Markdown source */
  const input: Ref<string> = ref(sampleText);
  /** Bit field passed to the `parse-flags` prop */
  const parseFlags: Ref<number> = ref(ParseFlags.DEFAULT);
  /** Output format */
  const format: Ref<'html' | 'xhtml'> = ref('xhtml');
  const bytes: Ref<boolean> = ref(false);
  const allowJsUri: Ref<boolean> = ref(false);
  const verbatimEntities: Ref<boolean> = ref(true);
  const disableHeadlineAnchors: Ref<boolean> = ref(false);

  /** Boolean props of the component */
  const switches = [
    { label: 'bytes: result as a Uint8Array', model: bytes },
    { label: 'allow-js-uri: allow "javascript:" in links', model: allowJsUri },
    {
      label: 'verbatim-entities: output special characters as entity references',
      model: verbatimEntities
    },
    {
      label: 'disable-headline-anchors: disable anchor tags in headlines',
      model: disableHeadlineAnchors
    }
  ];

  const language = markdown();
  const enabledFlags = computed(() =>
    flags.filter(({ name }) => (parseFlags.value & ParseFlags[name]) !== 0).map(({ name }) => name)
  );

  const onFlagChanged = (flag: number, event: CustomEvent<{ checked: boolean }>): void => {
    parseFlags.value = event.detail.checked ? parseFlags.value | flag : parseFlags.value & ~flag;
  };

  const onFormatChanged = (event: CustomEvent<{ value: 'html' | 'xhtml' }>): void => {
    format.value = event.detail.value;
  };
</script>

<template>
  <section class="demo-panel">
    <cds-grid with-row-gap :full-width="isEmbedded">
      <cds-column sm="4" md="8" lg="16">
        <h2>Markdown Editor</h2>
        <p>
          The editor uses
          <cds-link href="https://github.com/logue/vue-codemirror6" target="_blank">
            vue-codemirror6 </cds-link
          >, and the preview is styled with
          <cds-link href="https://github.com/sindresorhus/github-markdown-css" target="_blank">
            github-markdown-css </cds-link
          >.
        </p>
      </cds-column>
      <cds-column sm="4" md="4" lg="8">
        <code-mirror v-model="input" basic wrap :dark="dark" :language="language" />
      </cds-column>
      <cds-column sm="4" md="4" lg="8">
        <vue-markdown
          v-model="input"
          class="markdown-body"
          :parse-flags="parseFlags"
          :format="format"
          :bytes="bytes"
          :allow-js-uri="allowJsUri"
          :verbatim-entities="verbatimEntities"
          :disable-headline-anchors="disableHeadlineAnchors"
        />
      </cds-column>
      <cds-column sm="4" md="8" lg="16">
        <h3>ParseFlags</h3>
        <div class="demo-buttons">
          <cds-button
            v-for="preset in presets"
            :key="preset.label"
            kind="tertiary"
            size="sm"
            @click="parseFlags = preset.value"
          >
            {{ preset.label }}
          </cds-button>
        </div>
        <div class="demo-flags">
          <cds-checkbox
            v-for="flag in flags"
            :key="flag.name"
            :checked="enabledFlags.includes(flag.name)"
            :helper-text="flag.help"
            @cds-checkbox-changed="onFlagChanged(ParseFlags[flag.name], $event)"
          >
            {{ flag.name }}
          </cds-checkbox>
        </div>
      </cds-column>
      <cds-column sm="4" md="4" lg="8">
        <h3>Output format</h3>
        <cds-radio-button-group
          name="format"
          :value="format"
          legend-text="format"
          @cds-radio-button-group-changed="onFormatChanged"
        >
          <cds-radio-button value="html" label-text="html" />
          <cds-radio-button value="xhtml" label-text="xhtml" />
        </cds-radio-button-group>
      </cds-column>
      <cds-column sm="4" md="4" lg="8">
        <h3>Other options</h3>
        <cds-stack gap="3">
          <cds-toggle
            v-for="{ label, model } in switches"
            :key="label"
            size="sm"
            label-a="On"
            label-b="Off"
            :label-text="label"
            :toggled="model.value"
            @cds-toggle-changed="model.value = $event.detail.checked"
          />
        </cds-stack>
      </cds-column>
    </cds-grid>
  </section>
</template>
