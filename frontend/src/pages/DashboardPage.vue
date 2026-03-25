<template>
  <section class="section-wrap py-12">
    <h1 class="text-3xl font-semibold">Client dashboard</h1>
    <p class="mt-3 text-muted">Прозрачный контроль прогресса, задач и KPI по вашему проекту.</p>

    <div class="mt-8">
      <LoadingSpinner v-if="loading" label="Syncing dashboard..." />
      <p v-else-if="error" class="rounded-xl border border-rose-400/40 bg-rose-900/20 p-4 text-rose-200">{{ error }}</p>
      <div v-else class="grid lg:grid-cols-3 gap-5">
        <article v-for="card in cards" :key="card.label" class="glass rounded-2xl p-5">
          <p class="text-muted text-sm">{{ card.label }}</p>
          <p class="mt-2 text-2xl font-semibold">{{ card.value }}</p>
          <p class="mt-1 text-xs text-accent">{{ card.delta }}</p>
        </article>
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
const cards = ref([]);

const fetchDashboard = async () => {
  loading.value = true;
  error.value = '';
  try {
    const { data } = await API.get('/dashboard');
    cards.value = data.data;
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
};

onMounted(fetchDashboard);
</script>
