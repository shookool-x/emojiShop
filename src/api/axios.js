import axios from 'axios';
import { useAuthStore } from '@/stores/auth';

// نمونه‌ی سراسری axios؛ آدرس پایه از فایل .env خوانده می‌شود.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * اینترسپتور درخواست
 * - به صورت پیش‌فرض توکن را در هدر Authorization قرار می‌دهد.
 * - اگر در تنظیمات درخواست skipAuth: true باشد، توکن ارسال نمی‌شود.
 *
 * مثال درخواست بدون توکن:
 * api.post('/auth/login', data, { skipAuth: true })
 */
api.interceptors.request.use(
  (config) => {
    if (!config.skipAuth) {
      // pinia در main.js نصب شده است و به صورت فعال در دسترس است.
      const auth = useAuthStore();

      if (auth.token) {
        config.headers.Authorization = `Bearer ${auth.token}`;
      }
    }

    return config;
  },
  (error) => Promise.reject(error),
);

/**
 * اینترسپتور پاسخ
 * - پاسخ کامل (response) برگردانده می‌شود تا در سرویس‌ها خودمان response.data را جدا کنیم.
 * - خطاها دوباره reject می‌شوند تا در لایه‌ی UI قابل catch باشند.
 * - در صورت خطای 401 توکن پاک می‌شود.
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore().clearToken();
    }

    return Promise.reject(error);
  },
);

export default api;
