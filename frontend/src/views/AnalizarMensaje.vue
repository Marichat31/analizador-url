<template>
    <section class="msg-container">
        <header class="header">
            <MessageSquareWarning class="header-icon" :size="42" stroke-width="1.5" />
            <h1>Analizar Mensaje</h1>
            <p>Pega cualquier mensaje sospechoso — email, SMS o WhatsApp — y lo escaneamos por ti.</p>
        </header>

        <MensajeForm v-model="mensaje" :loading="loading" @submit="submit" />

        <p v-if="error" class="error-msg">
            <AlertCircle :size="15" /> {{ error }}
        </p>

        <MensajeLoading v-if="loading" :step="loadStep" />

        <transition name="fade-up">
            <div v-if="result && !loading" class="resultado-wrapper">
                <MensajeVeredicto :riesgo="result.riesgo" :puntuacion="result.puntuacion" />
                <MensajeSenales :hallazgos="result.hallazgos" />
                <MensajeUrls :urls-analizadas="result.urlsAnalizadas" :total-urls="result.totalUrls" />
                <MensajeRecomendacion :riesgo="result.riesgo" />

                <button class="btn-nuevo" @click="resetear">
                    <RotateCcw :size="14" /> Analizar otro mensaje
                </button>
            </div>
        </transition>
    </section>
</template>

<script setup>
import { ref } from 'vue'
import { MessageSquareWarning, AlertCircle, RotateCcw } from 'lucide-vue-next'

import MensajeForm from '../components/MensajeForm.vue'
import MensajeLoading from '../components/MensajeLoading.vue'
import MensajeVeredicto from '../components/MensajeVeredicto.vue'
import MensajeSenales from '../components/MensajeSenales.vue'
import MensajeUrls from '../components/MensajeUrls.vue'
import MensajeRecomendacion from '../components/MensajeRecomendacion.vue'

const mensaje = ref('')
const result = ref(null)
const loading = ref(false)
const error = ref(null)
const loadStep = ref(0)

const simularPasos = () => {
    loadStep.value = 1
    setTimeout(() => loadStep.value = 2, 1000)
    setTimeout(() => loadStep.value = 3, 2200)
}

const submit = async () => {
    loading.value = true
    result.value = null
    error.value = null
    loadStep.value = 0
    simularPasos()

    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/analizar/texto`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mensaje: mensaje.value })
        })
        if (!res.ok) {
            try {
                const data = await res.json()
                throw new Error(data.error || 'Error al analizar el mensaje')
            } catch (e) {
                if (e.message !== 'Error al analizar el mensaje') throw e
                throw new Error('Error al analizar el mensaje')
            }
        }
        result.value = await res.json()
    } catch (err) {
        error.value = err.message
    } finally {
        loading.value = false
    }
}

const resetear = () => {
    result.value = null
    mensaje.value = ''
    error.value = null
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');

.msg-container {
    font-family: 'DM Sans', sans-serif;
    max-width: 780px;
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

.error-msg {
    display: flex;
    align-items: center;
    gap: 8px;
    background: rgba(239, 68, 68, 0.1);
    border: 1px solid rgba(239, 68, 68, 0.25);
    color: #fca5a5;
    padding: 12px 16px;
    border-radius: 10px;
    font-size: 0.875rem;
    margin-bottom: 20px;
}

.resultado-wrapper {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.fade-up-enter-active {
    animation: fadeUp 0.45s ease;
}

@keyframes fadeUp {
    from {
        opacity: 0;
        transform: translateY(18px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.btn-nuevo {
    align-self: center;
    display: flex;
    align-items: center;
    gap: 8px;
    background: transparent;
    border: 1px solid #1e293b;
    color: #64748b;
    padding: 10px 24px;
    border-radius: 10px;
    font-size: 0.875rem;
    cursor: pointer;
    transition: all 0.2s;
    font-family: 'DM Sans', sans-serif;
}

.btn-nuevo:hover {
    border-color: #38bdf8;
    color: #38bdf8;
    background: rgba(56, 189, 248, 0.05);
}

@media (max-width: 768px) {
    .msg-container {
        padding: 24px 16px 40px;
    }

    .header h1 {
        font-size: 1.8rem;
    }

    .header p {
        font-size: 0.95rem;
    }

    .btn-nuevo {
        width: 100%;
        justify-content: center;
    }
}

@media (max-width: 480px) {
    .header h1 {
        font-size: 1.6rem;
    }

    .msg-container {
        padding: 20px 12px 32px;
    }
}
</style>