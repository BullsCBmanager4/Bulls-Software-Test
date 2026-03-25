<template>
  <section class="section-wrap py-12">
    <h1 class="text-3xl font-semibold">Simple pricing for serious growth</h1>
    <p class="mt-3 text-muted">Выберите подходящий пакет или запросите индивидуальный расчет.</p>

    <div class="mt-8 grid lg:grid-cols-3 gap-5">
      <article v-for="plan in plans" :key="plan.name" class="glass rounded-2xl p-6">
        <p class="text-sm text-accent">{{ plan.tag }}</p>
        <h3 class="mt-2 text-xl font-semibold">{{ plan.name }}</h3>
        <p class="mt-2 text-muted text-sm">{{ plan.description }}</p>
        <p class="mt-6 text-3xl font-semibold">{{ plan.price }}</p>
        <ul class="mt-5 space-y-2 text-sm text-muted">
          <li v-for="feature in plan.features" :key="feature">• {{ feature }}</li>
        </ul>
        <button class="btn-primary mt-6 w-full">Start Project</button>\n        <p class="mt-3 text-xs text-muted">Cancel anytime. Transparent scope and milestones.</p>
      </article>
    </div>
  </section>
</template>

<script setup>
const plans = [
  { tag: 'Starter', name: 'Landing Sprint', description: 'For quick market validation and lead generation.', price: '$1,490', features: ['UX wireframe', 'Responsive design', 'Lead form integration', 'SEO basics'] },
  { tag: 'Popular', name: 'Growth Website', description: 'For companies that need premium brand + conversion.', price: '$3,900', features: ['Custom UI/UX', 'CMS setup', 'Analytics + events', 'Speed optimization'] },
  { tag: 'Scale', name: 'Product Engineering', description: 'For custom SaaS, web apps and automations.', price: 'Custom', features: ['Discovery workshops', 'Architecture + API', 'MVP to production', 'Dedicated team'] }
];
</script>
