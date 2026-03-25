<template>
  <section class="section-wrap py-12">
    <div class="flex items-end justify-between gap-4">
      <div>
        <h1 class="text-3xl font-semibold">Insights & playbooks</h1>
        <p class="mt-3 text-muted">Практические статьи по росту бизнеса через IT-решения.</p>
      </div>
      <button class="btn-secondary" @click="loadPosts">Refresh</button>
    </div>

    <div class="mt-8">
      <LoadingSpinner v-if="loading" label="Loading articles..." />
      <p v-else-if="error" class="rounded-xl border border-rose-400/40 bg-rose-900/20 p-4 text-rose-200">{{ error }}</p>
      <div v-else-if="posts.length" class="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        <article v-for="post in posts" :key="post.id" class="glass rounded-2xl p-5">
          <p class="text-xs text-accent">{{ post.category }}</p>
          <h3 class="mt-2 text-lg font-semibold">{{ post.title }}</h3>
          <p class="mt-2 text-sm text-muted">{{ post.excerpt }}</p>
        </article>
      </div>
      <div v-else class="glass rounded-2xl p-8 text-center">
        <p class="text-lg">No posts yet</p>
        <p class="text-sm text-muted mt-2">Контент готовится. Скоро добавим свежие материалы.</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import API from '../api/client';
import LoadingSpinner from '../components/ui/LoadingSpinner.vue';

const loading = ref(false);
const error = ref('');
const posts = ref([]);

const loadPosts = async () => {
  loading.value = true;
  error.value = '';
  try {
    const { data } = await API.get('/blog');
    posts.value = data.data;
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
};

onMounted(loadPosts);
</script>
