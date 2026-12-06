import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from '@/router';

// استایل اصلی شامل Tailwind و تنظیمات فونت
import './assets/styles/style.css';

const app = createApp(App);
const pinia = createPinia();

// pinia قبل از router نصب می‌شود تا beforeEach به استورها دسترسی داشته باشد.
app.use(pinia);
app.use(router);
app.mount('#app');
