import { computed, ref } from 'vue';
import { defineStore } from 'pinia';

const TOKEN_KEY = 'auth_token';

export const useAuthStore = defineStore('auth', () => {
  // توکن از localStorage خوانده می‌شود تا بعد از رفرش هم باقی بماند.
  const token = ref(localStorage.getItem(TOKEN_KEY) ?? '');

  const AmirTestRef = ref(0);
  const AmirPlus = () => {
    rostamiTestRef.value++;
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

  return { token, isAuthenticated, setToken, clearToken, AmirTestRef, AmirPlus };
});
