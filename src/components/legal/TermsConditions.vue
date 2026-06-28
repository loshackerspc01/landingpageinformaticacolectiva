<template>
    <div class="legal-page">
        <div class="legal-container">
            <h1 class="legal-title">Términos y Condiciones</h1>
            <p class="legal-date">Última actualización: Junio 2026</p>

            <section class="legal-section">
                <h2>1. Disposiciones Generales y Aceptación</h2>
                <p>
                    Los presentes Términos y Condiciones regulan el acceso, navegación y uso del sitio web oficial de
                    <strong>Informática Colectiva</strong> (<code>informaticacolectiva.com</code>). Al ingresar e
                    interactuar con nuestra plataforma, adquieres la condición de usuario e implicas la aceptación
                    plena, expresa y sin reservas de todas las cláusulas aquí estipuladas. Si no estás de acuerdo con
                    estos términos, deberás abstenerte de utilizar nuestros servicios y contenidos.
                </p>
            </section>

            <section class="legal-section">
                <h2>2. Condiciones de Uso del Contenido</h2>
                <p>
                    El contenido publicado en este sitio web —incluyendo de manera enunciativa más no limitativa:
                    artículos de blog, tutoriales de optimización, guías técnicas de monetización, análisis de
                    infraestructura, estructuras de código y herramientas de automatización— se proporciona
                    exclusivamente con fines informativos, educativos y de difusión tecnológica.
                </p>
                <p>
                    Queda estrictamente prohibido utilizar los recursos de este sitio para actividades ilícitas,
                    contrarias a la buena fe o que infrinjan los derechos de propiedad intelectual de Informática
                    Colectiva o de terceros.
                </p>
            </section>

            <section class="legal-section">
                <h2>3. Propiedad Intelectual e Industrial</h2>
                <p>
                    Todos los derechos de propiedad industrial e intelectual sobre el diseño de la interfaz, logotipos,
                    textos, combinaciones de colores y desarrollos de software de la plataforma pertenecen de forma
                    exclusiva a Informática Colectiva o se dispone de los derechos comerciales para su explotación.
                </p>
                <p>
                    Las menciones a marcas, tecnologías o productos de terceros (tales como AWS, Google Cloud, Veeam,
                    RedHat o herramientas de analítica y optimización web) se realizan con fines puramente descriptivos
                    e informativos de especialización, reconociendo en todo momento la titularidad de los derechos a
                    favor de sus respectivos propietarios legítimos.
                </p>
            </section>

            <section class="legal-section">
                <h2>4. Exclusión de Responsabilidad técnica</h2>
                <p>
                    Informática Colectiva realiza esfuerzos constantes para garantizar que la información técnica
                    compartida sea precisa, óptima y actualizada; sin embargo, no se garantiza la total ausencia de
                    errores tipográficos u omisiones involuntarias en las guías.
                </p>
                <p>
                    Bajo ninguna circunstancia Informática Colectiva se hará responsable de pérdidas de datos, caídas de
                    producción, penalizaciones en motores de búsqueda o configuraciones erróneas de infraestructura
                    cloud en entornos de terceros derivadas de la implementación práctica de la información o tutoriales
                    aquí publicados. Cada usuario es responsable de probar y validar las arquitecturas en entornos de
                    pruebas antes de moverlas a producción.
                </p>
            </section>

            <section class="legal-section">
                <h2>5. Enlaces Externos (Links)</h2>
                <p>
                    Este sitio web puede contener enlaces o referencias a plataformas y servicios administrados por
                    terceros ajenos a nuestra gestión. Informática Colectiva no ejerce control alguno sobre dichos
                    sitios externos, por lo que declina cualquier responsabilidad sobre sus contenidos, políticas de
                    privacidad o prácticas de uso.
                </p>
            </section>

            <section class="legal-section">
                <h2>6. Modificación de las Condiciones</h2>
                <p>
                    Nos reservamos el derecho de modificar, actualizar o reformar de manera parcial o total estos
                    Términos y Condiciones en cualquier momento con el fin de adaptarnos a cambios legislativos o
                    ajustes operacionales en el despliegue de nuestros servicios. Las modificaciones surtirán efectos de
                    manera inmediata a partir de su publicación oficial en esta misma sección.
                </p>
            </section>
        </div>
    </div>
</template>

<script>
export default {
    name: 'TermsConditions'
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