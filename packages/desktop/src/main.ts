/**
 * Vue 3 应用入口
 *
 * 依赖顺序（团队 Vue Skill 规范）：
 * 1. CSS reset / 全局样式
 * 2. Pinia (state)
 * 3. Router
 * 4. Naive UI provider
 * 5. App mount
 */

import { createApp } from 'vue';
import { createPinia } from 'pinia';

import App from './App.vue';
import router from './router';

import './assets/styles/global.css';

const app = createApp(App);

app.use(createPinia());
app.use(router);

app.mount('#app');
