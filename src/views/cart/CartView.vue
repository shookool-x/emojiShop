<script setup>
import { onMounted, ref } from 'vue';
import { storeToRefs } from 'pinia';
import CartItemCard from '@/components/views/CartItemCard.vue';
import { useCartStore } from '@/stores/cart';
import { formatPrice, toPersianDigits } from '@/utils/common';

const cartStore = useCartStore();

// داده‌ی سبد مستقیماً از استور خوانده می‌شود و در state محلی کپی نمی‌شود.
const { items, isLoading, itemCount, totalPrice, isEmpty } = storeToRefs(cartStore);

const errorMessage = ref('');
const pendingId = ref(null);
const pendingAction = ref('');

const loadCart = async () => {
  errorMessage.value = '';

  try {
    await cartStore.loadCart();
  } catch (error) {
    console.error(error.response?.data ?? error);
    errorMessage.value = 'دریافت سبد خرید ناموفق بود. لطفاً دوباره تلاش کنید.';
  }
};

// همه‌ی عملیات هر قلم از یک مسیر رد می‌شوند تا وضعیت دکمه‌ها هماهنگ بماند.
const runItemAction = async ({ emojiId, action, actionName, errorText }) => {
  if (pendingId.value !== null) {
    return;
  }

  errorMessage.value = '';
  pendingId.value = emojiId;
  pendingAction.value = actionName;

  try {
    await action();
  } catch (error) {
    console.error(error.response?.data ?? error);
    errorMessage.value = errorText;
  } finally {
    pendingId.value = null;
    pendingAction.value = '';
  }
};

const handleRemove = (emojiId) =>
  runItemAction({
    emojiId,
    action: () => cartStore.removeItem(emojiId),
    actionName: 'remove',
    errorText: 'حذف این قلم از سبد خرید ناموفق بود.',
  });

const handleIncrement = (emojiId) =>
  runItemAction({
    emojiId,
    action: () => cartStore.incrementItem(emojiId),
    actionName: 'quantity',
    errorText: 'تغییر تعداد این قلم ناموفق بود.',
  });

const handleDecrement = (emojiId) =>
  runItemAction({
    emojiId,
    action: () => cartStore.decrementItem(emojiId),
    actionName: 'quantity',
    errorText: 'تغییر تعداد این قلم ناموفق بود.',
  });

onMounted(loadCart);
</script>

<template>
  <main class="min-h-screen bg-slate-50 pb-12">
    <section
      class="relative overflow-hidden rounded-b-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-accent-700 px-6 pb-9 pt-6 text-white shadow-soft sm:px-8"
    >
      <div class="pointer-events-none absolute -top-20 -end-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
      <div class="pointer-events-none absolute -bottom-24 start-1/3 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

      <div class="relative mx-auto flex w-full max-w-5xl flex-wrap items-end justify-between gap-4">
        <div>
          <RouterLink
            :to="{ name: 'home' }"
            class="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur transition hover:bg-white/25"
          >
            <span aria-hidden="true">→</span>
            بازگشت به فروشگاه
          </RouterLink>

          <h1 class="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">سبد خرید</h1>
          <p class="mt-1.5 max-w-lg text-sm leading-6 text-white/80">
            اقلام انتخابی خود را بررسی کنید و در صورت نیاز هرکدام را از سبد حذف کنید.
          </p>
        </div>

        <div class="rounded-2xl border border-white/20 bg-white/10 px-3 py-2 text-center backdrop-blur">
          <p class="text-xl font-extrabold">{{ toPersianDigits(itemCount) }}</p>
          <p class="text-[11px] font-medium text-white/75">قلم در سبد</p>
        </div>
      </div>
    </section>

    <section class="mx-auto mt-10 w-full max-w-5xl px-6">
      <div class="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-start">
        <div class="space-y-4">
          <!-- خطا در دریافت یا حذف -->
          <div
            v-if="errorMessage"
            class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700"
          >
            <p>{{ errorMessage }}</p>

            <button
              v-if="isEmpty"
              type="button"
              class="rounded-lg bg-brand px-3 py-1.5 text-xs font-bold text-white transition hover:bg-brand/90"
              @click="loadCart"
            >
              تلاش دوباره
            </button>
          </div>

          <!-- حالت بارگذاری -->
          <div v-if="isLoading" class="space-y-4">
            <div
              v-for="index in 3"
              :key="index"
              class="h-32 animate-pulse rounded-2xl border border-slate-200 bg-white"
            />
          </div>

          <!-- حالت خالی -->
          <div
            v-else-if="isEmpty && !errorMessage"
            class="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center"
          >
            <span class="flex size-16 items-center justify-center rounded-2xl bg-brand/10 text-4xl">
              🛒
            </span>

            <div>
              <p class="text-base font-bold text-slate-800">سبد خرید شما خالی است</p>
              <p class="mt-1 text-sm text-slate-500">هنوز ایموجی‌ای به سبد اضافه نکرده‌اید.</p>
            </div>

            <RouterLink
              :to="{ name: 'home' }"
              class="rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white transition hover:bg-brand/90"
            >
              مشاهده‌ی ایموجی‌ها
            </RouterLink>
          </div>

          <!-- لیست اقلام سبد -->
          <div v-else-if="!isEmpty" class="space-y-4">
            <CartItemCard
              v-for="item in items"
              :key="item.emoji.id"
              :item="item"
              :is-updating="pendingId === item.emoji.id"
              :is-removing="pendingId === item.emoji.id && pendingAction === 'remove'"
              :error-message="cartStore.syncErrors[item.emoji.id]"
              @remove="handleRemove"
              @increment="handleIncrement"
              @decrement="handleDecrement"
            />
          </div>
        </div>

        <!-- خلاصه‌ی سفارش -->
        <aside class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 class="text-base font-bold text-slate-900">خلاصه‌ی سفارش</h2>

          <dl class="mt-4 space-y-3 text-sm">
            <div class="flex items-center justify-between">
              <dt class="text-slate-500">تعداد اقلام</dt>
              <dd class="font-bold text-slate-800">{{ toPersianDigits(itemCount) }}</dd>
            </div>

            <div class="flex items-center justify-between border-t border-slate-100 pt-3">
              <dt class="text-slate-500">جمع کل</dt>
              <dd class="text-base font-extrabold text-slate-900">
                {{ formatPrice(totalPrice) }}
                <span class="text-xs font-normal text-slate-500">تومان</span>
              </dd>
            </div>
          </dl>

          <RouterLink
            :to="{ name: 'home' }"
            class="mt-5 inline-flex w-full items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
          >
            ادامه‌ی خرید
          </RouterLink>
        </aside>
      </div>
    </section>
  </main>
</template>
