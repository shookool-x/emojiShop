<script setup>
import { toPersianDigits } from '@/utils/common';
</script>

<template>
  <div
    class="flex h-48 w-full max-w-md items-center justify-center rounded-2xl border-2 border-accent bg-accent/10 text-2xl font-bold text-accent shadow-sm"
  >
    صفحه {{ toPersianDigits(3) }}
  </div>
</template>
