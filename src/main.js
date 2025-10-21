import { createApp } from 'vue';
import { createMetaManager, defaultConfig as metaConfig } from 'vue-meta';
import App from './App.vue';
import router from './router';

const app = createApp(App);

app.use(router);
app.use(createMetaManager(false, {
  ...metaConfig,
  meta: { tag: 'meta', nameless: true }
}));

app.mount('#app');
