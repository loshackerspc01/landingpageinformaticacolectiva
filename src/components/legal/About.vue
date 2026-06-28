<template>
  <div class="about-page">
    <section class="about-hero">
      <span class="badge-tech">// SOBRE NOSOTROS</span>
      <h1>Arquitectura de Soluciones</h1>
      <p>
        Informática Colectiva nació con la misión de democratizar el acceso a la infraestructura cloud de alto nivel,
        optimizando procesos para startups y empresas en crecimiento.
      </p>
    </section>

    <section class="about-content">
      <div class="content-grid">
        <div class="mission-card">
          <h3>Nuestra Visión</h3>
          <p>
            Creemos que la tecnología no debería ser una barrera, sino el motor de tu negocio.
            Nos especializamos en convertir entornos complejos en sistemas resilientes,
            eficientes y escalables.
          </p>
        </div>
        <div class="mission-card">
          <h3>Nuestro Compromiso</h3>
          <p>
            Desde la implementación de estrategias Multicloud hasta la resiliencia con Veeam,
            nos involucramos en tus desafíos como si fueran propios. No solo entregamos
            código o infraestructura, entregamos tranquilidad operativa.
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'AboutPage'
}
</script>

<style scoped>
.about-page {
  padding: 8rem 2rem 4rem 2rem;
  max-width: 1000px;
  margin: 0 auto;
}

.about-hero {
  text-align: center;
  margin-bottom: 4rem;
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

h1 {
  font-size: 3rem;
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 1.5rem;
}

.about-hero p {
  font-size: 1.2rem;
  color: #64748b;
  line-height: 1.6;
}

.content-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

.mission-card {
  padding: 2rem;
  background: rgba(124, 58, 237, 0.04);
  border-radius: 16px;
  border: 1px solid rgba(51, 65, 85, 0.06);
}

.mission-card h3 {
  font-size: 1.5rem;
  color: #0f172a;
  margin-bottom: 1rem;
}

.mission-card p {
  line-height: 1.6;
  color: #64748b;
}

@media (max-width: 768px) {
  .content-grid {
    grid-template-columns: 1fr;
  }

  h1 {
    font-size: 2.2rem;
  }
}
</style>