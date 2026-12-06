<script setup>
import { toPersianDigits } from '@/utils/common';
</script>

<template>
  <div
    class="flex h-48 w-full max-w-md items-center justify-center rounded-2xl border-2 border-primary bg-primary/10 text-2xl font-bold text-primary shadow-sm"
  >
    صفحه {{ toPersianDigits(1) }}
  </div>
</template>
