<template>
  <header class="fixed top-0 z-50 w-full border-b border-white/10 bg-bg/70 backdrop-blur-xl">
    <div class="section-wrap flex h-16 items-center justify-between">
      <router-link to="/" class="text-lg font-semibold tracking-wide">Bulls Software</router-link>
      <nav class="hidden md:flex items-center gap-6 text-sm text-muted">
        <router-link to="/services" class="hover:text-white transition">Services</router-link>
        <router-link to="/pricing" class="hover:text-white transition">Pricing</router-link>
        <router-link to="/blog" class="hover:text-white transition">Blog</router-link>
        <router-link to="/about" class="hover:text-white transition">About</router-link>
        <router-link v-if="auth.isAdmin" to="/admin/blog" class="hover:text-white transition">Admin</router-link>
      </nav>
      <div class="flex items-center gap-3">
        <button v-if="auth.isAuthenticated" class="btn-secondary hidden sm:inline-flex" @click="onLogout">Logout</button>
        <router-link v-else to="/auth" class="btn-secondary hidden sm:inline-flex">Sign in</router-link>
        <router-link to="/dashboard" class="btn-primary">Dashboard</router-link>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth';

const router = useRouter();
const auth = useAuthStore();

const onLogout = async () => {
  await auth.logout();
  router.push('/');
};
</script>
