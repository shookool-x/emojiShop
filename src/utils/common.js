const persianDigits = '۰۱۲۳۴۵۶۷۸۹';

/**
 * تبدیل اعداد انگلیسی به فارسی.
 * مثال: toPersianDigits('صفحه 1') => 'صفحه ۱'
 */
export const toPersianDigits = (value = '') =>
  String(value).replace(/[0-9]/g, (digit) => persianDigits[Number(digit)]);

/**
 * نمایش قیمت با جداکننده‌ی هزارگان و ارقام فارسی.
 * مثال: formatPrice(125000) => '۱۲۵,۰۰۰'
 */
export const formatPrice = (value) => {
  const number = Number(value);

  return Number.isFinite(number)
    ? toPersianDigits(number.toLocaleString('en-US'))
    : toPersianDigits(value);
};
