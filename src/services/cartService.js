import api from '@/api/axios';
import { mapCart } from '@/mappers/emoji';

// دریافت سبد خرید؛ پاسخ API قبل از رسیدن به استور با مپر نرمال می‌شود.
export const getCart = async () => {
  const { data } = await api.get('/cart');
  return mapCart(data);
};

// افزودن یک قلم جدید به سبد.
export const addCartItem = async (payload) => {
  const { data } = await api.post('/cart/items', payload);
  return data;
};

// تغییر تعداد یک قلم از سبد.
export const updateCartItem = async (emojiId, payload) => {
  const { data } = await api.patch(`/cart/items/${emojiId}`, payload);
  return data;
};

// حذف یک قلم از سبد بر اساس شناسه‌ی ایموجی.
export const deleteCartItem = async (emojiId) => {
  const { data } = await api.delete(`/cart/items/${emojiId}`);
  return data;
};
