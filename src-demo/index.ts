/** Demo Code */
// Carbon Web Components used by the demo.
// They must be registered before Vue mounts so that props are set as DOM properties.
import '@carbon/web-components/es/components/ui-shell/index.js';
import '@carbon/web-components/es/components/button/index.js';
import '@carbon/web-components/es/components/checkbox/index.js';
import '@carbon/web-components/es/components/link/index.js';
import '@carbon/web-components/es/components/radio-button/index.js';
import '@carbon/web-components/es/components/toggle/index.js';
import '@carbon/web-components/es/components/grid/index.js';
import '@carbon/web-components/es/components/stack/index.js';
import '@carbon/web-components/es/components/icon/index.js';
// Vue
import { createApp } from 'vue';

import App from './App.vue';
import './styles.scss';

createApp(App).mount('#app');
