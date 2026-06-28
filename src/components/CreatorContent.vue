<!-- eslint-disable vue/multi-word-component-names -->
<template>
    <div class="creator-page">
        <!-- HERO SECTION -->
        <section class="creator-hero">
            <div class="hero-content">
                <span class="badge-tech">// SOLUCIONES PARA CREADORES</span>
                <h1 class="creator-title">Lleva tu Contenido al Siguiente Nivel sin Complicaciones Técnicas</h1>
                <p class="creator-subtitle">
                    Nos encargamos de toda tu infraestructura digital. Desde la optimización de tu setup de streaming
                    hasta el desarrollo y soporte de tus plataformas de monetización.
                </p>
            </div>

            <!-- Fondo animado coherente con tu Home -->
            <div class="animated-bg">
                <div class="blob blob-1"></div>
                <div class="blob blob-2"></div>
            </div>
        </section>

        <!-- SERVICES GRID -->
        <section class="services-section">
            <div class="services-grid">

                <!-- CARD 1: Optimización de PC -->
                <div class="service-card">
                    <div class="card-icon">🖥️</div>
                    <h3 class="card-title">Soporte & Optimización de PC</h3>
                    <p class="card-description">
                        Configuración y tuning de tu sistema operativo para streaming y edición de video sin pérdida de
                        frames. Diagnóstico de hardware y optimización de OBS Studio.
                    </p>
                </div>

                <!-- CARD 2: Desarrollo Web a la Medida -->
                <div class="service-card">
                    <div class="card-icon">🌐</div>
                    <h3 class="card-title">Desarrollo Web Exclusivo</h3>
                    <p class="card-description">
                        Creamos tu sitio web corporativo, portafolio de marcas o landing pages personalizadas con
                        diseños modernos, adaptados a tu identidad digital y con excelente velocidad de carga.
                    </p>
                </div>

                <!-- CARD 3: Plataformas para Suscriptores -->
                <div class="service-card">
                    <div class="card-icon">💎</div>
                    <h3 class="card-title">Plataformas de Membresía</h3>
                    <p class="card-description">
                        Desarrollo y soporte técnico para tus portales web de suscriptores, pasarelas de pago integradas
                        y sistemas para ofrecer contenido exclusivo sin depender de terceros.
                    </p>
                </div>

                <!-- CARD 4: Herramientas de Monetización -->
                <div class="service-card">
                    <div class="card-icon">💸</div>
                    <h3 class="card-title">Monetización y Herramientas</h3>
                    <p class="card-description">
                        Implementación segura de acortadores de enlaces personalizados, auditorías para plataformas
                        publicitarias (como AdSense o Search Console) y estrategias de ingresos digitales.
                    </p>
                </div>

            </div>
        </section>

        <!-- CALL TO ACTION (CTA) -->
        <section class="cta-section">
            <div class="cta-card">
                <h2>¿Listo para profesionalizar tu infraestructura digital?</h2>
                <p>Olvídate de los errores técnicos y enfócate en lo que mejor sabes hacer: crear contenido.</p>
                <router-link to="/contact" class="btn-cta">
                    Agenda una Consultoría Técnica
                    <svg xmlns="http://www.w3.org/2000/svg" class="btn-icon" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </router-link>
            </div>
        </section>
    </div>
</template>

<script setup>
// Lógica lista por si decides añadir interactividad en el futuro
</script>

<script>
export default {
    name: 'CreatorContentView'
}
</script>

<style scoped>
.creator-page {
    width: 100%;
    background-color: #ffffff;
    min-height: 100vh;
}

/* HERO SECTION */
.creator-hero {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    overflow: hidden;
    padding: 6rem 2rem 3rem 2rem;
}

.hero-content {
    position: relative;
    z-index: 10;
    max-width: 850px;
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

.creator-title {
    font-size: 3rem;
    font-weight: 800;
    line-height: 1.2;
    margin-bottom: 1.5rem;
    color: var(--text-dark);
    letter-spacing: -0.02em;
}

.creator-subtitle {
    font-size: 1.15rem;
    color: var(--text-muted);
    line-height: 1.6;
    max-width: 700px;
    margin: 0 auto;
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
    top: -50px;
    right: -50px;
}

.blob-2 {
    width: 400px;
    height: 400px;
    background: var(--accent);
    bottom: -100px;
    left: -50px;
}

/* SERVICES GRID */
.services-section {
    max-width: 1200px;
    margin: 2rem auto 5rem auto;
    padding: 0 2rem;
    position: relative;
    z-index: 10;
}

.services-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
}

.service-card {
    background: var(--card-bg);
    border: 1px solid var(--border-light);
    padding: 2.5rem 2rem;
    border-radius: 20px;
    transition: all 0.3s ease;
}

.service-card:hover {
    transform: translateY(-5px);
    border-color: rgba(124, 58, 237, 0.15);
    box-shadow: 0 10px 30px rgba(124, 58, 237, 0.02);
}

.card-icon {
    font-size: 2.2rem;
    margin-bottom: 1.25rem;
    line-height: 1;
}

.card-title {
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--text-dark);
    margin-bottom: 0.75rem;
}

.card-description {
    font-size: 0.95rem;
    color: var(--text-muted);
    line-height: 1.6;
}

/* CTA SECTION */
.cta-section {
    max-width: 1200px;
    margin: 0 auto 6rem auto;
    padding: 0 2rem;
    position: relative;
    z-index: 10;
}

.cta-card {
    background: linear-gradient(135deg, rgba(0, 212, 255, 0.03) 0%, rgba(124, 58, 237, 0.03) 100%);
    border: 1px solid rgba(124, 58, 237, 0.1);
    padding: 3.5rem 2rem;
    border-radius: 24px;
    text-align: center;
    max-width: 900px;
    margin: 0 auto;
}

.cta-card h2 {
    font-size: 2rem;
    font-weight: 800;
    color: var(--text-dark);
    margin-bottom: 1rem;
}

.cta-card p {
    font-size: 1.05rem;
    color: var(--text-muted);
    margin-bottom: 2rem;
}

.btn-cta {
    background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
    color: #0f172a;
    /* Texto oscuro para perfecto contraste */
    padding: 1rem 2.2rem;
    border-radius: 50px;
    font-weight: 700;
    font-size: 0.95rem;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    transition: all 0.3s ease;
    box-shadow: 0 8px 25px rgba(124, 58, 237, 0.15);
}

.btn-cta:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 35px rgba(124, 58, 237, 0.25);
}

.btn-icon {
    width: 1.1rem;
    height: 1.1rem;
    transition: transform 0.25s ease;
}

.btn-cta:hover .btn-icon {
    transform: translateX(4px);
}

/* RESPONSIVE */
@media (max-width: 768px) {
    .creator-title {
        font-size: 2.2rem;
    }

    .cta-card {
        padding: 2.5rem 1.5rem;
    }

    .cta-card h2 {
        font-size: 1.6rem;
    }
}
</style>