<template>
  <div class="servicios">
    <!-- HEADER SECTION -->
    <section class="servicios-header">
      <h1>Nuestros Servicios</h1>
      <p>Soluciones especializadas en tecnologías cloud empresariales</p>
    </section>

    <!-- SERVICIOS PRINCIPALES -->
    <section class="servicios-container">
      <div class="servicios-grid">
        <div class="servicio-card" v-for="(servicio, index) in servicios" :key="index"
          @click="seleccionarServicio(index)" :class="{ active: servicioActivo === index }">
          <div class="servicio-icon">{{ servicio.icon }}</div>
          <h3>{{ servicio.titulo }}</h3>
          <p class="servicio-brief">{{ servicio.resumen }}</p>
          <ul class="servicio-features">
            <li v-for="(feature, i) in servicio.caracteristicas.slice(0, 3)" :key="i">
              ✓ {{ feature }}
            </li>
          </ul>
          <span class="expandir">Ver más →</span>
        </div>
      </div>
    </section>

    <!-- DETALLE DEL SERVICIO SELECCIONADO (MODAL) -->
    <div v-if="servicioActivo !== null" class="servicio-detalle">
      <div class="detalle-content">
        <button class="close-btn" @click="servicioActivo = null">✕</button>
        <div class="detalle-icon">{{ servicios[servicioActivo].icon }}</div>
        <h2>{{ servicios[servicioActivo].titulo }}</h2>
        <p class="detalle-descripcion">{{ servicios[servicioActivo].descripcion }}</p>

        <div class="detalle-sections">
          <div class="detalle-section">
            <h4>Características</h4>
            <ul>
              <li v-for="(feature, i) in servicios[servicioActivo].caracteristicas" :key="i">
                {{ feature }}
              </li>
            </ul>
          </div>

          <div class="detalle-section">
            <h4>Beneficios</h4>
            <ul>
              <li v-for="(benefit, i) in servicios[servicioActivo].beneficios" :key="i">
                {{ benefit }}
              </li>
            </ul>
          </div>
        </div>

        <router-link to="/contacto" class="btn btn-primary">
          Solicitar Consultoría
        </router-link>
      </div>
    </div>

    <!-- PROCESO SECTION -->
    <section class="proceso">
      <h2>Nuestro Proceso</h2>
      <div class="proceso-steps">
        <div class="step" v-for="(step, index) in proceso" :key="index">
          <div class="step-number">{{ index + 1 }}</div>
          <h3>{{ step.titulo }}</h3>
          <p>{{ step.descripcion }}</p>
        </div>
      </div>
    </section>

    <!-- TECNOLOGÍAS -->
    <section class="tecnologias">
      <h2>Stack Tecnológico</h2>
      <div class="tech-grid">
        <div class="tech-card" v-for="tech in tecnologias" :key="tech.nombre">
          <div class="tech-header">
            <span class="tech-emoji">{{ tech.emoji }}</span>
            <h4>{{ tech.nombre }}</h4>
          </div>
          <p>{{ tech.descripcion }}</p>
          <ul class="tech-skills">
            <li v-for="skill in tech.habilidades" :key="skill">{{ skill }}</li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { ref } from 'vue'

export default {
  name: 'ServicesPage',
  setup() {
    const servicioActivo = ref(null)

    const servicios = ref([
      {
        icon: '☁️',
        titulo: 'Infraestructura Cloud AWS',
        resumen: 'Soluciones completas basadas en Amazon Web Services',
        descripcion: 'Diseñamos e implementamos infraestructuras cloud escalables en AWS, optimizadas para el crecimiento de tu startup. Desde instancias EC2 hasta arquitecturas serverless con Lambda.',
        caracteristicas: [
          'Configuración de VPC y seguridad de redes',
          'Auto-scaling y balanceo de carga',
          'Bases de datos RDS y DynamoDB',
          'Storage S3 optimizado',
          'CDN con CloudFront',
          'Monitoreo con CloudWatch'
        ],
        beneficios: [
          'Reducción de costos operacionales',
          'Escalabilidad automática',
          'Alta disponibilidad y redundancia',
          'Cumplimiento de estándares de seguridad'
        ]
      },
      {
        icon: '🔍',
        titulo: 'Google Cloud Platform',
        resumen: 'Análisis, IA y machine learning en la nube',
        descripcion: 'Implementamos soluciones Google Cloud enfocadas en análisis de datos, inteligencia artificial y machine learning para potenciar tu toma de decisiones.',
        caracteristicas: [
          'BigQuery para análisis de datos masivos',
          'Vertex AI para modelos de ML',
          'Cloud Storage y Firestore',
          'Pub/Sub para mensajería en tiempo real',
          'Cloud Run para contenedores serverless',
          'Vision API y Natural Language'
        ],
        beneficios: [
          'Análisis predictivo avanzado',
          'Reducción del time-to-market',
          'Automatización inteligente',
          'Insights en tiempo real'
        ]
      },
      {
        icon: '💾',
        titulo: 'Backup y Recuperación Veeam',
        resumen: 'Protección de datos y continuidad empresarial',
        descripcion: 'Estrategias completas de backup y disaster recovery con Veeam, garantizando la protección total de tus datos críticos.',
        caracteristicas: [
          'Backup incremental y diferencial',
          'Replicación en tiempo real',
          'Recuperación de desastres',
          'Backup en la nube (AWS, Azure)',
          'Verificación de integridad automática',
          'Reporting y compliance'
        ],
        beneficios: [
          'Cumplimiento normativo (GDPR, HIPAA)',
          'RTO/RPO optimizados',
          'Recuperación rápida y confiable',
          'Reducción de riesgos de pérdida de datos'
        ]
      },
      {
        icon: '🐧',
        titulo: 'Soluciones RedHat Enterprise',
        resumen: 'Linux empresarial y OpenShift para contenedores',
        descripcion: 'Implementamos RHEL, OpenShift y soluciones enterprise Linux para arquitecturas containerizadas y microservicios.',
        caracteristicas: [
          'RedHat Enterprise Linux (RHEL)',
          'OpenShift para orquestación de contenedores',
          'Ansible para automatización',
          'Satellite para gestión centralizada',
          'Middleware (JBoss, Fuse)',
          'Soporte enterprise'
        ],
        beneficios: [
          'Estabilidad y confiabilidad',
          'Soporte técnico prioritario',
          'Automatización de infraestructura',
          'Compatibilidad con ecosistema open source'
        ]
      },
      {
        icon: '🔐',
        titulo: 'Seguridad y Compliance',
        resumen: 'Protección integral de tu infraestructura cloud',
        descripcion: 'Implementamos frameworks de seguridad, auditorías, cumplimiento normativo y mejores prácticas de protección de datos.',
        caracteristicas: [
          'Evaluación de riesgos y vulnerabilidades',
          'Implementación de WAF y DDoS protection',
          'Gestión de identidades (IAM)',
          'Encriptación de datos en tránsito y reposo',
          'Auditoría y logging centralizado',
          'Compliance (ISO 27001, SOC 2)'
        ],
        beneficios: [
          'Protección contra amenazas',
          'Cumplimiento regulatorio',
          'Confianza de clientes',
          'Reducción de vulnerabilidades'
        ]
      },
      {
        icon: '⚙️',
        titulo: 'DevOps y Automatización',
        resumen: 'CI/CD, automatización y orquestación',
        descripcion: 'Implementamos pipelines DevOps, automatización de infraestructura como código (IaC) y orquestación de contenedores.',
        caracteristicas: [
          'Pipelines CI/CD (Jenkins, GitLab CI)',
          'Infrastructure as Code (Terraform, CloudFormation)',
          'Orchestración de contenedores (Kubernetes)',
          'Monitoreo y alerting (Prometheus, ELK)',
          'Automatización con Ansible y Terraform',
          'GitOps para control de versiones'
        ],
        beneficios: [
          'Despliegues más rápidos y seguros',
          'Reducción de errores humanos',
          'Escalabilidad automática',
          'Cultura DevOps establecida'
        ]
      }
    ])

    const proceso = ref([
      {
        titulo: 'Consultoría Inicial',
        descripcion: 'Analizamos tus necesidades, infraestructura actual y objetivos de negocio para diseñar la solución perfecta.'
      },
      {
        titulo: 'Arquitectura y Diseño',
        descripcion: 'Creamos una arquitectura escalable, segura y optimizada en costos según tus requerimientos específicos.'
      },
      {
        titulo: 'Implementación',
        descripcion: 'Ejecutamos la solución en fases, minimizando impacto operacional y asegurando calidad en cada paso.'
      },
      {
        titulo: 'Optimización y Soporte',
        descripcion: 'Monitoreamos, optimizamos y proporcionamos soporte continuo para asegurar el máximo rendimiento.'
      }
    ])

    const tecnologias = ref([
      {
        nombre: 'AWS',
        emoji: '☁️',
        descripcion: 'Infraestructura en la nube más completa del mercado',
        habilidades: ['EC2', 'S3', 'RDS', 'Lambda', 'CloudFront', 'VPC']
      },
      {
        nombre: 'Google Cloud',
        emoji: '🔍',
        descripcion: 'Análisis de datos y IA líderes en la industria',
        habilidades: ['BigQuery', 'Vertex AI', 'Cloud Run', 'Firestore']
      },
      {
        nombre: 'Veeam',
        emoji: '💾',
        descripcion: 'Solución líder en backup y disaster recovery',
        habilidades: ['Backup', 'Replication', 'Cloud Backup', 'Compliance']
      },
      {
        nombre: 'RedHat',
        emoji: '🐧',
        descripcion: 'Soluciones Linux enterprise y OpenShift',
        habilidades: ['RHEL', 'OpenShift', 'Ansible', 'Kubernetes']
      }
    ])

    const seleccionarServicio = (index) => {
      servicioActivo.value = servicioActivo.value === index ? null : index
    }

    return {
      servicios,
      servicioActivo,
      proceso,
      tecnologias,
      seleccionarServicio
    }
  }
}
</script>

<style scoped>
:root {
  --primary: #00d4ff;
  --secondary: #0f172a;
  --accent: #7c3aed;
  --text: #f1f5f9;
  --text-muted: #94a3b8;
  --border: #334155;
}

/* HEADER */
.servicios-header {
  text-align: center;
  padding: 4rem 2rem;
  background: linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(0, 212, 255, 0.05) 100%);
}

.servicios-header h1 {
  font-size: 3rem;
  color: var(--text);
  margin-bottom: 1rem;
}

.servicios-header p {
  font-size: 1.2rem;
  color: var(--text-muted);
}

/* SERVICIOS GRID */
.servicios-container {
  max-width: 1200px;
  margin: 4rem auto;
  padding: 0 2rem;
}

.servicios-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
}

.servicio-card {
  background: rgba(124, 58, 237, 0.05);
  border: 1px solid var(--border);
  padding: 2rem;
  border-radius: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
}

.servicio-card:hover {
  border-color: var(--primary);
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(0, 212, 255, 0.1);
}

.servicio-card.active {
  background: rgba(0, 212, 255, 0.15);
  border-color: var(--primary);
}

.servicio-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.servicio-card h3 {
  color: var(--text);
  margin-bottom: 0.75rem;
  font-size: 1.3rem;
}

.servicio-brief {
  color: var(--text-muted);
  font-size: 0.95rem;
  margin-bottom: 1.5rem;
}

.servicio-features {
  list-style: none;
  padding: 0;
  margin: 1rem 0;
  font-size: 0.9rem;
  color: var(--text-muted);
}

.servicio-features li {
  margin-bottom: 0.5rem;
  color: var(--text);
}

.expandir {
  color: var(--primary);
  font-weight: 600;
  font-size: 0.95rem;
}

/* DETALLE MODAL */
.servicio-detalle {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(15, 23, 42, 0.95);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: 2rem;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

.detalle-content {
  background: linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(15, 23, 42, 1) 100%);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 3rem;
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
}

.close-btn {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  background: none;
  border: none;
  color: var(--text-muted);
  font-size: 1.5rem;
  cursor: pointer;
  transition: color 0.3s ease;
}

.close-btn:hover {
  color: var(--primary);
}

.detalle-icon {
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
}

.detalle-content h2 {
  color: var(--text);
  margin-bottom: 1rem;
  font-size: 2rem;
}

.detalle-descripcion {
  color: var(--text-muted);
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 2rem;
}

.detalle-sections {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin: 2rem 0;
}

.detalle-section h4 {
  color: var(--primary);
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.detalle-section ul {
  list-style: none;
  padding: 0;
}

.detalle-section li {
  color: var(--text-muted);
  margin-bottom: 0.75rem;
  padding-left: 1.5rem;
  position: relative;
}

.detalle-section li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--primary);
  font-weight: bold;
}

.btn {
  padding: 1rem 2rem;
  border-radius: 50px;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.3s ease;
  display: inline-block;
  cursor: pointer;
  border: none;
  font-size: 1rem;
  margin-top: 1rem;
}

.btn-primary {
  background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
  color: #000;
}

.btn-primary:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 50px rgba(0, 212, 255, 0.4);
}

/* PROCESO */
.proceso {
  max-width: 1200px;
  margin: 6rem auto;
  padding: 0 2rem;
}

.proceso h2 {
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 3rem;
  color: var(--text);
}

.proceso-steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.step {
  background: rgba(124, 58, 237, 0.05);
  border: 1px solid var(--border);
  padding: 2rem;
  border-radius: 15px;
  text-align: center;
}

.step-number {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #000;
  font-weight: 700;
  font-size: 1.3rem;
  margin: 0 auto 1.5rem;
}

.step h3 {
  color: var(--text);
  margin-bottom: 0.75rem;
}

.step p {
  color: var(--text-muted);
  font-size: 0.95rem;
  line-height: 1.6;
}

/* TECNOLOGÍAS */
.tecnologias {
  max-width: 1200px;
  margin: 6rem auto;
  padding: 0 2rem;
  margin-bottom: 4rem;
}

.tecnologias h2 {
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 3rem;
  color: var(--text);
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.tech-card {
  background: rgba(124, 58, 237, 0.05);
  border: 1px solid var(--border);
  padding: 2rem;
  border-radius: 15px;
  transition: all 0.3s ease;
}

.tech-card:hover {
  border-color: var(--primary);
  transform: translateY(-8px);
}

.tech-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.tech-emoji {
  font-size: 2rem;
}

.tech-card h4 {
  color: var(--text);
  margin: 0;
  font-size: 1.2rem;
}

.tech-card p {
  color: var(--text-muted);
  font-size: 0.95rem;
  margin: 1rem 0;
}

.tech-skills {
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tech-skills li {
  background: rgba(0, 212, 255, 0.1);
  color: var(--primary);
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
  font-size: 0.85rem;
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .servicios-header h1 {
    font-size: 2rem;
  }

  .detalle-sections {
    grid-template-columns: 1fr;
  }

  .proceso-steps {
    grid-template-columns: 1fr;
  }

  .detalle-content {
    padding: 2rem;
  }
}
</style>