import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const routes = [
  {
    // صفحه اصلی مستقیماً بدون layout نمایش داده می‌شود
    path: '/',
    name: 'home',
    component: () => import('@/views/emojis/EmojisView.vue'),
    meta: { title: 'صفحه اصلی' },
  },
  {
    path: '/cart',
    name: 'cart',
    component: () => import('@/views/cart/CartView.vue'),
    meta: { title: 'سبد خرید', requiresAuth: true },
  },
  {
    // صفحه 401 بدون layout
    path: '/unauthorized',
    name: 'unauthorized',
    component: () => import('@/views/Unauthorized.vue'),
    meta: { title: 'دسترسی مجاز نیست' },
  },
  {
    // صفحه 404 بدون layout
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFound.vue'),
    meta: { title: 'صفحه پیدا نشد' },
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
});

router.beforeEach((to) => {
  // چک کردن توکن فقط برای مسیرهایی که requiresAuth دارند
  const auth = useAuthStore();

  if (to.meta.requiresAuth && !auth.token) {
    return { name: 'unauthorized' };
  }

  return true;
});

// عنوان تب بعد از ناوبری موفق تنظیم می‌شود.
router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} | نمونه پروژه` : 'نمونه پروژه';
});

export default router;
