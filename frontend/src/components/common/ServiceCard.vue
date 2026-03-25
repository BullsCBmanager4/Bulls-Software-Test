<template>
  <article class="glass rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
    <h3 class="text-lg font-semibold">{{ title }}</h3>
    <p class="mt-2 text-sm text-muted leading-relaxed">{{ description }}</p>
    <p class="mt-4 text-accent text-sm">{{ shortOffer }}</p>
  </article>
</template>

<script setup>
defineProps({
  title: String,
  description: String,
  shortOffer: String
});
</script>
