<script setup>
import { computed, ref } from 'vue';
import { useCartStore } from '@/stores/cart';
import { formatPrice, toPersianDigits } from '@/utils/common';

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
});

const cartStore = useCartStore();

const isUpdating = ref(false);
const errorMessage = ref('');

// قیمت با جداکننده‌ی هزارگان و رقم فارسی نمایش داده می‌شود.
const price = computed(() => formatPrice(props.product.price));

const inStock = computed(() => Number(props.product.stock) > 0);

// تعداد این محصول مستقیماً از استور خوانده می‌شود؛ پس با سبد خرید همگام است.
const quantity = computed(() => cartStore.getItemQuantity(props.product.id));

const canIncrement = computed(() => quantity.value < Number(props.product.stock));

const runAction = async (action) => {
  if (isUpdating.value) {
    return;
  }

  isUpdating.value = true;
  errorMessage.value = '';

  try {
    await action();
  } catch (error) {
    console.error(error.response?.data ?? error);
    errorMessage.value = 'به‌روزرسانی سبد خرید ناموفق بود.';
  } finally {
    isUpdating.value = false;
  }
};

const handleAdd = () => runAction(() => cartStore.addItem(props.product));

const handleIncrement = () => runAction(() => cartStore.incrementItem(props.product.id));

const handleDecrement = () => runAction(() => cartStore.decrementItem(props.product.id));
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

    <div>
      <!-- اگر محصول در سبد نیست، دکمه‌ی افزودن نمایش داده می‌شود -->
      <button
        v-if="quantity === 0"
        type="button"
        :disabled="!inStock || isUpdating"
        class="w-full rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white transition hover:bg-brand/90 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
        @click="handleAdd"
      >
        {{ isUpdating ? 'در حال افزودن...' : inStock ? 'افزودن به سبد خرید' : 'ناموجود' }}
      </button>

      <!-- بعد از افزودن، تعداد در همان لحظه از استور خوانده می‌شود -->
      <div
        v-else
        class="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 p-1"
      >
        <button
          type="button"
          :disabled="isUpdating"
          aria-label="کاهش تعداد در سبد خرید"
          class="flex size-8 items-center justify-center rounded-md bg-white text-lg font-bold text-slate-700 shadow-sm transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
          @click="handleDecrement"
        >
          −
        </button>

        <span class="min-w-8 text-center text-sm font-bold text-slate-900">
          {{ toPersianDigits(quantity) }}
        </span>

        <button
          type="button"
          :disabled="isUpdating || !canIncrement"
          aria-label="افزایش تعداد در سبد خرید"
          class="flex size-8 items-center justify-center rounded-md bg-white text-lg font-bold text-slate-700 shadow-sm transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
          @click="handleIncrement"
        >
          +
        </button>
      </div>

      <p
        v-if="errorMessage || cartStore.syncErrors[product.id]"
        class="mt-2 text-center text-xs font-medium text-red-600"
      >
        {{ errorMessage || cartStore.syncErrors[product.id] }}
      </p>
    </div>
  </article>
</template>
