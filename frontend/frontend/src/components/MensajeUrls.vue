<template>
    <div>
        <div v-if="urlsAnalizadas && urlsAnalizadas.length > 0" class="urls-section">
            <h3 class="section-title">
                <Link :size="16" /> URLs encontradas en el mensaje
            </h3>
            <div class="urls-lista">
                <div v-for="u in urlsAnalizadas" :key="u.url" class="url-row" :class="u.veredicto">
                    <div class="url-row-left">
                        <ShieldX v-if="u.veredicto === 'peligrosa'" :size="16" class="url-icon" />
                        <ShieldAlert v-else-if="u.veredicto === 'sospechosa'" :size="16" class="url-icon" />
                        <ShieldCheck v-else :size="16" class="url-icon" />
                        <span class="url-text">{{ u.url }}</span>
                    </div>
                    <span class="url-badge" :class="u.veredicto">
                        {{ etiquetaUrl(u.veredicto) }}
                    </span>
                </div>
            </div>
        </div>

        <div v-else-if="totalUrls === 0" class="sin-urls">
            <Link :size="15" /> No se encontraron URLs en el mensaje.
        </div>
    </div>
</template>

<script setup>
import { Link, ShieldX, ShieldAlert, ShieldCheck } from 'lucide-vue-next'

defineProps({ urlsAnalizadas: Array, totalUrls: Number })

const etiquetaUrl = (v) => ({
    peligrosa: 'Peligrosa',
    sospechosa: 'Sospechosa',
    segura: 'Segura',
    error: 'Sin verificar',
}[v] || v)
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500&display=swap');

.section-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #64748b;
    margin: 0 0 12px;
    font-weight: 600;
}

.urls-section {
    background: #0f172a;
    border: 1px solid #1e293b;
    border-radius: 14px;
    padding: 18px 20px;
}

.urls-lista {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.url-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 10px 14px;
    border-radius: 10px;
    border: 1px solid;
}

.url-row.peligrosa {
    background: rgba(239, 68, 68, 0.06);
    border-color: rgba(239, 68, 68, 0.2);
}

.url-row.sospechosa {
    background: rgba(245, 158, 11, 0.06);
    border-color: rgba(245, 158, 11, 0.2);
}

.url-row.segura {
    background: rgba(34, 197, 94, 0.06);
    border-color: rgba(34, 197, 94, 0.2);
}

.url-row.error {
    background: rgba(100, 116, 139, 0.06);
    border-color: rgba(100, 116, 139, 0.2);
}

.url-row-left {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
}

.url-icon {
    flex-shrink: 0;
}

.url-row.peligrosa .url-icon {
    color: #f87171;
}

.url-row.sospechosa .url-icon {
    color: #fcd34d;
}

.url-row.segura .url-icon {
    color: #4ade80;
}

.url-row.error .url-icon {
    color: #64748b;
}

.url-text {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.78rem;
    color: #94a3b8;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.url-badge {
    padding: 3px 10px;
    border-radius: 999px;
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    white-space: nowrap;
    flex-shrink: 0;
}

.url-badge.peligrosa {
    background: rgba(239, 68, 68, 0.15);
    color: #f87171;
}

.url-badge.sospechosa {
    background: rgba(245, 158, 11, 0.15);
    color: #fcd34d;
}

.url-badge.segura {
    background: rgba(34, 197, 94, 0.15);
    color: #4ade80;
}

.url-badge.error {
    background: rgba(100, 116, 139, 0.15);
    color: #94a3b8;
}

.sin-urls {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #475569;
    font-size: 0.85rem;
}
</style>