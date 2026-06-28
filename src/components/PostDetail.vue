<template>
  <div class="post-detail-page" v-if="post">
    <div class="post-container">
      <router-link to="/blog" class="back-link">← Volver al Blog</router-link>
      
      <header class="post-header">
        <div class="post-meta">
          <span class="category-badge">{{ post.category }}</span>
          <span class="post-date">{{ post.date }}</span>
        </div>
        <h1 class="post-title">{{ post.title }}</h1>
      </header>

      <main class="post-body" v-html="post.content"></main>
    </div>
  </div>
  <div class="post-error" v-else>
    <h2>Artículo no encontrado</h2>
    <router-link to="/blog">Regresar al listado de artículos</router-link>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import { posts } from '@/data/postsData' // <-- Importación corregida con alias @

const route = useRoute()
const post = computed(() => {
  return posts.find(p => p.slug === route.params.slug)
})
</script>

<style scoped>
.post-detail-page {
  width: 100%;
  background-color: #ffffff;
  min-height: 100vh;
  padding: 8rem 2rem 5rem 2rem;
  color: #0f172a;
}
.post-container { max-width: 750px; margin: 0 auto; }
.back-link { color: #7c3aed; text-decoration: none; font-weight: 700; margin-bottom: 2rem; display: inline-block; }
.post-meta { display: flex; gap: 1rem; margin-bottom: 1rem; align-items: center; }
.category-badge { background: rgba(124, 58, 237, 0.08); color: #7c3aed; padding: 0.3rem 0.8rem; border-radius: 50px; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; }
.post-date { color: #94a3b8; font-size: 0.85rem; }
.post-title { font-size: 2.5rem; font-weight: 800; line-height: 1.2; margin-bottom: 3rem; }
.post-body :deep(p) { font-size: 1.1rem; line-height: 1.7; color: #334155; margin-bottom: 1.5rem; }
.post-body :deep(h3) { font-size: 1.5rem; font-weight: 700; margin: 2.5rem 0 1rem 0; }
.post-body :deep(ul) { margin-bottom: 1.5rem; padding-left: 1.5rem; }
.post-body :deep(li) { font-size: 1.1rem; margin-bottom: 0.5rem; color: #334155; }
.post-error { text-align: center; padding: 10rem 2rem; }
</style>