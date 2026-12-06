const persianDigits = '۰۱۲۳۴۵۶۷۸۹';

/**
 * تبدیل اعداد انگلیسی به فارسی.
 * مثال: toPersianDigits('صفحه 1') => 'صفحه ۱'
 */
export const toPersianDigits = (value = '') =>
  String(value).replace(/[0-9]/g, (digit) => persianDigits[Number(digit)]);
