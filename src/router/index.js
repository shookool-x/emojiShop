import { createRouter, createWebHistory } from 'vue-router';
import DefaultLayout from '@/layouts/DefaultLayout.vue';
import { useAuthStore } from '@/stores/auth';
import { toPersianDigits } from '@/utils/common';

const routes = [
  {
    // صفحاتی که از layout استفاده می‌کنند
    path: '/',
    component: DefaultLayout,
    redirect: { name: 'page-1' },
    children: [
      {
        path: 'page-1',
        name: 'page-1',
        component: () => import('@/views/Page1.vue'),
        meta: { title: `صفحه ${toPersianDigits(1)}` },
      },
      {
        path: 'page-2',
        name: 'page-2',
        component: () => import('@/views/Page2.vue'),
        meta: { title: `صفحه ${toPersianDigits(2)}` },
      },
      {
        path: 'page-3',
        name: 'page-3',
        component: () => import('@/views/Page3.vue'),
        meta: { title: `صفحه ${toPersianDigits(3)}` },
      },
    ],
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
