<template>
    <section class="ayuda-container">
        <header class="header">
            <LifeBuoy class="header-icon" :size="42" stroke-width="1.5" />
            <h1>Centro de Ayuda</h1>
            <p>¿Caíste en una estafa o recibiste algo sospechoso? Aquí te decimos qué hacer paso a paso.</p>
        </header>

        <div class="tabs">
            <button v-for="tab in tabs" :key="tab.id" class="tab-btn" :class="{ active: tabActiva === tab.id }"
                @click="tabActiva = tab.id">
                <component :is="tab.icon" :size="16" />
                {{ tab.label }}
            </button>
        </div>

        <AyudaPasos v-if="tabActiva === 'pasos'" />
        <AyudaContactos v-if="tabActiva === 'contactos'" />
        <AyudaPrevencion v-if="tabActiva === 'prevencion'" />

        <AyudaEmergencia />
    </section>
</template>

<script setup>
import { ref } from 'vue'
import { LifeBuoy, ShieldAlert, Phone, Lock } from 'lucide-vue-next'

import AyudaPasos from '../components/AyudaPasos.vue'
import AyudaContactos from '../components/AyudaContactos.vue'
import AyudaPrevencion from '../components/AyudaPrevencion.vue'
import AyudaEmergencia from '../components/AyudaEmergencia.vue'

const tabActiva = ref('pasos')

const tabs = [
    { id: 'pasos', label: '¿Qué hago ahora?', icon: ShieldAlert },
    { id: 'contactos', label: 'Dónde reportar', icon: Phone },
    { id: 'prevencion', label: 'Cómo prevenirlo', icon: Lock },
]
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');

.ayuda-container {
    font-family: 'DM Sans', sans-serif;
    max-width: 860px;
    margin: 0 auto;
    padding: 32px 24px 60px;
    color: #e2e8f0;
}

.header {
    text-align: center;
    margin-bottom: 36px;
}

.header-icon {
    color: #38bdf8;
    margin: 0 auto 14px;
    display: block;
}

.header h1 {
    font-size: 2.2rem;
    font-weight: 700;
    color: #f1f5f9;
    margin: 0 0 10px;
}

.header p {
    color: #94a3b8;
    font-size: 1rem;
}

.tabs {
    display: flex;
    gap: 8px;
    margin-bottom: 28px;
    border-bottom: 1px solid #1e293b;
    flex-wrap: wrap;
}

.tab-btn {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 10px 18px;
    border: none;
    background: transparent;
    color: #64748b;
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    border-bottom: 2px solid transparent;
    margin-bottom: -1px;
    transition: all 0.2s;
    font-family: 'DM Sans', sans-serif;
    border-radius: 0;
}

.tab-btn:hover {
    color: #e2e8f0;
}

.tab-btn.active {
    color: #38bdf8;
    border-bottom-color: #38bdf8;
}
</style>