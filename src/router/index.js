import { createRouter, createWebHistory } from 'vue-router'
import store from '../store'

import JuegosView from '@/views/JuegosView.vue'
import DetalleJuego from '@/views/DetalleJuego.vue'
import PlataformasView from '@/views/PlataformasView.vue'
import GenerosView from '@/views/GenerosView.vue'
import LoginView from '@/views/LoginView.vue'
import RegisterView from '@/views/RegisterView.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            redirect: '/juegos'
        },
        {
            path: '/juegos',
            component: JuegosView
        },
        {
            path: '/juegos/:id',
            component: DetalleJuego
        },
        {
            path: '/plataformas',
            component: PlataformasView,
            meta: { requiresAuth: true, requiresAdmin: true }
        },
        {
            path: '/generos',
            component: GenerosView,
            meta: { requiresAuth: true, requiresAdmin: true }
        },
        {
            path: '/login',
            component: LoginView
        },
        {
            path: '/register',
            component: RegisterView
        }
    ],
})

router.beforeEach((to) => {
    const user = store.state.user
    const rol = store.state.rol

    if (to.meta.requiresAuth && !user) {
        return '/login'
    }

    if (to.meta.requiresAdmin && rol !== 'admin') {
        return '/juegos'
    }
})

export default router