<!-- eslint-disable vue/multi-word-component-names -->
<template>
    <div class="blog-page">
        <!-- HERO DEL BLOG -->
        <section class="blog-hero">
            <div class="hero-content">
                <span class="badge-tech">// BLOG TECNOLÓGICO</span>
                <h1 class="blog-title">Conocimiento Colectivo</h1>
                <p class="blog-subtitle">
                    Tutoriales, guías de arquitectura cloud, optimización de sistemas y estrategias de monetización web.
                </p>

                <!-- BUSCADOR -->
                <div class="search-container">
                    <input type="text" v-model="searchQuery" placeholder="Buscar artículos (ej. GCP, OBS, AdSense...)"
                        class="search-input" />
                </div>
            </div>

            <!-- Fondo animado coherente -->
            <div class="animated-bg">
                <div class="blob blob-1"></div>
                <div class="blob blob-2"></div>
            </div>
        </section>

        <!-- FILTROS DE CATEGORÍAS -->
        <section class="filters-section">
            <div class="filters-container">
                <button v-for="category in categories" :key="category" @click="activeCategory = category"
                    :class="['filter-btn', { active: activeCategory === category }]">
                    {{ category }}
                </button>
            </div>
        </section>

        <!-- REJILLA DE ARTÍCULOS -->
        <section class="posts-section">
            <div class="posts-grid">
                <article v-for="post in filteredPosts" :key="post.id" class="post-card">
                    <div class="post-meta">
                        <span class="post-category">{{ post.category }}</span>
                        <span class="post-date">{{ post.date }}</span>
                    </div>
                    <h3 class="post-card-title">{{ post.title }}</h3>
                    <p class="post-description">{{ post.description }}</p>
                    <div class="post-footer">
                        <router-link :to="'/blog/' + post.slug" class="read-more">
                            Leer artículo
                            <svg xmlns="http://www.w3.org/2000/svg" class="arrow-icon" fill="none" viewBox="0 0 24 24"
                                stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </router-link>
                    </div>
                </article>
            </div>

            <!-- Estado vacío si no hay resultados -->
            <div v-if="filteredPosts.length === 0" class="no-results">
                <p>No se encontraron artículos que coincidan con tu búsqueda.</p>
            </div>
        </section>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { posts as templatePosts } from '@/data/postsData' // <-- Importación corregida con alias @

const searchQuery = ref('')
const activeCategory = ref('Todos')
const categories = ['Todos', 'Cloud Architecture', 'Soporte & PC', 'Monetización Web']

const posts = ref(templatePosts)

// LÓGICA DE FILTRADO COMBINADO (Buscador + Categorías)
const filteredPosts = computed(() => {
    return posts.value.filter(post => {
        const matchesSearch = post.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
            post.description.toLowerCase().includes(searchQuery.value.toLowerCase())

        const matchesCategory = activeCategory.value === 'Todos' || post.category === activeCategory.value

        return matchesSearch && matchesCategory
    })
})
</script>

<script>
export default {
    name: 'BlogView'
}
</script>

<style scoped>
.blog-page {
    width: 100%;
    background-color: #ffffff;
    min-height: 100vh;
}

/* HERO SECTION */
.blog-hero {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    overflow: hidden;
    padding: 6rem 2rem 2rem 2rem;
}

.hero-content {
    position: relative;
    z-index: 10;
    max-width: 800px;
    width: 100%;
}

.badge-tech {
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.15em;
    color: var(--accent);
    background: rgba(124, 58, 237, 0.08);
    padding: 0.5rem 1.2rem;
    border-radius: 50px;
    border: 1px solid rgba(124, 58, 237, 0.15);
    display: inline-block;
    margin-bottom: 1.5rem;
}

.blog-title {
    font-size: 3rem;
    font-weight: 800;
    color: var(--text-dark);
    margin-bottom: 1rem;
    letter-spacing: -0.02em;
}

.blog-subtitle {
    font-size: 1.15rem;
    color: var(--text-muted);
    line-height: 1.6;
    margin-bottom: 2.5rem;
}

/* BUSCADOR */
.search-container {
    max-width: 500px;
    margin: 0 auto;
}

.search-input {
    width: 100%;
    padding: 1rem 1.5rem;
    border: 1px solid rgba(51, 65, 85, 0.12);
    border-radius: 50px;
    font-size: 1rem;
    outline: none;
    background: #ffffff;
    color: var(--text-dark);
    box-shadow: 0 4px 20px rgba(124, 58, 237, 0.02);
    transition: all 0.3s ease;
}

.search-input:focus {
    border-color: var(--accent);
    box-shadow: 0 4px 25px rgba(124, 58, 237, 0.08);
}

/* FILTROS */
.filters-section {
    max-width: 1200px;
    margin: 0 auto 3rem auto;
    padding: 0 2rem;
    position: relative;
    z-index: 10;
}

.filters-container {
    display: flex;
    justify-content: center;
    gap: 1rem;
    flex-wrap: wrap;
}

.filter-btn {
    padding: 0.6rem 1.5rem;
    border-radius: 50px;
    background: transparent;
    border: 1px solid rgba(51, 65, 85, 0.12);
    color: var(--text-muted);
    font-weight: 600;
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.25s ease;
}

.filter-btn:hover {
    border-color: var(--accent);
    color: var(--accent);
}

.filter-btn.active {
    background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
    color: #0f172a;
    /* Contraste oscuro corregido para el estado activo */
    border-color: transparent;
    font-weight: 700;
    box-shadow: 0 8px 20px rgba(124, 58, 237, 0.15);
}

/* GRID DE POSTS */
.posts-section {
    max-width: 1200px;
    margin: 0 auto 6rem auto;
    padding: 0 2rem;
    position: relative;
    z-index: 10;
}

.posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 2rem;
}

.post-card {
    background: var(--card-bg);
    border: 1px solid var(--border-light);
    padding: 2.5rem 2rem;
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    transition: all 0.3s ease;
}

.post-card:hover {
    transform: translateY(-5px);
    border-color: rgba(124, 58, 237, 0.15);
    box-shadow: 0 10px 30px rgba(124, 58, 237, 0.02);
}

.post-meta {
    display: flex;
    justify-content: space-between;
    font-size: 0.8rem;
    font-weight: 700;
    margin-bottom: 1rem;
    letter-spacing: 0.03em;
}

.post-category {
    color: var(--accent);
    text-transform: uppercase;
}

.post-date {
    color: var(--text-muted);
}

.post-card-title {
    font-size: 1.35rem;
    font-weight: 800;
    color: var(--text-dark);
    line-height: 1.3;
    margin-bottom: 1rem;
}

.post-description {
    font-size: 0.95rem;
    color: var(--text-muted);
    line-height: 1.6;
    margin-bottom: 1.5rem;
    flex: 1;
    /* Empuja el footer hacia abajo */
}

.post-footer {
    display: flex;
    align-items: center;
}

.read-more {
    color: var(--text-dark);
    font-weight: 700;
    font-size: 0.9rem;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
    transition: color 0.25s ease;
}

.arrow-icon {
    width: 1rem;
    height: 1rem;
    transition: transform 0.25s ease;
}

.post-card:hover .read-more {
    color: var(--accent);
}

.post-card:hover .arrow-icon {
    transform: translateX(4px);
}

.no-results {
    text-align: center;
    color: var(--text-muted);
    padding: 3rem 0;
    font-size: 1.1rem;
}

/* BACKGROUND BLOBS */
.animated-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1;
    overflow: hidden;
    pointer-events: none;
}

.blob {
    position: absolute;
    border-radius: 50%;
    opacity: 0.05;
    filter: blur(60px);
}

.blob-1 {
    width: 400px;
    height: 400px;
    background: var(--primary);
    top: -80px;
    left: -80px;
}

.blob-2 {
    width: 350px;
    height: 350px;
    background: var(--accent);
    bottom: -50px;
    right: -50px;
}

/* RESPONSIVE */
@media (max-width: 768px) {
    .blog-title {
        font-size: 2.2rem;
    }

    .posts-grid {
        grid-template-columns: 1fr;
    }
}
</style>