<template>
    <div>
        <!-- Señales detectadas -->
        <div v-if="hallazgos.length > 0" class="senales-section">
            <h3 class="section-title">
                <TriangleAlert :size="16" /> Señales detectadas
            </h3>
            <div class="senales-grid">
                <div v-for="h in hallazgos" :key="h.categoria" class="senal-chip" :class="h.categoria">
                    <component :is="iconoHallazgo(h.categoria)" :size="15" />
                    {{ h.descripcion }}
                </div>
            </div>
        </div>

        <!-- Sin señales -->
        <div v-else class="sin-senales">
            <CheckCircle2 :size="18" />
            No se detectaron señales de phishing en el contenido del mensaje.
        </div>

        <!-- Categorías revisadas y limpias (solo si hay hallazgos, para mostrar contraste) -->
        <div v-if="hallazgos.length > 0 && categoriasLimpias.length > 0" class="categorias-limpias">
            <h3 class="section-title limpia">
                <ShieldCheck :size="16" /> Sin señales en estas categorías
            </h3>
            <div class="limpias-grid">
                <div v-for="c in categoriasLimpias" :key="c.categoria" class="limpia-chip">
                    <component :is="c.icono" :size="14" />
                    {{ c.label }}
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import {
    TriangleAlert, CheckCircle2, Clock, KeyRound, Trophy,
    UserX, LinkIcon, AlertCircle, BriefcaseBusiness, Phone, ShieldCheck
} from 'lucide-vue-next'

const props = defineProps({ hallazgos: Array })

// Mapa completo de íconos por categoría
const iconoHallazgo = (categoria) => ({
    urgencia: Clock,
    datos: KeyRound,
    premio: Trophy,
    suplantacion: UserX,
    url_sospechosa: LinkIcon,
    oferta_trabajo: BriefcaseBusiness,   // ← antes faltaba
    contacto: Phone,                      // ← antes faltaba
}[categoria] || AlertCircle)

// Todas las categorías que el sistema revisa
const TODAS_CATEGORIAS = [
    { categoria: 'urgencia', label: 'Urgencia / presión', icono: Clock },
    { categoria: 'datos', label: 'Solicitud de datos', icono: KeyRound },
    { categoria: 'premio', label: 'Premio / recompensa', icono: Trophy },
    { categoria: 'suplantacion', label: 'Suplantación de identidad', icono: UserX },
    { categoria: 'oferta_trabajo', label: 'Oferta de trabajo falsa', icono: BriefcaseBusiness },
    { categoria: 'contacto', label: 'Contacto sospechoso', icono: Phone },
    { categoria: 'url_sospechosa', label: 'URLs sospechosas', icono: LinkIcon },
]

// Categorías que no tuvieron hallazgo (para mostrar que sí fueron revisadas)
import { computed } from 'vue'
const categoriasLimpias = computed(() => {
    const detectadas = new Set(props.hallazgos.map(h => h.categoria))
    return TODAS_CATEGORIAS.filter(c => !detectadas.has(c.categoria))
})
</script>

<style scoped>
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

.section-title.limpia {
    color: #4ade80;
    opacity: 0.6;
}

.senales-section {
    background: #0f172a;
    border: 1px solid #1e293b;
    border-radius: 14px;
    padding: 18px 20px;
}

.senales-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}

.senal-chip {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 8px 14px;
    border-radius: 999px;
    font-size: 0.82rem;
    font-weight: 500;
    border: 1px solid;
}

.senal-chip.urgencia {
    background: rgba(239, 68, 68, 0.08);
    border-color: rgba(239, 68, 68, 0.25);
    color: #fca5a5;
}

.senal-chip.datos {
    background: rgba(168, 85, 247, 0.08);
    border-color: rgba(168, 85, 247, 0.25);
    color: #d8b4fe;
}

.senal-chip.premio {
    background: rgba(245, 158, 11, 0.08);
    border-color: rgba(245, 158, 11, 0.25);
    color: #fde68a;
}

.senal-chip.suplantacion {
    background: rgba(239, 68, 68, 0.08);
    border-color: rgba(239, 68, 68, 0.25);
    color: #fca5a5;
}

.senal-chip.url_sospechosa {
    background: rgba(251, 146, 60, 0.08);
    border-color: rgba(251, 146, 60, 0.25);
    color: #fdba74;
}

.senal-chip.oferta_trabajo {
    background: rgba(234, 179, 8, 0.08);
    border-color: rgba(234, 179, 8, 0.25);
    color: #fef08a;
}

.senal-chip.contacto {
    background: rgba(20, 184, 166, 0.08);
    border-color: rgba(20, 184, 166, 0.25);
    color: #99f6e4;
}

.sin-senales {
    display: flex;
    align-items: center;
    gap: 10px;
    background: rgba(34, 197, 94, 0.06);
    border: 1px solid rgba(34, 197, 94, 0.2);
    color: #86efac;
    padding: 14px 18px;
    border-radius: 12px;
    font-size: 0.875rem;
}

/* Categorías limpias */
.categorias-limpias {
    background: #0a1120;
    border: 1px solid #1e293b;
    border-radius: 14px;
    padding: 14px 20px;
    margin-top: 12px;
}

.limpias-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.limpia-chip {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 5px 12px;
    border-radius: 999px;
    font-size: 0.78rem;
    font-weight: 500;
    background: rgba(34, 197, 94, 0.05);
    border: 1px solid rgba(34, 197, 94, 0.12);
    color: #4ade80;
    opacity: 0.6;
}
</style>