<template>
  <section class="section-wrap py-12">
    <div class="flex items-end justify-between gap-4">
      <div>
        <h1 class="text-3xl font-semibold">Blog Admin</h1>
        <p class="mt-2 text-muted text-sm">Create, edit and publish content for the company blog.</p>
      </div>
      <button class="btn-secondary" @click="resetForm">New post</button>
    </div>

    <p v-if="error" class="mt-5 rounded-xl border border-rose-400/40 bg-rose-900/20 p-4 text-rose-200">{{ error }}</p>

    <div class="mt-8 grid lg:grid-cols-2 gap-6">
      <form class="glass rounded-2xl p-6 space-y-3" @submit.prevent="submitPost">
        <input v-model="form.title" class="w-full rounded-xl border border-white/15 bg-white/5 p-3" placeholder="Title" />
        <input v-model="form.slug" class="w-full rounded-xl border border-white/15 bg-white/5 p-3" placeholder="Slug" />
        <input v-model="form.category" class="w-full rounded-xl border border-white/15 bg-white/5 p-3" placeholder="Category" />
        <textarea v-model="form.excerpt" class="w-full rounded-xl border border-white/15 bg-white/5 p-3 min-h-20" placeholder="Short excerpt" />
        <textarea v-model="form.content" class="w-full rounded-xl border border-white/15 bg-white/5 p-3 min-h-32" placeholder="Post content" />

        <label class="inline-flex items-center gap-2 text-sm text-muted">
          <input v-model="form.published" type="checkbox" /> Published
        </label>

        <button class="btn-primary w-full" :disabled="loading">{{ loading ? 'Saving...' : (editingId ? 'Update post' : 'Create post') }}</button>
      </form>

      <div class="space-y-4">
        <article v-for="post in posts" :key="post.id" class="glass rounded-2xl p-5">
          <div class="flex items-start justify-between gap-3">
            <div>
              <p class="text-xs text-accent">{{ post.category }}</p>
              <h3 class="text-lg font-semibold mt-1">{{ post.title }}</h3>
              <p class="text-sm text-muted mt-2">{{ post.excerpt }}</p>
            </div>
            <span class="text-xs rounded-full px-2 py-1 border border-white/15">{{ post.published ? 'Published' : 'Draft' }}</span>
          </div>
          <div class="mt-4 flex gap-2">
            <button class="btn-secondary" @click="editPost(post)">Edit</button>
            <button class="btn-secondary" @click="deletePost(post.id)">Delete</button>
          </div>
        </article>

        <div v-if="!posts.length" class="glass rounded-2xl p-8 text-center text-muted">No posts yet.</div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue';
import API from '../api/client';

const posts = ref([]);
const loading = ref(false);
const error = ref('');
const editingId = ref(null);

const form = reactive({
  title: '',
  slug: '',
  category: '',
  excerpt: '',
  content: '',
  published: true
});

const resetForm = () => {
  editingId.value = null;
  form.title = '';
  form.slug = '';
  form.category = '';
  form.excerpt = '';
  form.content = '';
  form.published = true;
};

const fetchPosts = async () => {
  const { data } = await API.get('/blog');
  posts.value = data.data;
};

const submitPost = async () => {
  error.value = '';
  loading.value = true;
  try {
    if (editingId.value) {
      await API.put(`/blog/${editingId.value}`, form);
    } else {
      await API.post('/blog', form);
    }
    await fetchPosts();
    resetForm();
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
};

const editPost = (post) => {
  editingId.value = post.id;
  form.title = post.title;
  form.slug = post.slug;
  form.category = post.category;
  form.excerpt = post.excerpt;
  form.content = post.content || '';
  form.published = post.published;
};

const deletePost = async (id) => {
  error.value = '';
  try {
    await API.delete(`/blog/${id}`);
    await fetchPosts();
  } catch (e) {
    error.value = e.message;
  }
};

onMounted(fetchPosts);
</script>
