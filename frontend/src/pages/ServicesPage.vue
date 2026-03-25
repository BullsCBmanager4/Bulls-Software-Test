<template>
  <section class="section-wrap py-12">
    <h1 class="text-3xl font-semibold">What we build</h1>
    <p class="mt-3 text-muted max-w-2xl">Под ключ разрабатываем продукты от лендингов до enterprise-платформ с интеграциями, аналитикой и автоматизацией процессов.</p>

    <div class="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <ServiceCard v-for="item in services" :key="item.title" :title="item.title" :description="item.description" :short-offer="item.shortOffer" />
    </div>
  </section>
</template>

<script setup>
import ServiceCard from '../components/common/ServiceCard.vue';

const services = [
  { title: 'Premium Websites', description: 'High-converting corporate sites with strong UX, SEO and fast performance.', shortOffer: 'From strategy to launch in 2-4 weeks' },
  { title: 'Web Applications', description: 'Scalable SaaS and internal tools with role model, analytics and API integrations.', shortOffer: 'Built for growth and automation' },
  { title: 'Mobile Apps', description: 'iOS/Android apps with reliable backend and smooth product flows.', shortOffer: 'Native-like experience, business-first' },
  { title: 'Business Automation', description: 'CRM, ERP, chatbot and workflow integrations that reduce manual operations.', shortOffer: 'Less routine, more revenue' },
  { title: 'Landing Pages', description: 'Launch-ready pages for campaigns, lead generation and product validation.', shortOffer: 'Fast test-and-scale approach' },
  { title: 'Desktop Software', description: 'Cross-platform desktop apps for operations, analytics or sales teams.', shortOffer: 'Secure and stable for daily use' }
];
</script>
