<template>
    <div class="portfolio-page">
        <section class="portfolio-hero">
            <div class="hero-content">
                <span class="badge-tech">// CASOS DE ESTUDIO</span>
                <h1 class="portfolio-title">Infraestructura en Acción</h1>
                <p class="portfolio-subtitle">
                    Explora cómo impulsamos la escalabilidad, resiliencia y automatización de startups utilizando
                    tecnología cloud de vanguardia.
                </p>
            </div>

            <div class="animated-bg">
                <div class="blob blob-1"></div>
                <div class="blob blob-2"></div>
            </div>
        </section>

        <section class="filters-container">
            <div class="filters-grid">
                <button v-for="tech in filterOptions" :key="tech" @click="activeFilter = tech"
                    :class="['filter-btn', { 'active': activeFilter === tech }]">
                    {{ tech }}
                </button>
            </div>
        </section>

        <section class="projects-section">
            <transition-group name="project-grid" tag="div" class="projects-grid">
                <div v-for="project in filteredProjects" :key="project.id" class="project-card">
                    <div class="card-header">
                        <span class="project-category">// {{ project.category }}</span>
                        <span :class="['partner-badge', getPartnerClass(project.partner)]">
                            {{ project.partner }}
                        </span>
                    </div>

                    <div class="card-body">
                        <h3>{{ project.title }}</h3>
                        <p>{{ project.description }}</p>
                    </div>

                    <div class="card-footer">
                        <div class="tags-container">
                            <span v-for="tech in project.tags" :key="tech" class="tech-tag">
                                {{ tech }}
                            </span>
                        </div>

                        <a href="#" class="case-link">
                            Ver Caso de Estudio
                            <svg xmlns="http://www.w3.org/2000/svg" class="arrow-icon" fill="none" viewBox="0 0 24 24"
                                stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M9 5l7 7-7 7" />
                            </svg>
                        </a>
                    </div>
                </div>
            </transition-group>
        </section>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// Estado del filtro activo
const activeFilter = ref('TODOS')
const filterOptions = ['TODOS', 'GOOGLE CLOUD', 'AWS', 'VEEAM', 'REDHAT']

const projects = ref([
    {
        id: 1,
        title: 'Migración Zero-Downtime para FinTech',
        description: 'Migración completa de una plataforma core transaccional desde entornos locales hacia Google Cloud, implementando arquitecturas de alta disponibilidad y clusters elásticos.',
        category: 'Cloud Migration',
        partner: 'GOOGLE CLOUD',
        tags: ['GKE', 'AlloyDB', 'Cloud SQL', 'CI/CD']
    },
    {
        id: 2,
        title: 'Modernización de Microservicios Escala E-commerce',
        description: 'Rearquitectura de infraestructura monolítica a contenedores escalables en AWS para soportar picos de tráfico masivos durante temporadas altas de ventas.',
        category: 'DevOps & Infra',
        partner: 'AWS',
        tags: ['EKS', 'RDS', 'Terraform', 'CloudFront']
    },
    {
        id: 3,
        title: 'Estrategia de Resiliencia y Backup Enterprise',
        description: 'Diseño e implementación de un esquema de protección de datos inmutables y recuperación ante desastres automatizada para asegurar la continuidad de negocio.',
        category: 'Cyber-Resilience',
        partner: 'VEEAM',
        tags: ['Veeam BR', 'Object Storage', 'Immutable Backups']
    },
    {
        id: 4,
        title: 'Orquestación de Contenedores con OpenShift',
        description: 'Despliegue de una plataforma híbrida de Kubernetes para una startup SaaS, optimizando la distribución de cargas de trabajo y la seguridad del cluster.',
        category: 'Containerization',
        partner: 'REDHAT',
        tags: ['OpenShift', 'Ansible', 'RHEL', 'Security']
    },
    {
        id: 5,
        title: 'Arquitectura Serverless para IA Generativa',
        description: 'Implementación de pipelines de datos y APIs serverless en la nube para procesar modelos de lenguaje avanzados con autoescalado inmediato basado en demanda.',
        category: 'Cloud Native',
        partner: 'GOOGLE CLOUD',
        tags: ['Cloud Run', 'Vertex AI', 'BigQuery']
    }
])

const filteredProjects = computed(() => {
    if (activeFilter.value === 'TODOS') return projects.value
    return projects.value.filter(p => p.partner === activeFilter.value)
})

const getPartnerClass = (partner) => {
    return partner.toLowerCase().replace(' ', '-')
}
</script>

<script>
export default {
    name: 'CloudPortfolio'
}
</script>

<style scoped>
/* Variables locales alineadas con tu paleta clara/lavanda */
:root {
    --primary: #00d4ff;
    --secondary: #0f172a;
    --accent: #7c3aed;
    --text-dark: #1e293b;
    --text-muted: #64748b;
    --card-bg: rgba(124, 58, 237, 0.04);
    --border-light: rgba(51, 65, 85, 0.08);
}

.portfolio-page {
    width: 100%;
    background-color: #ffffff;
    min-height: 100vh;
    font-family: system-ui, -apple-system, sans-serif;
}

/* HERO SECTION */
.portfolio-hero {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    overflow: hidden;
    padding: 8rem 2rem 4rem 2rem;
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

.portfolio-title {
    font-size: 3rem;
    font-weight: 800;
    line-height: 1.2;
    margin: 0 auto 1.5rem auto;
    color: var(--text-dark);
    max-width: 800px;
}

.portfolio-subtitle {
    font-size: 1.15rem;
    color: var(--text-muted);
    margin: 0 auto;
    line-height: 1.6;
    max-width: 600px;
}

/* BACKGROUND BLOBS (Igual a tu Home claro) */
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
    opacity: 0.06;
    filter: blur(60px);
    animation: blobAnimation 8s ease-in-out infinite;
}

.blob-1 {
    width: 400px;
    height: 400px;
    background: var(--primary);
    top: -100px;
    left: -50px;
}

.blob-2 {
    width: 450px;
    height: 450px;
    background: var(--accent);
    bottom: -150px;
    right: -50px;
    animation-delay: 2s;
}

@keyframes blobAnimation {

    0%,
    100% {
        transform: translate(0, 0);
    }

    50% {
        transform: translate(20px, -20px);
    }
}

/* FILTERS */
.filters-container {
    max-width: 1200px;
    margin: 0 auto 3rem auto;
    padding: 0 2rem;
    position: relative;
    z-index: 10;
}

.filters-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.75rem;
}

.filter-btn {
    background: #ffffff;
    border: 1px solid rgba(51, 65, 85, 0.12);
    color: var(--text-muted);
    padding: 0.6rem 1.4rem;
    border-radius: 12px;
    font-weight: 600;
    font-size: 0.85rem;
    cursor: pointer;
    transition: all 0.25s ease;
}

.filter-btn:hover {
    border-color: var(--accent);
    color: var(--accent);
    background: rgba(124, 58, 237, 0.02);
}

.filter-btn.active {
    background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
    color: #0f172a;
    /* Cambiado a tu color oscuro corporativo para que resalte perfectamente */
    border-color: transparent;
    font-weight: 700;
    box-shadow: 0 8px 20px rgba(124, 58, 237, 0.15);
}

/* PROJECTS GRID */
.projects-section {
    max-width: 1200px;
    margin: 0 auto 6rem auto;
    padding: 0 2rem;
    position: relative;
    z-index: 10;
}

.projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 2rem;
}

.project-card {
    background: var(--card-bg);
    border: 1px solid rgba(51, 65, 85, 0.06);
    padding: 2.2rem;
    border-radius: 16px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transition: all 0.3s ease;
}

.project-card:hover {
    border-color: rgba(124, 58, 237, 0.2);
    transform: translateY(-8px);
    background: rgba(124, 58, 237, 0.07);
    box-shadow: 0 20px 40px rgba(124, 58, 237, 0.04);
}

/* CARD HEADER */
.card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.25rem;
}

.project-category {
    font-size: 0.75rem;
    color: var(--text-muted);
    font-family: monospace;
}

.partner-badge {
    font-size: 0.65rem;
    font-weight: 700;
    padding: 0.25rem 0.6rem;
    border-radius: 6px;
    border: 1px solid transparent;
}

.partner-badge.google-cloud {
    background: rgba(59, 130, 246, 0.08);
    color: #2563eb;
    border-color: rgba(59, 130, 246, 0.15);
}

.partner-badge.aws {
    background: rgba(245, 158, 11, 0.08);
    color: #d97706;
    border-color: rgba(245, 158, 11, 0.15);
}

.partner-badge.veeam {
    background: rgba(16, 185, 129, 0.08);
    color: #059669;
    border-color: rgba(16, 185, 129, 0.15);
}

.partner-badge.redhat {
    background: rgba(239, 68, 68, 0.08);
    color: #dc2626;
    border-color: rgba(239, 68, 68, 0.15);
}

/* CARD BODY */
.card-body h3 {
    color: var(--text-dark);
    font-size: 1.3rem;
    margin: 0 0 0.75rem 0;
    line-height: 1.4;
}

.card-body p {
    color: var(--text-muted);
    font-size: 0.95rem;
    line-height: 1.6;
    margin: 0;
}

/* CARD FOOTER */
.card-footer {
    margin-top: 1.75rem;
}

.tags-container {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin-bottom: 1.25rem;
}

.tech-tag {
    background: #ffffff;
    border: 1px solid rgba(51, 65, 85, 0.08);
    color: var(--text-dark);
    padding: 0.2rem 0.5rem;
    border-radius: 6px;
    font-size: 0.7rem;
    font-family: monospace;
}

.case-link {
    display: inline-flex;
    align-items: center;
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--accent);
    text-decoration: none;
    transition: opacity 0.2s ease;
}

.case-link:hover {
    opacity: 0.8;
}

.arrow-icon {
    width: 0.95rem;
    height: 0.95rem;
    margin-left: 0.25rem;
    transition: transform 0.25s ease;
}

.project-card:hover .arrow-icon {
    transform: translateX(4px);
}

/* TRANSITIONS */
.project-grid-enter-active,
.project-grid-leave-active {
    transition: all 0.4s ease;
}

.project-grid-enter-from,
.project-grid-leave-to {
    opacity: 0;
    transform: translateY(15px);
}

.project-grid-move {
    transition: transform 0.4s ease;
}

/* RESPONSIVE */
@media (max-width: 768px) {
    .portfolio-title {
        font-size: 2.2rem;
    }

    .projects-grid {
        grid-template-columns: 1fr;
    }

    .project-card {
        padding: 1.7rem;
    }
}
</style>