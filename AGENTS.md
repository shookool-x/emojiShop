# AGENTS.md

این فایل **مرجع اصلی دستورالعمل‌های عامل (AI)** در پروژه است. قبل از تغییر کد، این فایل و ساختار فعلی را در نظر بگیر.

## خلاصه پروژه

- Vue 3 + Vite
- Vue Router با named routes
- Pinia با Setup Store
- Tailwind CSS v4
- Axios + لایه‌ی `services`
- Vee Validate + Zod
- رابط کاربری فارسی و RTL

## دستورات

```bash
npm install
npm run dev
npm run build
```

- پس از هر تغییر کد، `npm run build` را اجرا کن و مطمئن شو بدون خطا پاس می‌شود.
- در حال حاضر test و lint جداگانه‌ای تنظیم نشده است.

## Codebase Memory MCP

این پروژه **باید** توسط `codebase-memory-mcp` ایندکس شود.

- نام پروژه در ایندکس: `D-My-Projects-practiceFinal-template`
- قبل از شروع کار یا بعد از clone/pull، با `list_projects` و `index_status` وضعیت ایندکس را بررسی کن.
- اگر پروژه ایندکس نشده بود، `index_repository` را با مسیر ریشه‌ی پروژه اجرا کن.
- بعد از `git pull`، watcher ایندکس را خودکار به‌روز می‌کند؛ در صورت نیاز با `index_status` و `check_index_coverage` صحت آن را بررسی کن.
- برای کشف ساختار کد ابتدا از `search_graph`، `trace_path`، `get_code_snippet` و `get_architecture` استفاده کن.
- `grep` و `glob` فقط برای متن‌های دقیق، فایل‌های غیرکدی یا زمانی که گراف پاسخ کافی نمی‌دهد استفاده شوند.
- اگر ایندکس قدیمی یا ناقص بود، دوباره `index_repository` را اجرا کن.

## ساختار پروژه

```text
src/
├── api/         # instance و اینترسپتورهای axios
├── services/    # توابع ارتباط با API
├── components/
│   ├── common/  # کامپوننت‌های عمومی و قابل استفاده در چند جا
│   ├── layout/  # اجزای داخل layout ها مثل هدر و سایدبار
│   └── views/   # کامپوننت‌های مخصوص یک صفحه
├── layouts/     # قالب‌های مشترک صفحات
├── mappers/     # تبدیل و نرمال‌سازی داده‌های API
├── router/      # مسیرها، beforeEach و afterEach
├── stores/      # فایل‌های استور Pinia؛ فقط خود استورها
├── utils/       # توابع کمکی مشترک
├── views/       # صفحات پروژه
└── assets/      # فونت، تصاویر و استایل اصلی
```

- نمونه‌ی Pinia در `src/main.js` ساخته و نصب می‌شود؛ فایل `stores/index.js` وجود ندارد.
- ترتیب نصب در `main.js` مهم است: اول Pinia، بعد Router.

## محیط و Alias

- alias `@` به `src` در `vite.config.js` و `jsconfig.json` تنظیم شده است.
- آدرس پایه API از `VITE_API_BASE_URL` در `.env` خوانده می‌شود؛ URLهای API را hardcode نکن.
- برای نصب و اجرا از `npm` و `package-lock.json` استفاده کن.

## قوانین اجباری

### ۱. `RouterLink` با object

همیشه از named route استفاده کن:

```vue
<RouterLink :to="{ name: 'page-1' }">صفحه ۱</RouterLink>
```

نه:

```vue
<RouterLink to="/page-1">صفحه ۱</RouterLink>
```

### ۲. همه‌ی توابع arrow باشند

در JS، سرویس‌ها، استورها و `<script setup>` از `const fn = () => {}` استفاده کن. عبارت `function` در پروژه استفاده نشود.

### ۳. استورها Setup Store باشند

```js
export const useAuthStore = defineStore('auth', () => {
  const token = ref('');

  const setToken = (value) => {
    token.value = value;
  };

  return { token, setToken };
});
```

از ساختار `state` / `actions` استفاده نکن.

### ۴. Layout اختیاری است

هر صفحه می‌تواند داخل `DefaultLayout` باشد یا نباشد. این تصمیم برای هر صفحه سر جلسه گرفته می‌شود. ساختار router باید هر دو حالت را پشتیبانی کند.

### ۵. نام‌گذاری فایل‌ها

- کامپوننت‌ها و صفحات: **PascalCase** → `UserCard.vue`، `LoginPage.vue`
- فایل‌های JavaScript: **camelCase** → `authService.js`، `formatPrice.js`
- فایل‌های تنظیمات مثل `vite.config.js` از نام‌گذاری استاندارد خود ابزار تبعیت می‌کنند.

### ۶. ساختار `components`

- `common/` → کامپوننت عمومی و قابل استفاده در چند جا
- `layout/` → فقط اجزای داخل layout ها (هدر، منو، سایدبار، فوتر)
- `views/` → کامپوننت مخصوص یک صفحه

خودِ layout در `src/layouts` قرار می‌گیرد، نه در `components/layout`.

### ۷. کامپوننت‌ها با Composition API

همه‌ی کامپوننت‌ها با `<script setup>` و Composition API نوشته می‌شوند. از Options API استفاده نکن.

## فلوی API و مدیریت خطا

- همه‌ی درخواست‌ها از `src/api/axios.js` عبور می‌کنند.
- اینترسپتور درخواست، توکن را از `useAuthStore()` می‌خواند و به هدر `Authorization` اضافه می‌کند.
- برای درخواست بدون توکن، `{ skipAuth: true }` بده.
- اینترسپتور پاسخ، **پاسخ کامل** را برمی‌گرداند.
- **در سرویس‌ها `response.data` را return کن:**

```js
export const getProfile = async () => {
  const { data } = await api.get('/auth/me');
  return data;
};
```

- کامپوننت‌ها نباید مستقیم از axios استفاده کنند؛ فقط سرویس‌ها را صدا بزنند.
- خطاها در اینترسپتور reject می‌شوند و به لایه‌ی UI می‌رسند؛ در UI با `try/catch` مدیریت شوند:

```js
try {
  const profile = await getProfile();
} catch (error) {
  console.error(error.response?.data);
}
```

- در خطای `401` توکن پاک می‌شود، ولی خطا همچنان throw می‌شود.
- هیچ خطایی را در سرویس بی‌صدا نکن (catch خالی ننویس).

## احراز هویت و مسیرها

- توکن در `src/stores/auth.js` ذخیره می‌شود.
- مسیرهای محافظت‌شده در `meta` مقدار `requiresAuth: true` می‌گیرند.
- اگر توکن نباشد، `beforeEach` کاربر را به صفحه‌ی `unauthorized` می‌فرستد.
- صفحه‌ی ۴۰۴ (`NotFound.vue`) و ۴۰۱ (`Unauthorized.vue`) خارج از layout هستند.
- عنوان تب در `afterEach` تنظیم می‌شود، نه `beforeEach`.

## UI و Tailwind

- فونت و رنگ‌ها در `src/assets/styles/style.css` با `@theme` تعریف شده‌اند.
- برای Tailwind v4 از `@import "tailwindcss";` استفاده شده است.
- کامنت‌ها کوتاه و فارسی باشند.

## تعریف انجام کار

یک تغییر زمانی کامل است که:

1. قوانین بالا رعایت شده باشد.
2. `npm run build` بدون خطا پاس شود.
3. در صورت تغییر ساختار یا قوانین، `AGENTS.md` به‌روزرسانی شده باشد.
4. پروژه در `codebase-memory-mcp` ایندکس شده و وضعیت آن `ready` باشد.
