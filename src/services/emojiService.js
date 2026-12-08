import api from '@/api/axios';
import { mapEmoji } from '@/mappers/emoji';

// لیست ایموجی‌ها با فیلتر و صفحه‌بندی
// params: { search, mood, minPrice, maxPrice, minRating, maxRating, sort, page, limit }
export const getEmojis = async (params) => {
  const { data } = await api.get('/emojis', { params });
  return { ...data, items: data.items.map(mapEmoji) };
};