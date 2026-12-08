<script setup>
import { onMounted, ref } from 'vue';
import ProductCard from '@/components/views/ProductCard.vue';
import { getEmojis } from '@/services/emojiService';

const products = ref([]);
const isLoading = ref(true);
const errorMessage = ref('');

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
  <section class="mx-auto min-h-screen w-full max-w-5xl p-6">
    <!-- حالت بارگذاری -->
    <div
      v-if="isLoading"
      class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
    >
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
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>
  </section>
</template>
