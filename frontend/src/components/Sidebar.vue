<template>
    <button class="mobile-toggle" @click="isOpen = !isOpen">
        <Menu v-if="!isOpen" />
        <X v-else />
    </button>

    <div v-if="isOpen" class="sidebar-overlay" @click="isOpen = false"></div>

    <aside :class="['sidebar', { 'is-open': isOpen }]">
        <div class="sidebar-header">
            <div class="logo-container">
                <div class="logo-icon">
                    <Activity :size="20" stroke-width="3" />
                </div>
                <div class="logo-text-container">
                    <span class="logo-text">NetGuard<span class="dot"></span></span>
                    <span class="logo-subtext">Protección inteligente</span>
                </div>
            </div>
        </div>

        <nav class="sidebar-nav">
            <router-link to="/" class="nav-item" @click="isOpen = false">
                <Home :size="20" class="icon" />
                <span>Inicio</span>
            </router-link>

            <router-link to="/analizar" class="nav-item" @click="isOpen = false">
                <Search :size="20" class="icon" />
                <span>Analizar URL</span>
            </router-link>

            <router-link to="/mensaje" class="nav-item" @click="isOpen = false">
                <MessageSquareWarning :size="20" class="icon" />
                <span>Analizar Mensaje</span>
            </router-link>

            <router-link to="/ayuda" class="nav-item" @click="isOpen = false">
                <LifeBuoy :size="20" class="icon" />
                <span>Centro de Ayuda</span>
            </router-link>
        </nav>

        <div class="sidebar-footer">
            <div class="status-card">
                <div class="status-indicator">
                    <span class="pulse-dot"></span>
                    <span class="status-text">Sistema Activo</span>
                </div>
                <p class="status-subtext">v 1.0.2</p>
            </div>
        </div>
    </aside>
</template>

<script setup>
import { ref } from 'vue';
import { Home, Search, History, Activity, Menu, X, MessageSquareWarning, LifeBuoy } from 'lucide-vue-next';

const isOpen = ref(false);
</script>

<style scoped>
/* Variables de Color */
:root {
    --bg-sidebar: #0f172a;
    /* Slate 900 */
    --border-color: #1e293b;
    --text-muted: #94a3b8;
    --accent-color: #38bdf8;
    /* Cian neón */
    --accent-bg: rgba(37, 99, 235, 0.1);
    /* Blue 600/10 */
}

.sidebar {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    width: 260px;
    background: var(--bg-sidebar);
    border-right: 2px solid var(--accent-color);
    display: flex;
    flex-direction: column;
    transition: transform 0.3s ease;
    z-index: 1000;
    box-shadow: 2px 0 15px rgba(56, 189, 248, 0.1);
}

/* Header & Logo */
.sidebar-header {
    padding: 32px 24px;
}

.logo-container {
    display: flex;
    align-items: center;
    gap: 12px;
}

.logo-icon {
    width: 36px;
    height: 36px;
    background: linear-gradient(135deg, #2563eb, #06b6d4);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    box-shadow: 0 4px 12px rgba(6, 182, 212, 0.3);
}

.logo-text {
    font-size: 1.25rem;
    font-weight: 700;
    color: white;
    letter-spacing: -0.5px;
}

.logo-text .dot {
    color: var(--accent-color);
}

.logo-text-container {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.logo-subtext {
    font-size: 0.75rem;
    color: var(--text-muted);
    font-weight: 500;
}

/* Navegación */
.sidebar-nav {
    flex: 1;
    padding: 0 16px;
}

.nav-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    color: var(--text-muted);
    text-decoration: none;
    border-radius: 12px;
    margin-bottom: 4px;
    transition: all 0.2s ease;
}

.nav-item:hover {
    background: rgba(255, 255, 255, 0.03);
    color: white;
}

/* Estado Activo con Efecto Glow */
.nav-item.router-link-active {
    background: var(--accent-bg);
    color: var(--accent-color);
    box-shadow: inset 0 0 10px rgba(56, 189, 248, 0.05);
    font-weight: 500;
}

.nav-item.router-link-active .icon {
    filter: drop-shadow(0 0 5px var(--accent-color));
}

/* Footer & Status Card */
.sidebar-footer {
    padding: 20px;
    border-top: 1px solid var(--border-color);
}

.status-card {
    background: #1e293b;
    padding: 12px;
    border-radius: 12px;
}

.status-indicator {
    display: flex;
    align-items: center;
    gap: 8px;
}

.pulse-dot {
    width: 8px;
    height: 8px;
    background: #22c55e;
    border-radius: 50%;
    box-shadow: 0 0 8px #22c55e;
    animation: pulse 2s infinite;
}

.status-text {
    font-size: 0.85rem;
    color: #f8fafc;
}

.status-subtext {
    font-size: 0.7rem;
    color: var(--text-muted);
    margin-top: 4px;
    margin-left: 16px;
}

/* Mobile Responsiveness */
.mobile-toggle {
    display: none;
    position: fixed;
    top: 16px;
    left: 16px;
    z-index: 1100;
    background: var(--bg-sidebar);
    border: 1px solid var(--border-color);
    color: white;
    padding: 8px;
    border-radius: 8px;
    cursor: pointer;
}

@keyframes pulse {
    0% {
        opacity: 1;
    }

    50% {
        opacity: 0.5;
    }

    100% {
        opacity: 1;
    }
}

@media (max-width: 768px) {
    .sidebar {
        transform: translateX(-100%);
    }

    .sidebar.is-open {
        transform: translateX(0);
    }

    .mobile-toggle {
        display: block;
    }

    .sidebar-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(4px);
        z-index: 999;
    }
}

/* Ajuste para el contenido principal (si lo tienes) */
@media (min-width: 769px) {
    body {
        padding-left: 260px;
    }
}
</style>