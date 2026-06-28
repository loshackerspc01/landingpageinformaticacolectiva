<template>
  <div class="legal-page">
    <div class="legal-container">
      <h1 class="legal-title">Política de Cookies</h1>
      <p class="legal-date">Última actualización: Junio 2026</p>
      
      <section class="legal-section">
        <h2>1. Definición y Funciones de las Cookies</h2>
        <p>
          Las cookies son pequeños fragmentos de texto que los sitios web que visitas envían al navegador. Permiten que la plataforma recuerde información sobre tu visita, como tu idioma preferido, tus datos de sesión y otras opciones esenciales, con el fin de facilitar tu próxima navegación y hacer que el sitio te resulte mucho más útil y eficiente.
        </p>
      </section>

      <section class="legal-section">
        <h2>2. Tipos de Cookies que Utiliza este Sitio Web</h2>
        <p>Clasificamos las cookies utilizadas en nuestra plataforma según su procedencia y finalidad:</p>
        
        <h3>Según la Entidad que las Gestiona:</h3>
        <ul>
          <li><strong>Cookies Propias:</strong> Son aquellas que se envían a tu equipo o terminal directamente desde los dominios gestionados por Informática Colectiva para la correcta ejecución del sistema.</li>
          <li><strong>Cookies de Terceros:</strong> Son aquellas que se envían desde equipos o dominios pertenecientes a nuestros proveedores de analíticas, optimización de velocidad e infraestructura de optimización web.</li>
        </ul>

        <h3>Según su Finalidad Técnica:</h3>
        <ul>
          <li><strong>Cookies Técnicas y de Preferencias:</strong> Absolutamente esenciales para permitir el correcto flujo de las rutas del enrutador de la aplicación y conservar tus configuraciones sin interrumpir tu experiencia de usuario.</li>
          <li><strong>Cookies Analíticas (Rendimiento):</strong> Nos ayudan a cuantificar el número de visitantes y analizar de forma estadística el uso que hacen los usuarios de las herramientas, el blog y las guías de optimización con el fin de mejorar su rendimiento general.</li>
          <li><strong>Cookies de Marketing / Contenidos Incrustados:</strong> Se encargan del seguimiento básico necesario al visualizar contenidos enlazados (como tutoriales interactivos en video o recursos de automatización).</li>
        </ul>
      </section>

      <section class="legal-section">
        <h2>3. Cómo Modificar la Configuración de las Cookies</h2>
        <p>
          Puedes restringir, bloquear o eliminar las cookies instaladas en tu dispositivo en cualquier momento configurando los ajustes de privacidad directamente en las preferencias de tu navegador de internet:
        </p>
        <ul>
          <li>Para más información sobre la gestión de cookies en <strong>Google Chrome</strong>, consulta sus canales oficiales de soporte.</li>
          <li>Para más información sobre la gestión de cookies en <strong>Mozilla Firefox</strong>, revisa su documentación de privacidad.</li>
          <li>Para más información sobre la gestión de cookies en <strong>Apple Safari</strong>, accede a los ajustes de seguridad en macOS o iOS.</li>
        </ul>
        <p class="legal-note">
          <em>Nota:</em> Si decides bloquear las cookies técnicas esenciales, algunas secciones dinámicas de nuestra arquitectura de navegación o funciones interactivas del sitio podrían ver disminuido su rendimiento óptimo.
        </p>
      </section>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CookiesPolicy'
}
</script>

<style scoped>
@import './legal-styles.css';

/* Estilos extra específicos para subapartados legales */
.legal-section h3 {
  font-size: 1.15rem;
  color: #1e293b;
  margin: 1.25rem 0 0.5rem 0;
  font-weight: 700;
}

.legal-note {
  margin-top: 1.5rem;
  font-size: 0.95rem;
  color: #64748b;
}
</style>