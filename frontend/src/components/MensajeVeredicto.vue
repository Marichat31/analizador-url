<template>
    <div>
        <!-- Tarjeta de veredicto -->
        <div class="veredicto-card" :class="riesgo">
            <div class="veredicto-left">
                <div class="veredicto-icono">
                    <ShieldX v-if="riesgo === 'alto'" :size="46" stroke-width="1.5" />
                    <ShieldAlert v-else-if="riesgo === 'medio'" :size="46" stroke-width="1.5" />
                    <ShieldCheck v-else :size="46" stroke-width="1.5" />
                </div>
                <div>
                    <div class="veredicto-etiqueta">Veredicto del mensaje</div>
                    <div class="veredicto-titulo">{{ titulo }}</div>
                    <div class="veredicto-desc">{{ descripcion }}</div>
                </div>
            </div>
            <div class="riesgo-badge" :class="riesgo">{{ riesgo.toUpperCase() }}</div>
        </div>

        <!-- Medidor -->
        <div class="medidor-section">
            <div class="medidor-header">
                <span>Nivel de amenaza detectado</span>
                <span class="medidor-pct" :class="riesgo">{{ puntuacion }}%</span>
            </div>
            <div class="medidor-track">
                <div class="medidor-fill" :class="riesgo" :style="{ width: puntuacion + '%' }"></div>
                <div class="medidor-marker m25"></div>
                <div class="medidor-marker m50"></div>
                <div class="medidor-marker m75"></div>
            </div>
            <div class="medidor-labels">
                <span>Seguro</span>
                <span>Sospechoso</span>
                <span>Peligroso</span>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { ShieldX, ShieldAlert, ShieldCheck } from 'lucide-vue-next'

const props = defineProps({ riesgo: String, puntuacion: Number })

const TITULOS = { alto: 'Mensaje Peligroso', medio: 'Mensaje Sospechoso', bajo: 'Mensaje Aparentemente Seguro' }
const DESCRIPCIONES = {
    alto: 'Este mensaje contiene múltiples señales claras de phishing o estafa.',
    medio: 'Este mensaje tiene algunas características sospechosas. Procede con cuidado.',
    bajo: 'No encontramos señales evidentes de phishing en este mensaje.',
}

const titulo = computed(() => TITULOS[props.riesgo])
const descripcion = computed(() => DESCRIPCIONES[props.riesgo])
</script>

<style scoped>
.veredicto-card {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 22px 26px;
    border-radius: 16px;
    border-left: 5px solid;
    gap: 16px;
    margin-bottom: 20px;
}

.veredicto-card.bajo {
    background: #052e16;
    border-color: #22c55e;
}

.veredicto-card.medio {
    background: #1c1003;
    border-color: #f59e0b;
}

.veredicto-card.alto {
    background: #1c0505;
    border-color: #ef4444;
}

.veredicto-left {
    display: flex;
    align-items: center;
    gap: 18px;
}

.veredicto-icono {
    flex-shrink: 0;
}

.veredicto-card.bajo .veredicto-icono {
    color: #4ade80;
}

.veredicto-card.medio .veredicto-icono {
    color: #fcd34d;
}

.veredicto-card.alto .veredicto-icono {
    color: #f87171;
}

.veredicto-etiqueta {
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #64748b;
    margin-bottom: 4px;
}

.veredicto-titulo {
    font-size: 1.3rem;
    font-weight: 700;
    color: #f1f5f9;
    margin-bottom: 4px;
}

.veredicto-desc {
    font-size: 0.875rem;
    color: #94a3b8;
    max-width: 380px;
    line-height: 1.5;
}

.riesgo-badge {
    padding: 6px 14px;
    border-radius: 999px;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    white-space: nowrap;
    flex-shrink: 0;
}

.riesgo-badge.bajo {
    background: rgba(34, 197, 94, 0.15);
    color: #4ade80;
}

.riesgo-badge.medio {
    background: rgba(245, 158, 11, 0.15);
    color: #fcd34d;
}

.riesgo-badge.alto {
    background: rgba(239, 68, 68, 0.15);
    color: #f87171;
}

.medidor-section {
    background: #0f172a;
    border: 1px solid #1e293b;
    border-radius: 14px;
    padding: 18px 20px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.medidor-header {
    display: flex;
    justify-content: space-between;
    font-size: 0.85rem;
    color: #94a3b8;
}

.medidor-pct {
    font-weight: 700;
    font-size: 1rem;
}

.medidor-pct.bajo {
    color: #4ade80;
}

.medidor-pct.medio {
    color: #fcd34d;
}

.medidor-pct.alto {
    color: #f87171;
}

.medidor-track {
    height: 10px;
    background: #1e293b;
    border-radius: 999px;
    overflow: visible;
    position: relative;
}

.medidor-fill {
    height: 100%;
    border-radius: 999px;
    transition: width 1s ease;
}

.medidor-fill.bajo {
    background: linear-gradient(90deg, #16a34a, #4ade80);
}

.medidor-fill.medio {
    background: linear-gradient(90deg, #b45309, #fcd34d);
}

.medidor-fill.alto {
    background: linear-gradient(90deg, #991b1b, #f87171);
}

.medidor-marker {
    position: absolute;
    top: -3px;
    width: 2px;
    height: 16px;
    background: #0f172a;
    border-radius: 1px;
}

.m25 {
    left: 25%;
}

.m50 {
    left: 50%;
}

.m75 {
    left: 75%;
}

.medidor-labels {
    display: flex;
    justify-content: space-between;
    font-size: 0.7rem;
    color: #475569;
}
</style>