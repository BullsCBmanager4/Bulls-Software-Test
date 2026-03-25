<template>
  <div class="flex items-center gap-3 text-muted">
    <span class="h-5 w-5 animate-spin rounded-full border-2 border-brand border-t-transparent" />
    <span>{{ label }}</span>
  </div>
</template>

<script setup>
defineProps({
  label: {
    type: String,
    default: 'Loading...'
  }
});
</script>
