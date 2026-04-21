<template>
    <div class="confianza-section">
        <div class="confianza-header">
            <span>Motores que lo consideran seguro (de los que emitieron veredicto)</span>
            <span class="confianza-pct">{{ porcentaje }}%</span>
        </div>
        <div class="barra-track">
            <div class="barra-fill" :style="{ width: porcentaje + '%' }" :class="riesgo"></div>
        </div>
        <div class="barra-etiquetas">
            <span>Peligroso</span>
            <span>Sospechoso</span>
            <span>Seguro</span>
        </div>
        <p v-if="porcentaje === 0" class="barra-sin-datos">
            Ningún motor confirmó que sea seguro
        </p>
    </div>
</template>

<script setup>
defineProps({ porcentaje: Number, riesgo: String })
</script>

<style scoped>
.confianza-section {
    background: #0f172a;
    border: 1px solid #1e293b;
    border-radius: 14px;
    padding: 18px 20px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.confianza-header {
    display: flex;
    justify-content: space-between;
    font-size: 0.85rem;
    color: #94a3b8;
}

.confianza-pct {
    font-weight: 700;
    color: #e2e8f0;
}

.barra-track {
    height: 8px;
    background: #1e293b;
    border-radius: 999px;
    overflow: hidden;
}

.barra-fill {
    height: 100%;
    border-radius: 999px;
    transition: width 1s ease;
}

.barra-fill.bajo {
    background: linear-gradient(90deg, #16a34a, #4ade80);
}

.barra-fill.medio {
    background: linear-gradient(90deg, #b45309, #fcd34d);
}

.barra-fill.alto {
    background: linear-gradient(90deg, #991b1b, #f87171);
}

.barra-etiquetas {
    display: flex;
    justify-content: space-between;
    font-size: 0.7rem;
    color: #475569;
    padding: 0 2px;
}

.barra-sin-datos {
    font-size: 0.75rem;
    color: #475569;
    text-align: center;
    margin: 0;
}
</style>