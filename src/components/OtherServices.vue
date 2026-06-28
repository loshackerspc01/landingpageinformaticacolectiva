<template>
    <div class="services-page">
        <!-- Hero Section -->
        <section class="services-hero">
            <span class="badge-tech">// HR SOLUTIONS</span>
            <h1 class="hero-title">Consultoría en Capital Humano</h1>
            <p class="hero-subtitle">
                Optimizamos tu estructura organizacional combinando gestión normativa,
                tecnología y metodologías ágiles para equipos de alto rendimiento.
            </p>
        </section>

        <!-- Grid de Servicios -->
        <section class="services-content">
            <div class="services-grid">
                <div class="service-card" v-for="service in hrServices" :key="service.title">
                    <div class="card-icon">⚡</div>
                    <h3>{{ service.title }}</h3>
                    <p>{{ service.description }}</p>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section class="cta-section">
            <div class="cta-card">
                <h2>¿Listo para profesionalizar tu equipo?</h2>
                <p>Diseñemos juntos la estrategia organizacional que tu startup necesita para escalar.</p>
                <router-link to="/contact" class="btn-cta">Iniciar Conversación</router-link>
            </div>
        </section>
    </div>
</template>

<script setup>
const hrServices = [
    { title: 'DDP (Descripción de Puestos)', description: 'Diseño de perfiles de puesto basados en competencias para clarificar funciones y expectativas.' },
    { title: 'Gestión de Expedientes', description: 'Digitalización y organización normativa de archivos de personal.' },
    { title: 'Gestión IMSS', description: 'Administración experta de movimientos afiliatorios: Altas, bajas y modificaciones.' },
    { title: 'Consultoría Legal Laboral', description: 'Prevención de riesgos legales y cumplimiento con la legislación vigente.' },
    { title: 'Control de Asistencia', description: 'Implementación y gestión de sistemas de reloj checador biométrico o digital.' },
    { title: 'Reclutamiento 4.0', description: 'Atracción de talento mediante headhunting digital y social media recruiting.' },
    { title: 'KPIs, OKR y Agile', description: 'Implementación de marcos de trabajo ágiles y seguimiento de objetivos para alta productividad.' }
]
</script>

<style scoped>
.services-page {
    padding-bottom: 6rem;
}

/* Estilos Hero y Grid se mantienen iguales */
.services-hero {
    padding: 6rem 2rem 3rem 2rem;
    text-align: center;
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

.hero-title {
    font-size: 3rem;
    font-weight: 800;
    color: var(--text-dark);
    margin-bottom: 1rem;
}

.hero-subtitle {
    font-size: 1.15rem;
    color: var(--text-muted);
    max-width: 600px;
    margin: 0 auto;
}

.services-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
}

.services-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 2rem;
}

.service-card {
    padding: 2.5rem;
    background: #ffffff;
    border: 1px solid var(--border-light);
    border-radius: 20px;
    transition: all 0.3s ease;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.02);
}

.service-card:hover {
    transform: translateY(-5px);
    border-color: var(--accent);
    box-shadow: 0 10px 25px rgba(124, 58, 237, 0.1);
}

.card-icon {
    font-size: 2rem;
    margin-bottom: 1.5rem;
}

.service-card h3 {
    color: var(--text-dark);
    margin-bottom: 1rem;
    font-size: 1.25rem;
}

.service-card p {
    color: var(--text-muted);
    line-height: 1.6;
    font-size: 0.95rem;
}

/* CTA Section */
.cta-section {
    margin-top: 6rem;
    padding: 0 2rem;
    text-align: center;
}

.cta-card {
    background: var(--secondary);
    padding: 4rem 2rem;
    border-radius: 24px;
    color: #ffffff;
}

.cta-card h2 {
    font-size: 2rem;
    margin-bottom: 1rem;
}

.cta-card p {
    color: #94a3b8;
    margin-bottom: 2rem;
    max-width: 500px;
    margin-left: auto;
    margin-right: auto;
}

.btn-cta {
    background: var(--accent);
    color: white;
    padding: 1rem 2rem;
    border-radius: 50px;
    text-decoration: none;
    font-weight: 700;
    transition: transform 0.3s ease;
    display: inline-block;
}

.btn-cta:hover {
    transform: scale(1.05);
}

@media (max-width: 768px) {
    .hero-title {
        font-size: 2.2rem;
    }
}
</style>