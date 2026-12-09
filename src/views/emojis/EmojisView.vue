<script setup>
import { onMounted, ref } from 'vue';
import AppHeader from '@/components/layout/AppHeader.vue';
import ProductCard from '@/components/views/ProductCard.vue';
import { getEmojis } from '@/services/emojiService';

const products = ref([]);
const isLoading = ref(true);
const errorMessage = ref('');

// وضعیت فیلترها؛ فعلاً فقط برای فرم جستجو نگه‌داری می‌شود.
const searchQuery = ref('');
const mood = ref('');
const minRating = ref('');
const minPrice = ref('');
const maxPrice = ref('');
const sort = ref('newest');

// گزینه‌های مود؛ مقادیر با داده‌ی API هم‌شکل هستند.
const moodOptions = ['شاد', 'غمگین', 'عصبانی', 'آرام', 'هیجان‌زده', 'عاشقانه'];

// دریافت محصولات از API و مدیریت سه حالت بارگذاری، خطا و خالی
const loadProducts = async () => {
  isLoading.value = true;
  errorMessage.value = '';

  try {
    const { items } = await getEmojis();

    products.value = items;
  } catch (error) {
    console.error(error.response?.data ?? error);
    errorMessage.value = 'دریافت محصولات ناموفق بود. لطفاً دوباره تلاش کنید.';
  } finally {
    isLoading.value = false;
  }
};

onMounted(loadProducts);
</script>

<template>
  <AppHeader />

  <section class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-accent-700 px-6 py-8 text-white shadow-soft sm:px-8">
      <div class="pointer-events-none absolute -top-20 -end-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
      <div class="pointer-events-none absolute -bottom-24 start-1/3 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
      <!-- <span class="pointer-events-none absolute -bottom-6 end-10 select-none text-8xl opacity-20">😀</span> -->

      <div class="relative flex flex-wrap items-end justify-between gap-4">
        <div>
          <span class="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur">
            <span>✨</span>
            مجموعه‌ی ایموجی‌های فروشگاه
          </span>
          <h1 class="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">همه ایموجی‌ها</h1>
          <p class="mt-2 max-w-lg text-sm leading-6 text-white/80">
            ایموجی مورد علاقه‌ات را پیدا کن، با فیلترهای هوشمند جستجو کن و به سبد خرید اضافه کن.
          </p>
        </div>

        <div class="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-center backdrop-blur">
          <p class="text-2xl font-extrabold">5</p>
          <p class="text-[11px] font-medium text-white/75">ایموجی در فروشگاه</p>
        </div>
      </div>
    </section>

  <!-- بخش جستجو و فیلترها -->
  <section class="mx-auto mt-6 w-full max-w-5xl px-6">
    <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <!-- جستجوی نام -->
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold text-slate-600">جستجوی نام</span>
          <div class="relative">
            <span class="pointer-events-none absolute inset-y-0 start-3 flex items-center text-slate-400">
              🔍
            </span>
            <input
              v-model="searchQuery"
              type="search"
              autocomplete="off"
              placeholder="مثلاً ربات"
              class="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 ps-9 pe-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
            />
          </div>
        </label>

        <!-- مود -->
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold text-slate-600">مود</span>
          <select
            v-model="mood"
            class="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
          >
            <option value="">همه مودها</option>
            <option v-for="item in moodOptions" :key="item" :value="item">{{ item }}</option>
          </select>
        </label>

        <!-- حداقل نمره -->
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold text-slate-600">حداقل نمره</span>
          <select
            v-model="minRating"
            class="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
          >
            <option value="">همه نمره‌ها</option>
            <option value="4">۴ و بالاتر</option>
            <option value="3">۳ و بالاتر</option>
            <option value="2">۲ و بالاتر</option>
            <option value="1">۱ و بالاتر</option>
          </select>
        </label>

        <!-- قیمت از -->
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold text-slate-600">قیمت از (تومان)</span>
          <input
            v-model="minPrice"
            type="number"
            min="0"
            inputmode="numeric"
            placeholder="حداقل"
            class="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
          />
        </label>

        <!-- قیمت تا -->
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold text-slate-600">تا (تومان)</span>
          <input
            v-model="maxPrice"
            type="number"
            min="0"
            inputmode="numeric"
            placeholder="حداکثر"
            class="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
          />
        </label>

        <!-- مرتب‌سازی -->
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold text-slate-600">مرتب‌سازی</span>
          <select
            v-model="sort"
            class="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
          >
            <option value="newest">جدیدترین</option>
            <option value="rating">بالاترین امتیاز</option>
            <option value="price-asc">ارزان‌ترین</option>
            <option value="price-desc">گران‌ترین</option>
            <option value="name">نام (الفبا)</option>
          </select>
        </label>
      </div>
    </div>
  </section>

  <section class="mx-auto min-h-screen w-full max-w-5xl p-6">
    <!-- حالت بارگذاری -->
    <div v-if="isLoading" class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="index in 6"
        :key="index"
        class="h-56 animate-pulse rounded-2xl border border-slate-200 bg-white"
      />
    </div>

    <!-- حالت خطا -->
    <div
      v-else-if="errorMessage"
      class="flex flex-col items-center gap-4 rounded-2xl border border-red-200 bg-red-50 p-8 text-center"
    >
      <p class="text-sm font-medium text-red-700">{{ errorMessage }}</p>

      <button
        type="button"
        class="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand/90"
        @click="loadProducts"
      >
        تلاش دوباره
      </button>
    </div>

    <!-- حالت خالی -->
    <div
      v-else-if="!products.length"
      class="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500"
    >
      محصولی برای نمایش وجود ندارد.
    </div>

    <!-- لیست محصولات -->
    <div v-else class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <ProductCard v-for="product in products" :key="product.id" :product="product" />
    </div>
  </section>
</template>
