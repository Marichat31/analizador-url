<template>
    <div class="recomendacion" :class="riesgo">
        <div class="rec-icono">
            <ShieldX v-if="riesgo === 'alto'" :size="26" stroke-width="1.5" />
            <ShieldAlert v-else-if="riesgo === 'medio'" :size="26" stroke-width="1.5" />
            <ShieldCheck v-else :size="26" stroke-width="1.5" />
        </div>
        <div>
            <strong>¿Qué debes hacer?</strong>
            <p>{{ texto }}</p>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { ShieldX, ShieldAlert, ShieldCheck } from 'lucide-vue-next'

const props = defineProps({ riesgo: String })

const RECOMENDACIONES = {
    alto: 'No hagas clic en ningún enlace, no respondas ni compartas datos. Márcalo como spam y elimínalo inmediatamente.',
    medio: 'No compartas información personal. Verifica directamente con la empresa o persona que supuestamente lo envió antes de actuar.',
    bajo: 'El mensaje parece seguro, pero siempre verifica la identidad del remitente antes de compartir información sensible.',
}

const texto = computed(() => RECOMENDACIONES[props.riesgo])
</script>

<style scoped>
.recomendacion {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    padding: 20px;
    border-radius: 14px;
    font-size: 0.9rem;
    line-height: 1.6;
}

.recomendacion.bajo {
    background: rgba(34, 197, 94, 0.06);
    border: 1px solid rgba(34, 197, 94, 0.2);
    color: #bbf7d0;
}

.recomendacion.medio {
    background: rgba(245, 158, 11, 0.06);
    border: 1px solid rgba(245, 158, 11, 0.2);
    color: #fef3c7;
}

.recomendacion.alto {
    background: rgba(239, 68, 68, 0.06);
    border: 1px solid rgba(239, 68, 68, 0.2);
    color: #fee2e2;
}

.recomendacion.bajo .rec-icono {
    color: #4ade80;
}

.recomendacion.medio .rec-icono {
    color: #fcd34d;
}

.recomendacion.alto .rec-icono {
    color: #f87171;
}

.rec-icono {
    flex-shrink: 0;
    margin-top: 2px;
}

.recomendacion strong {
    display: block;
    margin-bottom: 4px;
    color: #f1f5f9;
}

.recomendacion p {
    margin: 0;
}
</style>