import { createRouter, createWebHistory } from 'vue-router'

// Vistas Principales de la Aplicación
import Home from '../components/Home.vue'
import Blog from '../components/Blog.vue'
import Services from '../components/Services.vue'
import CreatorContent from '../components/CreatorContent.vue'
import Portfolio from '../components/Portfolio.vue'
import Contact from '../components/Contact.vue'
import PostDetail from '../components/PostDetail.vue'

// Componentes de la Carpeta Legal
import PrivacyPolicy from '../components/legal/PrivacyPolicy.vue'
import TermsConditions from '../components/legal/TermsConditions.vue'
import CookiesPolicy from '../components/legal/CookiesPolicy.vue'
import About from '../components/legal/About.vue'

// Nuevos Servicios de HR
import OtherServices from '../components/OtherServices.vue'

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home
    },
    {
        path: '/services',
        name: 'Services',
        component: Services
    },
    {
        path: '/hr-services',
        name: 'OtherServices',
        component: OtherServices
    },
    {
        path: '/blog',
        name: 'Blog',
        component: Blog
    },
    {
        path: '/creator-content',
        name: 'CreatorContent',
        component: CreatorContent
    },
    {
        path: '/portfolio',
        name: 'Portfolio',
        component: Portfolio
    },
    {
        path: '/contact',
        name: 'Contact',
        component: Contact
    },
    {
        path: '/blog/:slug',
        name: 'PostDetail',
        component: PostDetail
    },
    {
        path: '/politica-privacidad',
        name: 'PrivacyPolicy',
        component: PrivacyPolicy
    },
    {
        path: '/terminos-condiciones',
        name: 'TermsConditions',
        component: TermsConditions
    },
    {
        path: '/politica-cookies',
        name: 'CookiesPolicy',
        component: CookiesPolicy
    },
    {
        path: '/about',
        name: 'About',
        component: About
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    // Restablece el scroll al inicio en cada navegación de página
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition
        } else {
            return { top: 0 }
        }
    }
})

export default router