<template>
  <div class="home">
    <section class="hero-section-cloud">
      <div class="hero-container-cloud">

        <div class="hero-text-cloud">
          <h1 class="hero-title-cloud">
            Soluciones Cloud y Consultoría HR
          </h1>
          <p class="hero-subtitle-cloud">
            Infraestructura escalable y gestión de talento ágil. Potenciamos tu startup con tecnología de punta y
            equipos de alto rendimiento.
          </p>
          <div class="hero-buttons-cloud">
            <router-link to="/services" class="btn-cloud btn-primary-cloud">
              Explorar Servicios
            </router-link>
            <router-link to="/contact" class="btn-cloud btn-secondary-cloud">
              Solicitar Demo
            </router-link>
          </div>
        </div>

        <div class="hero-visual-cloud">
          <div class="exclusive-floating-card efc-1">
            <span class="efc-icon">☁️</span>
            <p>Cloud & Tech</p>
          </div>
          <div class="exclusive-floating-card efc-2">
            <span class="efc-icon">👥</span>
            <p>Capital Humano</p>
          </div>
          <div class="exclusive-floating-card efc-3">
            <span class="efc-icon">⚙️</span>
            <p>Agile/OKR</p>
          </div>
          <div class="exclusive-floating-card efc-4">
            <span class="efc-icon">⚖️</span>
            <p>Legal & HR</p>
          </div>
        </div>

      </div>

      <div class="animated-bg-cloud">
        <div class="blob-cloud bc-1"></div>
        <div class="blob-cloud bc-2"></div>
        <div class="blob-cloud bc-3"></div>
      </div>
    </section>

    <section class="partners">
      <h2>Tecnologías y Servicios</h2>
      <div class="partners-grid">
        <div class="partner-card">
          <div class="partner-icon">CLOUD</div>
          <h3>Infraestructura</h3>
          <p>Expertos en AWS, Google Cloud y RedHat</p>
        </div>
        <div class="partner-card">
          <div class="partner-icon">HR</div>
          <h3>Consultoría HR</h3>
          <p>Reclutamiento 4.0 y Gestión de Expedientes</p>
        </div>
        <div class="partner-card">
          <div class="partner-icon">🔒</div>
          <h3>Protección</h3>
          <p>Resiliencia de datos con Veeam</p>
        </div>
        <div class="partner-card">
          <div class="partner-icon">AGILE</div>
          <h3>Agilidad</h3>
          <p>Implementación de KPIs y OKRs</p>
        </div>
      </div>
    </section>

    <section class="features">
      <h2>¿Por qué Informática Colectiva?</h2>
      <div class="features-grid">
        <div class="feature-card" v-for="(feature, index) in features" :key="index">
          <div class="feature-icon">{{ feature.icon }}</div>
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.description }}</p>
        </div>
      </div>
    </section>

    <section class="stats">
      <div class="stat-item">
        <div class="stat-number">50+</div>
        <p>Proyectos</p>
      </div>
      <div class="stat-item">
        <div class="stat-number">30+</div>
        <p>Clientes</p>
      </div>
      <div class="stat-item">
        <div class="stat-number">99.9%</div>
        <p>Uptime</p>
      </div>
      <div class="stat-item">
        <div class="stat-number">24/7</div>
        <p>Soporte Integral</p>
      </div>
    </section>

    <section class="cta-section">
      <div class="cta-content">
        <h2>¿Listo para escalar tu empresa?</h2>
        <p>Integramos tecnología y talento para llevar tu startup al siguiente nivel</p>
        <router-link to="/contact" class="btn-cloud btn-primary-cloud btn-large-cloud">
          Iniciar Conversación
        </router-link>
      </div>
    </section>
  </div>
</template>

<script>
/* eslint-disable vue/multi-word-component-names */
import { ref } from 'vue'

export default {
  name: 'Home',
  setup() {
    const features = ref([
      { icon: '☁️', title: 'Infraestructura Cloud', description: 'Soluciones escalables en AWS y Google Cloud' },
      { icon: '⚖️', title: 'Consultoría Legal HR', description: 'Cumplimiento normativo y gestión de nómina' },
      { icon: '⚡', title: 'Metodologías Ágiles', description: 'Implementación de KPIs y OKRs de alto impacto' },
      { icon: '👥', title: 'Reclutamiento 4.0', description: 'Atracción de talento técnico especializado' },
      { icon: '🛡️', title: 'Seguridad y Backup', description: 'Resiliencia operativa con tecnología Veeam' },
      { icon: '📈', title: 'Análisis Estratégico', description: 'Visibilidad total con reportes y monitoreo' }
    ])
    return { features }
  }
}
</script>

<style scoped>
.home {
  width: 100%;
}

.hero-section-cloud {
  position: relative;
  min-height: 85vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 8rem 2rem 4rem 2rem;
  background-color: #ffffff;
}

.hero-container-cloud {
  max-width: 1200px;
  width: 100%;
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 2rem;
  align-items: center;
  position: relative;
  z-index: 10;
}

.hero-title-cloud {
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: 1.5rem;
  color: #1e293b;
}

.hero-subtitle-cloud {
  font-size: 1.2rem;
  color: #64748b;
  margin-bottom: 2.5rem;
  line-height: 1.6;
}

.hero-buttons-cloud {
  display: flex;
  gap: 1.5rem;
}

.btn-cloud {
  padding: 0.9rem 2rem;
  border-radius: 50px;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.3s ease;
  display: inline-block;
  font-size: 0.95rem;
  border: none;
  text-align: center;
}

.btn-primary-cloud {
  background: linear-gradient(135deg, #00d4ff 0%, #7c3aed 100%);
  color: #ffffff;
  box-shadow: 0 10px 25px rgba(124, 58, 237, 0.15);
}

.btn-primary-cloud:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 35px rgba(124, 58, 237, 0.25);
}

.btn-secondary-cloud {
  background: transparent;
  color: #7c3aed;
  border: 2px solid #7c3aed;
}

.btn-secondary-cloud:hover {
  background: linear-gradient(135deg, #00d4ff 0%, #7c3aed 100%);
  color: #ffffff;
  border-color: transparent;
  transform: translateY(-3px);
}

.btn-large-cloud {
  padding: 1.25rem 3rem;
  font-size: 1.1rem;
}

.hero-visual-cloud {
  position: relative;
  width: 100%;
  height: 400px;
  z-index: 20;
}

.exclusive-floating-card {
  position: absolute !important;
  background: rgba(124, 58, 237, 0.05) !important;
  border: 1px solid rgba(124, 58, 237, 0.15) !important;
  width: 140px !important;
  height: 120px !important;
  padding: 1rem !important;
  border-radius: 16px !important;
  box-shadow: 0 10px 25px rgba(124, 58, 237, 0.05) !important;
  backdrop-filter: blur(8px);
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 0.4rem !important;
  color: #1e293b !important;
  font-weight: 700 !important;
  font-size: 0.85rem !important;
  text-align: center !important;
  animation: floatCloudAnimation 4s ease-in-out infinite;
}

.efc-icon {
  font-size: 2rem;
  line-height: 1;
}

.efc-1 {
  top: 5% !important;
  left: 5% !important;
  animation-delay: 0s;
}

.efc-2 {
  top: 10% !important;
  right: 5% !important;
  animation-delay: 0.8s;
}

.efc-3 {
  bottom: 10% !important;
  left: 15% !important;
  animation-delay: 1.6s;
}

.efc-4 {
  bottom: 15% !important;
  right: 10% !important;
  animation-delay: 2.4s;
}

@keyframes floatCloudAnimation {

  0%,
  100% {
    transform: translateY(0px);
  }

  50% {
    transform: translateY(-12px);
  }
}

.animated-bg-cloud {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  overflow: hidden;
  pointer-events: none;
}

.blob-cloud {
  position: absolute;
  border-radius: 50%;
  opacity: 0.03;
  filter: blur(60px);
}

.bc-1 {
  width: 350px;
  height: 350px;
  background: #00d4ff;
  top: -50px;
  left: -50px;
}

.bc-2 {
  width: 300px;
  height: 300px;
  background: #7c3aed;
  top: 30%;
  right: -50px;
}

.bc-3 {
  width: 300px;
  height: 300px;
  background: #00d4ff;
  bottom: -50px;
  left: 20%;
}

.partners {
  max-width: 1200px;
  margin: 5rem auto;
  padding: 0 2rem;
  text-align: center;
}

.partners h2 {
  font-size: 2.2rem;
  margin-bottom: 3rem;
  color: #1e293b;
}

.partners-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 2rem;
}

.partner-card {
  background: rgba(124, 58, 237, 0.01);
  border: 1px solid #e2e8f0;
  padding: 2rem;
  border-radius: 15px;
  transition: all 0.3s ease;
}

.partner-card:hover {
  border-color: #7c3aed;
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(124, 58, 237, 0.04);
}

.partner-icon {
  font-size: 1.5rem;
  font-weight: 700;
  color: #7c3aed;
  margin-bottom: 1rem;
}

.partner-card h3 {
  margin: 1rem 0;
  color: #1e293b;
  font-size: 1.2rem;
}

.partner-card p {
  color: #64748b;
  font-size: 0.95rem;
}

.features {
  max-width: 1200px;
  margin: 5rem auto;
  padding: 0 2rem;
}

.features h2 {
  font-size: 2.2rem;
  text-align: center;
  margin-bottom: 3rem;
  color: #1e293b;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.feature-card {
  background: rgba(124, 58, 237, 0.01);
  border: 1px solid #e2e8f0;
  padding: 2.5rem;
  border-radius: 15px;
  transition: all 0.3s ease;
  text-align: center;
}

.feature-card:hover {
  border-color: #7c3aed;
  transform: translateY(-5px);
}

.feature-icon {
  font-size: 2.8rem;
  margin-bottom: 1rem;
}

.feature-card h3 {
  color: #1e293b;
  margin: 1rem 0;
  font-size: 1.25rem;
}

.feature-card p {
  color: #64748b;
  line-height: 1.6;
  font-size: 0.95rem;
}

.stats {
  max-width: 1200px;
  margin: 5rem auto;
  padding: 2rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  text-align: center;
}

.stat-item {
  background: rgba(124, 58, 237, 0.01);
  border: 1px solid #e2e8f0;
  padding: 2rem;
  border-radius: 15px;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 700;
  color: #7c3aed;
  margin-bottom: 0.5rem;
}

.stat-item p {
  color: #64748b;
  font-size: 0.95rem;
}

.cta-section {
  max-width: 1000px;
  margin: 5rem auto 4rem auto;
  padding: 4rem 2rem;
  background: linear-gradient(135deg, rgba(124, 58, 237, 0.02) 0%, rgba(0, 212, 255, 0.02) 100%);
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  text-align: center;
}

.cta-content h2 {
  font-size: 2rem;
  color: #1e293b;
  margin-bottom: 1rem;
}

.cta-content p {
  color: #64748b;
  font-size: 1.05rem;
  margin-bottom: 2rem;
}

@media (max-width: 992px) {
  .hero-container-cloud {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 3rem;
  }

  .hero-buttons-cloud {
    justify-content: center;
  }

  .hero-visual-cloud {
    max-width: 450px;
    margin: 0 auto;
  }
}

@media (max-width: 768px) {
  .hero-title-cloud {
    font-size: 2.4rem;
  }

  .hero-visual-cloud {
    display: none;
  }

  .hero-buttons-cloud {
    flex-direction: column;
    gap: 1rem;
  }

  .partners h2,
  .features h2,
  .cta-section h2 {
    font-size: 1.8rem;
  }

  .hero-section-cloud {
    padding-top: 6rem;
  }
}
</style>