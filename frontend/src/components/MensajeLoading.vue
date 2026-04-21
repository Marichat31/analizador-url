<template>
    <div class="loading-screen">
        <div class="scan-animation">
            <div class="scan-doc">
                <div class="scan-line"></div>
                <div class="doc-line" v-for="i in 6" :key="i"
                    :style="{ width: (55 + Math.random() * 35) + '%', animationDelay: (i * 0.1) + 's' }"></div>
            </div>
        </div>
        <p class="loading-title">Escaneando contenido...</p>
        <div class="loading-steps">
            <div class="step" :class="{ active: step >= 1, done: step > 1 }">
                <span class="step-dot"></span> Buscando patrones de phishing
            </div>
            <div class="step" :class="{ active: step >= 2, done: step > 2 }">
                <span class="step-dot"></span> Verificando URLs encontradas
            </div>
            <div class="step" :class="{ active: step >= 3 }">
                <span class="step-dot"></span> Calculando nivel de riesgo
            </div>
        </div>
        <transition name="fade-up">
            <p v-if="tardando" class="loading-aviso">
                <strong>¡Ya casi!</strong> Estamos consultando múltiples motores de seguridad, no te desesperes 😄
            </p>
        </transition>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

defineProps({ step: Number })

const tardando = ref(false)
let timer = null

onMounted(() => {
    timer = setTimeout(() => { tardando.value = true }, 15000)
})

onUnmounted(() => {
    if (timer) clearTimeout(timer)
})
</script>

<style scoped>
.loading-screen {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 40px 0 28px;
    gap: 24px;
}

.scan-animation {
    width: 80px;
    height: 100px;
    position: relative;
}

.scan-doc {
    width: 80px;
    height: 100px;
    background: #1e293b;
    border-radius: 8px;
    padding: 12px 10px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 7px;
    overflow: hidden;
    position: relative;
}

.scan-line {
    position: absolute;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, #38bdf8, transparent);
    animation: scanMove 1.8s ease-in-out infinite;
    box-shadow: 0 0 8px #38bdf8;
}

@keyframes scanMove {
    0% {
        top: 0;
        opacity: 0;
    }

    10% {
        opacity: 1;
    }

    90% {
        opacity: 1;
    }

    100% {
        top: 100%;
        opacity: 0;
    }
}

.doc-line {
    height: 6px;
    background: #334155;
    border-radius: 3px;
    animation: lineFlash 1.8s ease-in-out infinite;
}

@keyframes lineFlash {

    0%,
    100% {
        background: #334155;
    }

    50% {
        background: #475569;
    }
}

.loading-title {
    font-size: 1rem;
    font-weight: 600;
    color: #94a3b8;
    margin: 0;
}

.loading-steps {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
    max-width: 320px;
}

.step {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 0.85rem;
    color: #334155;
    transition: color 0.3s;
}

.step.active {
    color: #38bdf8;
}

.step.done {
    color: #22c55e;
}

.step-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: currentColor;
    flex-shrink: 0;
}

.loading-aviso {
    background: rgba(56, 189, 248, 0.06);
    border: 1px solid rgba(56, 189, 248, 0.15);
    border-radius: 10px;
    padding: 10px 16px;
    font-size: 0.85rem;
    color: #64748b;
    text-align: center;
    line-height: 1.6;
    margin: 0;
    max-width: 320px;
}

.loading-aviso strong {
    color: #94a3b8;
}

.fade-up-enter-active {
    animation: fadeUp 0.4s ease;
}

@keyframes fadeUp {
    from {
        opacity: 0;
        transform: translateY(10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>