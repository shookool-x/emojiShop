<script setup>
import { RouterView } from 'vue-router';
import AppHeader from '@/components/layout/AppHeader.vue';
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <AppHeader />

    <!-- صفحات داخل layout به صورت افقی و عمودی وسط‌چین هستند. -->
    <main class="flex flex-1 items-center justify-center p-6">
      <RouterView />
    </main>
  </div>
</template>
