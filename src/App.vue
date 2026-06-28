<template>
  <div id="app" class="app-layout">
    <header class="main-header">
      <div class="header-container">
        <router-link to="/" class="logo-container">
          <img alt="Informática Colectiva Logo" src="./assets/logo-ic.png" class="brand-logo">
          <span class="logo-text">Informática<span>Colectiva</span></span>
        </router-link>

        <button class="hamburger-btn" @click="menuOpen = !menuOpen" aria-label="Menu">
          <div class="bar"></div>
          <div class="bar"></div>
          <div class="bar"></div>
        </button>

        <nav :class="['nav-menu', { 'nav-open': menuOpen }]">
          <router-link to="/" class="nav-link" active-class="active-link" exact
            @click="menuOpen = false">Inicio</router-link>
          <router-link to="/blog" class="nav-link" active-class="active-link"
            @click="menuOpen = false">Blog</router-link>
          <router-link to="/services" class="nav-link" active-class="active-link"
            @click="menuOpen = false">Servicios</router-link>
          <router-link to="/hr-services" class="nav-link" active-class="active-link"
            @click="menuOpen = false">Consultoría HR</router-link>
          <router-link to="/creator-content" class="nav-link" active-class="active-link"
            @click="menuOpen = false">Creadores</router-link>
          <router-link to="/portfolio" class="nav-link" active-class="active-link"
            @click="menuOpen = false">Portafolio</router-link>
          <router-link to="/contact" class="btn-nav" active-class="active-btn" @click="menuOpen = false">Iniciar
            Conversación</router-link>
        </nav>
      </div>
    </header>

    <main class="main-content">
      <router-view />
    </main>

    <footer class="site-footer">
      <div class="footer-grid-container">
        <div class="footer-column">
          <h3 class="footer-title">Secciones</h3>
          <ul class="footer-links">
            <li><router-link to="/">Inicio</router-link></li>
            <li><router-link to="/blog">Blog</router-link></li>
            <li><router-link to="/services">Servicios</router-link></li>
            <li><router-link to="/hr-services">Consultoría HR</router-link></li>
            <li><router-link to="/creator-content">Creadores</router-link></li>
            <li><router-link to="/portfolio">Portafolio</router-link></li>
            <li><router-link to="/contact">Iniciar Conversación</router-link></li>
          </ul>
        </div>
        <div class="footer-column text-center">
          <h3 class="footer-title">Derechos</h3>
          <p class="footer-text">© 2026 Todos los derechos reservados. Espacio dedicado al análisis, difusión y
            optimización de tecnologías, optimización web y soluciones de infraestructura cloud.</p>
          <p class="brand-signature">InformáticaColectiva</p>
        </div>
        <div class="footer-column">
          <h3 class="footer-title">LEGAL</h3>
          <ul class="footer-links">
            <li><a href="/sitemap.xml" target="_blank">Mapa de sitio</a></li>
            <li><router-link to="/politica-privacidad">Política de privacidad</router-link></li>
            <li><router-link to="/politica-cookies">Política de cookies</router-link></li>
            <li><router-link to="/terminos-condiciones">Términos y condiciones</router-link></li>
            <li><router-link to="/about">Sobre mí</router-link></li>
            <li><router-link to="/contact">Contacto</router-link></li>
          </ul>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return { menuOpen: false }
  }
}
</script>

<style>
/* Reset básico */
:root {
  --primary: #00d4ff;
  --secondary: #0f172a;
  --accent: #7c3aed;
  --text-dark: #1e293b;
  --text-muted: #64748b;
  --card-bg: rgba(124, 58, 237, 0.04);
  --border-light: rgba(51, 65, 85, 0.06);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: system-ui, -apple-system, sans-serif;
}

.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex: 1;
  padding-top: 80px;
}

/* Header */
.main-header {
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-light);
}

.header-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo-container {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
}

.brand-logo {
  height: 40px;
}

.logo-text {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--secondary);
}

.logo-text span {
  color: var(--accent);
}

/* Menú */
.nav-menu {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.nav-link {
  text-decoration: none;
  color: var(--text-muted);
  font-weight: 600;
  font-size: 0.95rem;
}

.active-link {
  color: var(--accent);
}

.btn-nav {
  text-decoration: none;
  background: var(--card-bg);
  color: var(--accent);
  padding: 0.6rem 1.3rem;
  border-radius: 50px;
  font-weight: 700;
  border: 1px solid rgba(124, 58, 237, 0.15);
}

/* Hamburguesa */
.hamburger-btn {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
}

.bar {
  width: 25px;
  height: 3px;
  background: var(--secondary);
  border-radius: 2px;
}

/* Footer */
.site-footer {
  background-color: #1e293b;
  padding: 4rem 2rem;
  color: #fff;
  width: 100%;
  margin-top: auto;
}

.footer-grid-container {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1.3fr 1fr;
  gap: 3rem;
}

.footer-title {
  font-size: 1.35rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
}

.footer-links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.footer-links li a {
  color: #94a3b8;
  text-decoration: none;
  font-size: 0.95rem;
}

.footer-text {
  font-size: 0.95rem;
  line-height: 1.6;
  color: #94a3b8;
  max-width: 360px;
}

/* Responsive */
@media (max-width: 992px) {
  .hamburger-btn {
    display: flex;
  }

  .nav-menu {
    display: none;
    position: absolute;
    top: 75px;
    left: 0;
    width: 100%;
    background: #fff;
    flex-direction: column;
    padding: 2rem;
    gap: 1.5rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }

  .nav-menu.nav-open {
    display: flex;
    z-index: 1000;
  }
}

@media (max-width: 768px) {
  .footer-grid-container {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
  }

  .footer-column {
    align-items: center;
  }
}
</style>