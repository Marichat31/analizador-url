import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from '../views/DashboardView.vue'
import AnalizarUrl from '../views/AnalizarUrl.vue'
import AnalizarMensaje from '../views/AnalizarMensaje.vue'

const routes = [
    {
        path: '/',
        name: 'home',
        component: DashboardView
    },
    {
        path: '/analizar',
        name: 'analizar',
        component: AnalizarUrl
    },
    {
        path: '/mensaje',
        name: 'mensaje',
        component: AnalizarMensaje
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
