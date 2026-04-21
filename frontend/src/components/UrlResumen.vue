<template>
    <div class="resumen-grid">
        <div v-for="item in tarjetas" :key="item.key" class="resumen-item" @mouseenter="tooltipActivo = item.key"
            @mouseleave="tooltipActivo = null">
            <div class="resumen-num" :class="item.clase">{{ item.valor }}</div>
            <div class="resumen-label">{{ item.label }}</div>
            <component :is="item.icon" class="resumen-icon-svg" :size="28" />

            <!-- Tooltip -->
            <transition name="tooltip-fade">
                <div v-if="tooltipActivo === item.key" class="tooltip">
                    {{ item.tooltip }}
                </div>
            </transition>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { AlertCircle, AlertTriangle, CheckCircle2, Microscope } from 'lucide-vue-next'

const props = defineProps({
    estadisticas: Object,
    totalMotores: Number
})

const tooltipActivo = ref(null)

const tarjetas = computed(() => [
    {
        key: 'amenaza',
        valor: props.estadisticas?.malicious || 0,
        label: 'Motores detectaron amenaza',
        clase: props.estadisticas?.malicious > 0 ? 'danger' : '',
        icon: AlertCircle,
        tooltip: 'Motores de seguridad que identificaron este enlace como malicioso o phishing activo.'
    },
    {
        key: 'sospechoso',
        valor: props.estadisticas?.suspicious || 0,
        label: 'Comportamiento sospechoso',
        clase: props.estadisticas?.suspicious > 0 ? 'warn' : '',
        icon: AlertTriangle,
        tooltip: 'Motores que detectaron comportamiento inusual, pero sin confirmar que sea malicioso.'
    },
    {
        key: 'seguro',
        valor: props.estadisticas?.harmless || 0,
        label: 'Confirmaron que es seguro',
        clase: 'ok',
        icon: CheckCircle2,
        tooltip: 'Motores que verificaron que el enlace no representa ninguna amenaza conocida.'
    },
    {
        key: 'total',
        valor: props.totalMotores || 0,
        label: 'Motores consultados',
        clase: 'neutral',
        icon: Microscope,
        tooltip: 'Total de motores de seguridad independientes consultados, incluyendo antivirus, bases de datos de phishing y listas negras internacionales.'
    },
])
</script>

<style scoped>
.resumen-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 14px;
}

@media (min-width: 560px) {
    .resumen-grid {
        grid-template-columns: repeat(4, 1fr);
    }
}

.resumen-item {
    background: #0f172a;
    border: 1px solid #1e293b;
    border-radius: 14px;
    padding: 18px 16px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    position: relative;
    overflow: visible;
    cursor: default;
    transition: border-color 0.2s;
}

.resumen-item:hover {
    border-color: #334155;
}

.resumen-num {
    font-size: 2rem;
    font-weight: 700;
    line-height: 1;
    color: #475569;
}

.resumen-num.danger {
    color: #f87171;
}

.resumen-num.warn {
    color: #fcd34d;
}

.resumen-num.ok {
    color: #4ade80;
}

.resumen-num.neutral {
    color: #38bdf8;
}

.resumen-label {
    font-size: 0.78rem;
    color: #64748b;
    line-height: 1.3;
}

.resumen-icon-svg {
    position: absolute;
    bottom: 10px;
    right: 10px;
    opacity: 0.15;
    color: currentColor;
}

/* TOOLTIP */
.tooltip {
    position: absolute;
    bottom: calc(100% + 10px);
    left: 50%;
    transform: translateX(-50%);
    background: #1e293b;
    border: 1px solid #334155;
    color: #cbd5e1;
    font-size: 0.78rem;
    line-height: 1.5;
    padding: 10px 12px;
    border-radius: 10px;
    width: 200px;
    text-align: center;
    z-index: 10;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
    pointer-events: none;
}

.tooltip::after {
    content: '';
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    border: 6px solid transparent;
    border-top-color: #334155;
}

.tooltip-fade-enter-active {
    animation: tooltipIn 0.15s ease;
}

.tooltip-fade-leave-active {
    animation: tooltipIn 0.1s ease reverse;
}

@keyframes tooltipIn {
    from {
        opacity: 0;
        transform: translateX(-50%) translateY(4px);
    }

    to {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
    }
}
</style>