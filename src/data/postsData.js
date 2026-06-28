export const posts = [
  {
    id: 1,
    slug: 'migracion-eficiente-aws-gcp',
    title: 'Migración eficiente de AWS a Google Cloud Platform (GCP)',
    description: 'Guía paso a paso sobre cómo estructurar una migración de infraestructura optimizando costos.',
    category: 'Cloud Architecture',
    date: 'Junio 2026',
    content: `
      <p>La migración de servicios entre proveedores de nube es un reto crítico para cualquier Arquitecto de Soluciones. En este artículo analizamos cómo migrar cargas de trabajo desde AWS hacia Google Cloud.</p>
      <h3>1. Evaluación y Mapeo de Servicios</h3>
      <p>El primer paso consiste en realizar un inventario técnico y mapear las equivalencias de infraestructura:</p>
      <ul>
        <li><strong>Cómputo:</strong> Transferencia de Amazon EC2 a Google Compute Engine o GKE.</li>
        <li><strong>Bases de Datos:</strong> Migración de AWS RDS a Google Cloud SQL o AlloyDB.</li>
      </ul>
    `
  },
  {
    id: 2,
    slug: 'optimizar-obs-studio-streaming',
    title: 'Cómo optimizar OBS Studio para Streaming en PCs de gama media',
    description: 'Configuración ideal y tuning del sistema operativo para evitar la pérdida de frames.',
    category: 'Soporte & PC',
    date: 'Mayo 2026',
    content: `
      <p>Tener problemas de rendimiento durante una transmisión en vivo suele ser una pesadilla para los creadores de contenido. Aquí te enseñamos cómo hacer el tuning perfecto.</p>
      <h3>Ajustes Clave en OBS</h3>
      <ul>
        <li><strong>Codificador:</strong> Utiliza codificación por hardware (NVIDIA NVENC o AMD AMF).</li>
        <li><strong>Bitrate:</strong> Ajusta el bitrate según tu velocidad de subida (ej. 4500 Kbps para 1080p).</li>
      </ul>
    `
  }
]