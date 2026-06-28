<template>
    <div class="legal-page">
        <div class="legal-container">
            <h1 class="legal-title">Política de Privacidad</h1>
            <p class="legal-date">Última actualización: Junio 2026</p>

            <section class="legal-section">
                <h2>1. Identidad y Responsable del Tratamiento</h2>
                <p>
                    En cumplimiento con la normativa vigente de protección de datos personales, se informa que el
                    responsable de la recopilación, tratamiento y resguardo de tus datos facilitados en esta plataforma
                    es <strong>Informática Colectiva</strong>, con dirección web oficial en
                    <code>informaticacolectiva.com</code>.
                </p>
            </section>

            <section class="legal-section">
                <h2>2. Datos Personales que Recopilamos</h2>
                <p>
                    Para navegar de forma básica por el sitio no es necesario proporcionar información de
                    identificación. Sin embargo, al interactuar con nuestras funciones avanzadas recopilamos:
                </p>
                <ul>
                    <li><strong>Formularios de Contacto y Soporte:</strong> Nombre, dirección de correo electrónico y
                        cualquier detalle técnico o comercial que decidas describir sobre tus necesidades de
                        infraestructura.</li>
                    <li><strong>Datos de Navegación (Cookies):</strong> Dirección IP (anonimizada), identificadores de
                        dispositivo, datos de rendimiento de carga y comportamiento de clics gestionados con fines
                        estadísticos de optimización.</li>
                </ul>
            </section>

            <section class="legal-section">
                <h2>3. Finalidad del Tratamiento de los Datos</h2>
                <p>
                    Los datos personales obtenidos se tratan de manera lícita y con las siguientes finalidades
                    exclusivas:
                </p>
                <ul>
                    <li>Atender, gestionar y dar respuesta a tus solicitudes de asesoría técnica o migración cloud.</li>
                    <li>Enviar información estrictamente operativa relacionada con los servicios o arquitecturas
                        solicitadas.</li>
                    <li>Analizar métricas de velocidad, indexación de motores de búsqueda y usabilidad del sitio a fin
                        de mejorar continuamente la plataforma.</li>
                </ul>
            </section>

            <section class="legal-section">
                <h2>4. Legitimación y Conservación de Datos</h2>
                <p>
                    La base legal para el tratamiento de tus datos es tu consentimiento explícito otorgado al enviar de
                    forma voluntaria nuestros formularios o al aceptar nuestra política de cookies. Los datos se
                    conservarán durante el tiempo estrictamente necesario para cumplir con la finalidad para la que
                    fueron recabados o hasta que solicites su eliminación definitiva.
                </p>
            </section>

            <section class="legal-section">
                <h2>5. Derechos del Usuario (ARCO)</h2>
                <p>
                    Como titular de los datos personales, tienes pleno derecho a ejercer tus derechos de Acceso,
                    Rectificación, Cancelación u Oposición al tratamiento de tu información. Para hacerlos válidos,
                    bastará con enviar una solicitud formal detallando tu requerimiento a través de los medios provistos
                    en nuestra página de Contacto.
                </p>
            </section>

            <section class="legal-section">
                <h2>6. Recursos y Elementos de Terceros</h2>
                <p>
                    Nuestra interfaz incorpora elementos gráficos e imágenes procedentes de bancos de recursos libres
                    como <strong>Pixabay</strong>, operando bajo sus respectivas licencias de propiedad intelectual y
                    exención de derechos.
                </p>
            </section>
        </div>
    </div>
</template>

<script>
export default {
    name: 'PrivacyPolicy'
}
</script>

<style scoped>
@import './legal-styles.css';

.legal-section code {
    background-color: rgba(124, 58, 237, 0.05);
    color: #7c3aed;
    padding: 0.2rem 0.4rem;
    border-radius: 4px;
    font-family: monospace;
    font-size: 0.95rem;
}
</style>