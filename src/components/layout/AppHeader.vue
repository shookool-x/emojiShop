<script setup>
import { RouterLink } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { toPersianDigits } from '@/utils/common';

const auth = useAuthStore();

const links = [
  { name: 'page-1', label: `صفحه ${toPersianDigits(1)}` },
  { name: 'page-2', label: `صفحه ${toPersianDigits(2)}` },
  { name: 'page-3', label: `صفحه ${toPersianDigits(3)}` },
];
</script>

<template>
  <!-- نوبار ساده؛ وضعیت توکن نمایش داده می‌شود ولی دسترسی به هر سه صفحه آزاد است. -->
  <header class="bg-brand text-white shadow-sm">
    <div class="mx-auto flex w-full max-w-5xl flex-col items-center gap-3 px-4 py-4">
      <div class="flex items-center gap-3 text-xs">
        <span class="font-bold">نمونه پروژه</span>
        <span
          class="rounded-full px-3 py-1 font-medium"
          :class="auth.isAuthenticated ? 'bg-primary' : 'bg-secondary'"
        >
          {{ auth.isAuthenticated ? 'توکن ثبت شده' : 'توکن ثبت نشده' }}
        </span>
      </div>

      <nav class="flex flex-wrap items-center justify-center gap-2">
        <RouterLink
          v-for="link in links"
          :key="link.name"
          :to="{ name: link.name }"
          class="rounded-lg border border-white/25 px-4 py-2 text-sm font-medium transition hover:bg-white/10"
          active-class="border-accent bg-accent hover:bg-accent"
        >
          {{ link.label }}
        </RouterLink>
      </nav>
    </div>
  </header>
</template>
