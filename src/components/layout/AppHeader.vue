<script setup>
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useAuthStore } from '@/stores/auth';
import { useCartStore } from '@/stores/cart';
import { toPersianDigits } from '@/utils/common';

const authStore = useAuthStore();
const cartStore = useCartStore();

// تعداد کل اقلام سبد مستقیماً از استور خوانده می‌شود تا لحظه‌ای به‌روز شود.
const { itemCount } = storeToRefs(cartStore);

const loadCart = async () => {
  if (!authStore.isAuthenticated) {
    return;
  }

  try {
    await cartStore.loadCart();
  } catch (error) {
    console.error(error.response?.data ?? error);
  }
};

onMounted(loadCart);
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
    <div class="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-6 py-3">
      <RouterLink
        :to="{ name: 'home' }"
        class="flex items-center gap-2 text-base font-extrabold text-slate-900"
      >
        <span class="flex size-9 items-center justify-center rounded-xl bg-brand/10 text-xl">😀</span>
        <span>فروشگاه ایموجی</span>
      </RouterLink>

      <RouterLink
        :to="{ name: 'cart' }"
        aria-label="رفتن به سبد خرید"
        class="relative inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-brand/90"
      >
        <span aria-hidden="true">🛒</span>
        <span>سبد خرید</span>

        <span
          v-if="itemCount > 0"
          class="absolute -top-2 -end-2 flex size-5 items-center justify-center rounded-full bg-secondary text-[11px] font-extrabold text-white ring-2 ring-white"
        >
          {{ toPersianDigits(itemCount) }}
        </span>
      </RouterLink>
    </div>
  </header>
</template>
