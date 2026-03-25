<template>
  <footer class="border-t border-white/10">
    <div class="section-wrap py-10 flex flex-col md:flex-row gap-4 items-center justify-between text-sm text-muted">
      <p>© {{ new Date().getFullYear() }} Bulls Software. Built for growth.</p>
      <div class="flex gap-5">
        <router-link to="/pricing" class="hover:text-white">Pricing</router-link>
        <router-link to="/services" class="hover:text-white">Services</router-link>
        <router-link to="/blog" class="hover:text-white">Blog</router-link>
      </div>
    </div>
  </footer>
</template>
