<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary', // primary | ghost
  },
  type: {
    type: String,
    default: 'button',
  },
});
</script>

<template>
  <!-- دکمه‌ی مشترک با دو حالت ساده -->
  <button
    :type="type"
    class="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-brand/30 disabled:cursor-not-allowed disabled:opacity-50"
    :class="
      variant === 'ghost'
        ? 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
        : 'bg-brand text-white hover:bg-brand/90'
    "
  >
    <slot />
  </button>
</template>
