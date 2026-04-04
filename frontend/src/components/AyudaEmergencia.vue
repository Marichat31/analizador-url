<template>
    <div class="emergencia-banner">
        <AlertTriangle :size="20" />
        <div>
            <strong>¿Estás en peligro ahora mismo?</strong>
            <span>Llama al 911 · Policía Cibernética CDMX: 55 5242 5100 ext. 5086</span>
        </div>
    </div>
</template>

<script setup>
import { AlertTriangle } from 'lucide-vue-next'
</script>

<style scoped>
.emergencia-banner {
    display: flex;
    align-items: center;
    gap: 14px;
    background: rgba(239, 68, 68, 0.07);
    border: 1px solid rgba(239, 68, 68, 0.2);
    border-radius: 14px;
    padding: 16px 20px;
    margin-top: 32px;
    font-size: 0.875rem;
}

.emergencia-banner svg {
    flex-shrink: 0;
    color: #f87171;
}

.emergencia-banner div {
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.emergencia-banner strong {
    color: #f1f5f9;
    font-size: 0.9rem;
}

.emergencia-banner span {
    color: #94a3b8;
}
</style>