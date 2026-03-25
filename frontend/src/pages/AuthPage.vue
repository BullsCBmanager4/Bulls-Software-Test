<template>
  <section class="section-wrap py-12">
    <div class="mx-auto max-w-md glass rounded-2xl p-6">
      <h1 class="text-2xl font-semibold">{{ mode === 'login' ? 'Sign in to Bulls' : 'Create account' }}</h1>
      <p class="mt-2 text-sm text-muted">Secure JWT authentication with refresh sessions.</p>

      <form class="mt-6 space-y-4" @submit.prevent="submit">
        <div v-if="mode === 'register'">
          <label class="text-sm text-muted">Name</label>
          <input v-model="form.name" class="mt-1 w-full rounded-xl border border-white/15 bg-white/5 p-3 outline-none focus:border-brand" placeholder="Your name" />
          <p v-if="errors.name" class="mt-1 text-xs text-rose-300">{{ errors.name }}</p>
        </div>
        <div>
          <label class="text-sm text-muted">Email</label>
          <input v-model="form.email" type="email" class="mt-1 w-full rounded-xl border border-white/15 bg-white/5 p-3 outline-none focus:border-brand" placeholder="you@company.com" />
          <p v-if="errors.email" class="mt-1 text-xs text-rose-300">{{ errors.email }}</p>
        </div>
        <div>
          <label class="text-sm text-muted">Password</label>
          <input v-model="form.password" type="password" class="mt-1 w-full rounded-xl border border-white/15 bg-white/5 p-3 outline-none focus:border-brand" placeholder="********" />
          <p v-if="errors.password" class="mt-1 text-xs text-rose-300">{{ errors.password }}</p>
        </div>

        <button class="btn-primary w-full" :disabled="loading">{{ loading ? 'Please wait...' : (mode === 'login' ? 'Sign in' : 'Register') }}</button>
      </form>

      <button class="mt-4 text-sm text-accent hover:underline" @click="toggleMode">
        {{ mode === 'login' ? 'Need an account? Register' : 'Already have an account? Sign in' }}
      </button>

      <p v-if="serverError" class="mt-4 rounded-lg bg-rose-900/20 p-3 text-sm text-rose-200">{{ serverError }}</p>
      <p v-if="success" class="mt-4 rounded-lg bg-emerald-900/20 p-3 text-sm text-emerald-200">{{ success }}</p>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import API from '../api/client';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const auth = useAuthStore();
const mode = ref('login');
const form = reactive({ name: '', email: '', password: '' });
const errors = reactive({ name: '', email: '', password: '' });
const loading = ref(false);
const serverError = ref('');
const success = ref('');

const validate = () => {
  errors.name = '';
  errors.email = '';
  errors.password = '';
  let ok = true;

  if (mode.value === 'register' && form.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
    ok = false;
  }
  if (!/^\S+@\S+\.\S+$/.test(form.email)) {
    errors.email = 'Enter a valid email';
    ok = false;
  }
  if (form.password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
    ok = false;
  }
  return ok;
};

const toggleMode = () => {
  mode.value = mode.value === 'login' ? 'register' : 'login';
  serverError.value = '';
  success.value = '';
};

const submit = async () => {
  serverError.value = '';
  success.value = '';
  if (!validate()) return;

  loading.value = true;
  try {
    const endpoint = mode.value === 'login' ? '/auth/login' : '/auth/register';
    const payload = mode.value === 'login'
      ? { email: form.email, password: form.password }
      : { name: form.name, email: form.email, password: form.password };

    const { data } = await API.post(endpoint, payload);
    auth.setAuth(data.data);
    success.value = `Welcome, ${data.data.user.name}`;
    router.push(data.data.user.role === 'admin' ? '/admin/blog' : '/dashboard');
  } catch (e) {
    serverError.value = e.message;
  } finally {
    loading.value = false;
  }
};
</script>
