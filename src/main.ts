import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import { loadConfig } from './core/services/config.service';

await loadConfig();
createApp(App).mount('#app');
