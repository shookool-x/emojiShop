import api from '@/api/axios';

/**
 * نمونه‌ی سرویس احراز هویت.
 * سرویس‌ها همیشه از instance آماده‌ی axios استفاده می‌کنند و
 * منطق درخواست به API را از کامپوننت‌ها جدا نگه می‌دارند.
 */

// ورود نیاز به توکن ندارد، پس skipAuth استفاده می‌شود.
export const login = async (payload) => {
  const { data } = await api.post('/auth/login', payload, { skipAuth: true });
  return data;
};

// گرفتن اطلاعات کاربر جاری؛ توکن به صورت خودکار ارسال می‌شود.
export const getProfile = async () => {
  const { data } = await api.get('/auth/me');
  return data;
};

// خروج؛ در صورت نیاز به توکن، به صورت پیش‌فرض ارسال می‌شود.
export const logout = async () => {
  const { data } = await api.post('/auth/logout');
  return data;
};
