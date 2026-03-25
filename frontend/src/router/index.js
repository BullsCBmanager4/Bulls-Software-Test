import { createRouter, createWebHistory } from 'vue-router';

import LandingPage from '../pages/LandingPage.vue';
import PricingPage from '../pages/PricingPage.vue';
import DashboardPage from '../pages/DashboardPage.vue';
import BlogPage from '../pages/BlogPage.vue';
import AboutPage from '../pages/AboutPage.vue';
import ServicesPage from '../pages/ServicesPage.vue';
import AuthPage from '../pages/AuthPage.vue';
import AdminBlogPage from '../pages/AdminBlogPage.vue';
import NotFoundPage from '../pages/NotFoundPage.vue';
import { useAuthStore } from '../stores/auth';

const routes = [
  { path: '/', name: 'home', component: LandingPage, meta: { title: 'Bulls Software | Premium IT Solutions' } },
  { path: '/pricing', name: 'pricing', component: PricingPage, meta: { title: 'Pricing | Bulls Software' } },
  { path: '/dashboard', name: 'dashboard', component: DashboardPage, meta: { title: 'Dashboard | Bulls Software' } },
  { path: '/blog', name: 'blog', component: BlogPage, meta: { title: 'Blog | Bulls Software' } },
  { path: '/about', name: 'about', component: AboutPage, meta: { title: 'About | Bulls Software' } },
  { path: '/services', name: 'services', component: ServicesPage, meta: { title: 'Services | Bulls Software' } },
  { path: '/auth', name: 'auth', component: AuthPage, meta: { title: 'Sign In | Bulls Software' } },
  { path: '/admin/blog', name: 'admin-blog', component: AdminBlogPage, meta: { title: 'Blog Admin | Bulls Software', requiresAdmin: true } },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundPage, meta: { title: 'Not Found | Bulls Software' } }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' };
  }
});

router.beforeEach((to) => {
  const auth = useAuthStore();
  if (to.meta.requiresAdmin && !auth.isAdmin) {
    return '/auth';
  }
});

router.afterEach((to) => {
  document.title = to.meta.title || 'Bulls Software';
});

export default router;
