import { computed, ref } from 'vue';
import { defineStore } from 'pinia';

const TOKEN_KEY = 'auth_token';

export const useAuthStore = defineStore('auth', () => {
  // توکن از localStorage خوانده می‌شود تا بعد از رفرش هم باقی بماند.
  const token = ref(localStorage.getItem(TOKEN_KEY) ?? '');

  // شمارنده ساده
  const counter = ref(0);

  const incrementCounter = () => {
    counter.value++;
  };

  const isAuthenticated = computed(() => Boolean(token.value));

  const setToken = (value) => {
    token.value = value ?? '';

    if (token.value) {
      localStorage.setItem(TOKEN_KEY, token.value);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  };

  const clearToken = () => {
    setToken('');
  };

  return { token, counter, isAuthenticated, setToken, clearToken, incrementCounter };
});
