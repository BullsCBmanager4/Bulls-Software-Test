<template>
  <section class="section-wrap">
    <div class="grid lg:grid-cols-2 gap-10 items-center py-16">
      <div class="animate-fade-up">
        <p class="inline-flex rounded-full border border-white/15 px-3 py-1 text-xs text-accent">AI + Automation + Custom Product Team</p>
        <h1 class="mt-6 text-4xl sm:text-5xl font-semibold leading-tight">Build digital products that increase revenue, not complexity.</h1>
        <p class="mt-5 text-muted max-w-xl">Мы создаем сайты, автоматизации, веб и мобильные приложения для ФОП, предпринимателей и юридических лиц. Быстро, надежно, с фокусом на результат бизнеса.</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <router-link to="/pricing" class="btn-primary">See Pricing</router-link>
          <router-link to="/services" class="btn-secondary">Explore Services</router-link>
        </div>
      </div>
      <div class="glass rounded-3xl p-6 animate-float-soft">
        <div class="grid grid-cols-2 gap-4 text-sm">
          <div class="rounded-xl bg-white/5 p-4"><p class="text-muted">Average Launch</p><p class="mt-1 text-xl font-semibold">21 days</p></div>
          <div class="rounded-xl bg-white/5 p-4"><p class="text-muted">Client Retention</p><p class="mt-1 text-xl font-semibold">92%</p></div>
          <div class="rounded-xl bg-white/5 p-4"><p class="text-muted">Projects Delivered</p><p class="mt-1 text-xl font-semibold">180+</p></div>
          <div class="rounded-xl bg-white/5 p-4"><p class="text-muted">Business Uplift</p><p class="mt-1 text-xl font-semibold">2.7x</p></div>
        </div>
      </div>
    </div>

    <div class="pb-12">
      <div class="glass rounded-3xl p-6 md:p-8">
        <h2 class="text-2xl font-semibold">Get a free product consultation</h2>
        <p class="mt-2 text-sm text-muted">Расскажите о задачах бизнеса - мы предложим оптимальное IT-решение и roadmap запуска.</p>
        <form class="mt-6 grid md:grid-cols-2 gap-4" @submit.prevent="submitLead">
          <input v-model="lead.name" class="rounded-xl border border-white/15 bg-white/5 p-3 outline-none focus:border-brand" placeholder="Your name" />
          <input v-model="lead.email" type="email" class="rounded-xl border border-white/15 bg-white/5 p-3 outline-none focus:border-brand" placeholder="Email" />
          <input v-model="lead.company" class="rounded-xl border border-white/15 bg-white/5 p-3 outline-none focus:border-brand" placeholder="Company name" />
          <input v-model="lead.projectType" class="rounded-xl border border-white/15 bg-white/5 p-3 outline-none focus:border-brand" placeholder="Project type" />
          <input v-model="lead.budget" class="rounded-xl border border-white/15 bg-white/5 p-3 outline-none focus:border-brand md:col-span-2" placeholder="Budget range" />
          <textarea v-model="lead.details" class="rounded-xl border border-white/15 bg-white/5 p-3 outline-none focus:border-brand md:col-span-2 min-h-28" placeholder="Tell us about goals, deadlines and expected result" />
          <button class="btn-primary md:col-span-2" :disabled="submitting">{{ submitting ? "Submitting..." : "Send Request" }}</button>
        </form>
        <p v-if="error" class="mt-3 text-sm text-rose-300">{{ error }}</p>
        <p v-if="success" class="mt-3 text-sm text-emerald-300">{{ success }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from "vue";
import API from "../api/client";

const lead = reactive({
  name: "",
  email: "",
  company: "",
  projectType: "",
  budget: "",
  details: ""
});
const submitting = ref(false);
const error = ref("");
const success = ref("");

const submitLead = async () => {
  error.value = "";
  success.value = "";
  if (!lead.name || !/^\S+@\S+\.\S+$/.test(lead.email) || lead.details.length < 10) {
    error.value = "Please fill all required fields correctly.";
    return;
  }

  submitting.value = true;
  try {
    await API.post("/leads", lead);
    success.value = "Request sent. Our team will contact you shortly.";
    Object.keys(lead).forEach((key) => {
      lead[key] = "";
    });
  } catch (e) {
    error.value = e.message;
  } finally {
    submitting.value = false;
  }
};
</script>
