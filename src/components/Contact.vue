<template>
    <div class="contact-page">
        <section class="contact-hero">
            <div class="hero-content">
                <span class="badge-tech">// CONTACTO</span>
                <h1 class="contact-title">Iniciemos la Conversación</h1>
                <p class="contact-subtitle">
                    Integramos tecnología y talento. Cuéntanos sobre los desafíos de tu startup y diseñemos una solución
                    a tu medida.
                </p>
            </div>
            <div class="animated-bg">
                <div class="blob blob-1"></div>
                <div class="blob blob-2"></div>
            </div>
        </section>

        <section class="contact-section">
            <div class="contact-container">
                <div class="contact-form-card">
                    <form @submit.prevent="handleSubmit">
                        <div class="form-grid">
                            <div class="form-group">
                                <label for="name">Nombre Completo</label>
                                <input type="text" id="name" v-model="form.name" placeholder="Ej. Sergio Romo"
                                    required />
                            </div>
                            <div class="form-group">
                                <label for="email">Correo Corporativo</label>
                                <input type="email" id="email" v-model="form.email" placeholder="sergio@tu-startup.com"
                                    required />
                            </div>
                        </div>

                        <div class="form-grid">
                            <div class="form-group">
                                <label for="company">Empresa / Startup</label>
                                <input type="text" id="company" v-model="form.company"
                                    placeholder="Nombre de tu empresa" required />
                            </div>
                            <div class="form-group">
                                <label for="service-type">Servicio de Interés</label>
                                <select id="service-type" v-model="form.tech" required>
                                    <option value="" disabled selected>Selecciona una opción</option>
                                    <optgroup label="Infraestructura">
                                        <option value="cloud">Arquitectura Cloud (AWS/GCP)</option>
                                        <option value="backup">Veeam Backup & Resiliencia</option>
                                        <option value="linux">RedHat Enterprise Linux</option>
                                    </optgroup>
                                    <optgroup label="Capital Humano">
                                        <option value="recruiting">Reclutamiento 4.0</option>
                                        <option value="hr-consulting">Consultoría Legal HR</option>
                                        <option value="agile">Agilidad (KPIs / OKRs)</option>
                                    </optgroup>
                                </select>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="message">Cuéntanos sobre tu proyecto</label>
                            <textarea id="message" v-model="form.message" rows="5"
                                placeholder="Describe brevemente tus necesidades actuales..." required></textarea>
                        </div>

                        <button type="submit" class="btn btn-submit" :disabled="isSubmitting">
                            {{ isSubmitting ? 'Enviando...' : 'Enviar Mensaje' }}
                            <svg v-if="!isSubmitting" xmlns="http://www.w3.org/2000/svg" class="btn-icon" fill="none"
                                viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </button>
                    </form>
                </div>

                <div class="contact-info-panel">
                    <div class="info-card">
                        <div class="info-icon">⚡</div>
                        <div class="info-text">
                            <h3>Soluciones Integrales</h3>
                            <p>Infraestructura cloud combinada con una gestión de talento ágil.</p>
                        </div>
                    </div>
                    <div class="info-card">
                        <div class="info-icon">🚀</div>
                        <div class="info-text">
                            <h3>Respuesta Ágil</h3>
                            <p>Analizamos tu requerimiento y te contactamos en menos de 24 horas.</p>
                        </div>
                    </div>
                    <div class="info-card">
                        <div class="info-icon">📧</div>
                        <div class="info-text">
                            <h3>Contacto Directo</h3>
                            <p>contacto@informaticacolectiva.com</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({ name: '', email: '', company: '', tech: '', message: '' })
const isSubmitting = ref(false)

const handleSubmit = async () => {
    isSubmitting.value = true
    try {
        const response = await fetch('https://formspree.io/f/xdarzvvw', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                Nombre: form.value.name,
                Email: form.value.email,
                Empresa: form.value.company,
                Servicio: form.value.tech,
                Mensaje: form.value.message
            })
        })

        if (response.ok) {
            alert('¡Mensaje enviado con éxito!')
            form.value = { name: '', email: '', company: '', tech: '', message: '' }
        } else {
            alert('Hubo un error al enviar.')
        }
    } catch (err) {
        alert('Error de conexión.')
    } finally {
        isSubmitting.value = false
    }
}
</script>

<script>
export default { name: 'ContactForm' }
</script>

<style scoped>
/* Tus estilos originales se mantienen intactos */
:root {
    --primary: #00d4ff;
    --secondary: #0f172a;
    --accent: #7c3aed;
    --text-dark: #1e293b;
    --text-muted: #64748b;
    --card-bg: rgba(124, 58, 237, 0.04);
    --border-light: rgba(51, 65, 85, 0.06);
}

.contact-page {
    width: 100%;
    background-color: #ffffff;
    min-height: 100vh;
    font-family: system-ui, -apple-system, sans-serif;
}

.contact-hero {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    overflow: hidden;
    padding: 8rem 2rem 3rem 2rem;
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

.contact-title {
    font-size: 3rem;
    font-weight: 800;
    line-height: 1.2;
    margin: 0 auto 1.5rem auto;
    color: var(--text-dark);
    max-width: 800px;
}

.contact-subtitle {
    font-size: 1.15rem;
    color: var(--text-muted);
    margin: 0 auto;
    line-height: 1.6;
    max-width: 600px;
}

.animated-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1;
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

.contact-section {
    max-width: 1200px;
    margin: 0 auto 6rem auto;
    padding: 0 2rem;
    position: relative;
    z-index: 10;
}

.contact-container {
    display: grid;
    grid-template-columns: 1.7fr 1fr;
    gap: 3rem;
    align-items: start;
}

.contact-form-card {
    background: var(--card-bg);
    border: 1px solid var(--border-light);
    padding: 3rem;
    border-radius: 20px;
}

.form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
}

.form-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
}

label {
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--text-dark);
    letter-spacing: 0.03em;
}

input,
select,
textarea {
    background: #ffffff;
    border: 1px solid rgba(51, 65, 85, 0.12);
    padding: 0.85rem 1rem;
    border-radius: 10px;
    font-size: 0.95rem;
    color: var(--text-dark);
    outline: none;
    transition: all 0.25s ease;
    font-family: inherit;
}

input:focus,
select:focus,
textarea:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
}

.btn-submit {
    background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
    color: #0f172a;
    padding: 1rem 2.5rem;
    border-radius: 50px;
    font-weight: 700;
    border: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    transition: all 0.3s ease;
    box-shadow: 0 8px 25px rgba(124, 58, 237, 0.15);
    margin-top: 0.5rem;
}

.btn-submit:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}

.btn-icon {
    width: 1.1rem;
    height: 1.1rem;
    transition: transform 0.25s ease;
}

.info-card {
    background: var(--card-bg);
    border: 1px solid var(--border-light);
    padding: 2rem;
    border-radius: 16px;
    display: flex;
    gap: 1.25rem;
    align-items: flex-start;
    margin-bottom: 1.5rem;
}

@media (max-width: 968px) {
    .contact-container {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 768px) {
    .contact-title {
        font-size: 2.2rem;
    }

    .form-grid {
        grid-template-columns: 1fr;
    }
}
</style>