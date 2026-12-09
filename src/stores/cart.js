import { computed, reactive, ref } from 'vue';
import { defineStore } from 'pinia';
import { mapEmoji } from '@/mappers/emoji';
import { addCartItem, deleteCartItem, getCart, updateCartItem } from '@/services/cartService';

// فاصله‌ی انتظار بعد از آخرین کلیک قبل از ارسال تغییر تعداد به API.
const SYNC_DELAY = 500;

export const useCartStore = defineStore('cart', () => {
  // فقط اقلام نرمال‌شده‌ی مپر در state می‌مانند؛ پاسخ خام API ذخیره نمی‌شود.
  const items = ref([]);
  const isLoading = ref(false);
  const hasLoaded = ref(false);

  // خطای همگام‌سازی پس‌زمینه به تفکیک هر محصول.
  const syncErrors = reactive({});

  // آخرین تعداد تأییدشده توسط سرور؛ برای بازگردانی در صورت خطا.
  const confirmedQuantities = new Map();
  // آخرین تعدادی که هنوز به API ارسال نشده است.
  const pendingQuantities = new Map();
  const syncTimers = new Map();
  const inFlightIds = new Set();
  const creatingPromises = new Map();
  const isOpen = ref(false);
  const toggleOpen = () => {
    isOpen.value = !isOpen.value;
  };

  const amirTestRef = ref(0);
  const amirPlus = () => {
    amirTestRef.value++;
  };
  const hosseinDouzandeh = ref(0);
  const hosseinPlus = () => {
    hosseinTestRef.value++;
  };

  const itemCount = computed(() =>
    items.value.reduce((total, item) => total + Number(item.quantity), 0),
  );

  const totalPrice = computed(() =>
    items.value.reduce(
      (total, item) => total + Number(item.emoji.price) * Number(item.quantity),
      0,
    ),
  );

  const isEmpty = computed(() => items.value.length === 0);

  const findItem = (emojiId) => items.value.find((item) => item.emoji.id === emojiId);

  // تعداد یک محصول در سبد؛ برای همگام‌سازی لحظه‌ای صفحه اصلی استفاده می‌شود.
  const getItemQuantity = (emojiId) => findItem(emojiId)?.quantity ?? 0;

  const clearSyncError = (emojiId) => {
    delete syncErrors[emojiId];
  };

  const setConfirmed = (emojiId, quantity) => {
    if (Number(quantity) > 0) {
      confirmedQuantities.set(emojiId, Number(quantity));
    } else {
      confirmedQuantities.delete(emojiId);
    }
  };

  // اگر درخواست debounceشده خطا بدهد، تعداد به آخرین مقدار تأییدشده برمی‌گردد.
  const rollbackQuantity = (emojiId) => {
    const item = findItem(emojiId);

    if (!item) {
      return;
    }

    const confirmed = confirmedQuantities.get(emojiId) ?? 0;

    if (confirmed > 0) {
      item.quantity = confirmed;
    } else {
      items.value = items.value.filter((entry) => entry.emoji.id !== emojiId);
    }
  };

  const cancelPendingSync = (emojiId) => {
    const timer = syncTimers.get(emojiId);

    if (timer) {
      clearTimeout(timer);
    }

    syncTimers.delete(emojiId);
    pendingQuantities.delete(emojiId);
  };

  const scheduleSync = (emojiId) => {
    const timer = syncTimers.get(emojiId);

    if (timer) {
      clearTimeout(timer);
    }

    syncTimers.set(
      emojiId,
      setTimeout(() => {
        syncTimers.delete(emojiId);

        syncQuantity(emojiId).catch((error) => {
          console.error(error.response?.data ?? error);
        });
      }, SYNC_DELAY),
    );
  };

  // فقط مقدار نهایی هر محصول را یک‌بار به API می‌فرستد.
  const syncQuantity = async (emojiId) => {
    if (inFlightIds.has(emojiId) || creatingPromises.has(emojiId)) {
      return;
    }

    const quantity = pendingQuantities.get(emojiId);
    pendingQuantities.delete(emojiId);

    if (quantity === undefined) {
      return;
    }

    // اگر کاربر کم و زیاد کرده و به مقدار اولیه برگشته، درخواستی لازم نیست.
    if (confirmedQuantities.get(emojiId) === quantity) {
      clearSyncError(emojiId);
      return;
    }

    inFlightIds.add(emojiId);

    try {
      await updateCartItem(emojiId, { quantity });
      setConfirmed(emojiId, quantity);
      clearSyncError(emojiId);
    } catch (error) {
      syncErrors[emojiId] = 'به‌روزرسانی تعداد ناموفق بود.';
      rollbackQuantity(emojiId);
      throw error;
    } finally {
      inFlightIds.delete(emojiId);

      // اگر در حین درخواست، تغییر جدیدی ثبت شده باشد دوباره زمان‌بندی می‌شود.
      if (pendingQuantities.has(emojiId)) {
        scheduleSync(emojiId);
      }
    }
  };

  const loadCart = async () => {
    if (hasLoaded.value) {
      return;
    }

    isLoading.value = true;

    try {
      const cartItems = await getCart();
      items.value = cartItems;
      confirmedQuantities.clear();
      cartItems.forEach((item) => setConfirmed(item.emoji.id, item.quantity));
      hasLoaded.value = true;
    } finally {
      isLoading.value = false;
    }
  };

  // تغییر تعداد فوراً در UI اعمال می‌شود و ارسال به API با تأخیر انجام می‌شود.
  const changeQuantity = (emojiId, quantity) => {
    const item = findItem(emojiId);

    if (!item) {
      return;
    }

    clearSyncError(emojiId);
    item.quantity = quantity;
    pendingQuantities.set(emojiId, quantity);
    scheduleSync(emojiId);
  };

  const addItem = async (emoji) => {
    const existing = findItem(emoji.id);

    if (existing) {
      changeQuantity(emoji.id, Number(existing.quantity) + 1);
      return;
    }

    items.value = [...items.value, { quantity: 1, emoji: mapEmoji(emoji) }];

    const createPromise = addCartItem({ emojiId: emoji.id, quantity: 1 });
    
    creatingPromises.set(emoji.id, createPromise);

    try {
      await createPromise;
      setConfirmed(emoji.id, 1);
    } catch (error) {
      // اگر ساخت قلم ناموفق بود، تغییرات در انتظار هم کنار گذاشته می‌شوند.
      cancelPendingSync(emoji.id);
      clearSyncError(emoji.id);
      items.value = items.value.filter((item) => item.emoji.id !== emoji.id);
      throw error;
    } finally {
      creatingPromises.delete(emoji.id);

      if (pendingQuantities.has(emoji.id)) {
        scheduleSync(emoji.id);
      }
    }
  };

  const incrementItem = (emojiId) => {
    const item = findItem(emojiId);

    if (item) {
      changeQuantity(emojiId, Number(item.quantity) + 1);
    }
  };

  const decrementItem = async (emojiId) => {
    const item = findItem(emojiId);

    if (!item) {
      return;
    }

    if (Number(item.quantity) <= 1) {
      await removeItem(emojiId);
      return;
    }

    changeQuantity(emojiId, Number(item.quantity) - 1);
  };

  const removeItem = async (emojiId) => {
    const index = items.value.findIndex((item) => item.emoji.id === emojiId);

    if (index === -1) {
      return;
    }

    // حذف، جای هر تغییر تعداد در انتظار را می‌گیرد.
    cancelPendingSync(emojiId);
    clearSyncError(emojiId);

    const pendingCreate = creatingPromises.get(emojiId);
    const removedItem = items.value[index];
    items.value = items.value.filter((item) => item.emoji.id !== emojiId);

    // اگر درخواست ساخت اولیه هنوز تمام نشده، اول منتظر نتیجه‌اش می‌مانیم تا ترتیب API حفظ شود.
    if (pendingCreate) {
      try {
        await pendingCreate;
      } catch {
        return;
      }
    }

    try {
      await deleteCartItem(emojiId);
      confirmedQuantities.delete(emojiId);
    } catch (error) {
      items.value = [...items.value.slice(0, index), removedItem, ...items.value.slice(index)];
      throw error;
    }
  };

  return {
    items,
    isLoading,
    isOpen,
    itemCount,
    totalPrice,
    isEmpty,
    syncErrors,
    getItemQuantity,
    loadCart,
    addItem,
    incrementItem,
    decrementItem,
    removeItem,
    toggleOpen,
    amirTestRef,
    amirPlus,
    hosseinDouzandeh,
    hosseinPlus,
  };
});
