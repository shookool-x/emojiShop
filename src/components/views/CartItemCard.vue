<script setup>
import { computed } from 'vue';
import { formatPrice, toPersianDigits } from '@/utils/common';

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
  isUpdating: {
    type: Boolean,
    default: false,
  },
  isRemoving: {
    type: Boolean,
    default: false,
  },
  errorMessage: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['remove', 'increment', 'decrement']);

// قیمت واحد و جمع این قلم فقط از روی داده‌ی نرمال‌شده محاسبه می‌شود.
const unitPrice = computed(() => formatPrice(props.item.emoji.price));

const lineTotal = computed(() =>
  formatPrice(Number(props.item.emoji.price) * Number(props.item.quantity)),
);

// تا زمانی که موجودی محصول اجازه بدهد، افزایش تعداد فعال است.
const canIncrement = computed(() => {
  const stock = Number(props.item.emoji.stock);

  return !Number.isFinite(stock) || Number(props.item.quantity) < stock;
});

const handleRemove = () => {
  emit('remove', props.item.emoji.id);
};

const handleIncrement = () => {
  emit('increment', props.item.emoji.id);
};

const handleDecrement = () => {
  emit('decrement', props.item.emoji.id);
};
</script>

<template>
  <article
    class="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
  >
    <span class="flex size-16 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-4xl">
      {{ item.emoji.character }}
    </span>

    <div class="min-w-0 flex-1">
      <div class="flex flex-wrap items-center gap-2">
        <h2 class="text-base font-bold text-slate-900">{{ item.emoji.name }}</h2>
        <span
          v-if="item.emoji.mood"
          class="rounded-full bg-brand/10 px-2.5 py-0.5 text-[11px] font-medium text-brand"
        >
          {{ item.emoji.mood }}
        </span>
      </div>

      <p class="mt-1 text-xs text-slate-500">
        قیمت واحد:
        <span class="font-bold text-slate-700">{{ unitPrice }}</span>
        <span>تومان</span>
      </p>

      <div class="mt-3 flex flex-wrap items-center justify-between gap-3">
        <!-- کنترل تعداد داخل سبد خرید؛ تغییرات فوری در استور اعمال می‌شود -->
        <div
          class="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1"
        >
          <button
            type="button"
            :disabled="isUpdating"
            aria-label="کاهش تعداد"
            class="flex size-7 items-center justify-center rounded-md bg-white text-base font-bold text-slate-700 shadow-sm transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
            @click="handleDecrement"
          >
            −
          </button>

          <span class="min-w-7 text-center text-sm font-bold text-slate-900">
            {{ toPersianDigits(item.quantity) }}
          </span>

          <button
            type="button"
            :disabled="isUpdating || !canIncrement"
            aria-label="افزایش تعداد"
            class="flex size-7 items-center justify-center rounded-md bg-white text-base font-bold text-slate-700 shadow-sm transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
            @click="handleIncrement"
          >
            +
          </button>
        </div>

        <span class="text-sm font-bold text-slate-900">
          {{ lineTotal }}
          <span class="text-xs font-normal text-slate-500">تومان</span>
        </span>
      </div>

      <p v-if="errorMessage" class="mt-2 text-xs font-medium text-red-600">
        {{ errorMessage }}
      </p>
    </div>

    <button
      type="button"
      :disabled="isUpdating"
      :aria-label="`حذف ${item.emoji.name} از سبد خرید`"
      class="inline-flex shrink-0 items-center justify-center rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-300 disabled:cursor-not-allowed disabled:opacity-60"
      @click="handleRemove"
    >
      {{ isRemoving ? 'در حال حذف...' : 'حذف از سبد' }}
    </button>
  </article>
</template>
