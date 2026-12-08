<script setup>
import { computed } from 'vue';
import { toPersianDigits } from '@/utils/common';

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
});

// قیمت با جداکننده‌ی هزارگان و رقم فارسی نمایش داده می‌شود.
const price = computed(() => {
  const value = Number(props.product.price);

  return Number.isFinite(value)
    ? toPersianDigits(value.toLocaleString('en-US'))
    : toPersianDigits(props.product.price);
});

const inStock = computed(() => Number(props.product.stock) > 0);
</script>

<template>
  <article
    class="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
  >
    <div class="flex items-start justify-between gap-3">
      <span
        class="flex size-16 items-center justify-center rounded-xl bg-slate-100 text-4xl"
      >
        {{ product.character }}
      </span>

      <span
        v-if="product.mood"
        class="rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand"
      >
        {{ product.mood }}
      </span>
    </div>

    <h2 class="text-lg font-bold text-slate-900">{{ product.name }}</h2>

    <div class="mt-auto flex items-center justify-between gap-3 text-sm">
      <span class="flex items-center gap-1 text-secondary">
        <span aria-hidden="true">★</span>
        {{ toPersianDigits(product.rating) }}
      </span>

      <span :class="inStock ? 'text-primary' : 'text-slate-400'">
        {{ inStock ? 'موجود' : 'ناموجود' }}
      </span>
    </div>

    <div class="flex items-center justify-between border-t border-slate-100 pt-3">
      <span class="text-xs text-slate-500">قیمت</span>
      <span class="text-base font-bold text-slate-900">
        {{ price }}
        <span class="text-xs font-normal text-slate-500">تومان</span>
      </span>
    </div>

    <button
      type="button"
      class="w-full rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white transition hover:bg-brand/90 active:scale-[0.99]"
    >
      افزودن به سبد خرید
    </button>
  </article>
</template>
