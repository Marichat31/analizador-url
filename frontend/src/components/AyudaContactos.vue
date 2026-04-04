<template>
    <div>
        <p class="tab-intro">Organismos oficiales en México donde puedes reportar y pedir ayuda:</p>
        <div class="contactos-grid">
            <div v-for="c in contactos" :key="c.nombre" class="contacto-card">
                <div class="contacto-header">
                    <div class="contacto-icono" :class="c.color">
                        <component :is="c.icon" :size="22" stroke-width="1.5" />
                    </div>
                    <div>
                        <div class="contacto-nombre">{{ c.nombre }}</div>
                        <div class="contacto-desc">{{ c.descripcion }}</div>
                    </div>
                </div>
                <div class="contacto-datos">
                    <div v-if="c.telefono" class="dato">
                        <Phone :size="13" /><span>{{ c.telefono }}</span>
                    </div>
                    <div v-if="c.email" class="dato">
                        <Mail :size="13" /><span>{{ c.email }}</span>
                    </div>
                    <div v-if="c.horario" class="dato">
                        <Clock :size="13" /><span>{{ c.horario }}</span>
                    </div>
                </div>
                <a v-if="c.web" :href="c.web" target="_blank" class="contacto-link">
                    Ir al sitio oficial
                    <ExternalLink :size="12" />
                </a>
            </div>
        </div>
    </div>
</template>

<script setup>
import { Phone, Mail, Clock, ExternalLink, ShieldAlert, CreditCard, BellRing } from 'lucide-vue-next'

const contactos = [
    {
        nombre: 'Policía Cibernética CDMX',
        descripcion: 'Reporta fraudes, phishing y delitos cibernéticos',
        telefono: '55 5242 5100 ext. 5086',
        email: 'policia.cibernetica@ssc.cdmx.gob.mx',
        horario: '24 horas, 365 días',
        web: 'https://www.ssc.cdmx.gob.mx/organizacion-policial/subsecretaria-de-inteligencia-e-investigacion-policial/policia-cibernetica',
        icon: ShieldAlert, color: 'azul',
    },
    {
        nombre: 'Policía Cibernética Nacional',
        descripcion: 'Línea nacional para ciberdelitos',
        telefono: '088',
        email: 'cert-mx@sspc.gob.mx',
        horario: '24 horas, 365 días',
        web: 'https://www.gob.mx/gncertmx',
        icon: Phone, color: 'azul',
    },
    {
        nombre: 'CONDUSEF',
        descripcion: 'Fraudes bancarios y financieros',
        telefono: '800 999 80 80',
        horario: 'Lunes a viernes 8am - 8pm',
        web: 'https://www.gob.mx/condusef',
        icon: CreditCard, color: 'verde',
    },
    {
        nombre: 'Emergencias',
        descripcion: 'Si hay peligro físico o urgencia',
        telefono: '911',
        horario: '24 horas, 365 días',
        icon: BellRing, color: 'rojo',
    },
]
</script>

<style scoped>
.tab-intro {
    color: #64748b;
    font-size: 0.9rem;
    margin-bottom: 20px;
}

.contactos-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 16px;
}

.contacto-card {
    background: #0f172a;
    border: 1px solid #1e293b;
    border-radius: 14px;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.contacto-header {
    display: flex;
    align-items: flex-start;
    gap: 14px;
}

.contacto-icono {
    width: 42px;
    height: 42px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.contacto-icono.azul {
    background: rgba(56, 189, 248, 0.12);
    color: #38bdf8;
}

.contacto-icono.verde {
    background: rgba(34, 197, 94, 0.12);
    color: #4ade80;
}

.contacto-icono.rojo {
    background: rgba(239, 68, 68, 0.12);
    color: #f87171;
}

.contacto-nombre {
    font-size: 1rem;
    font-weight: 600;
    color: #f1f5f9;
    margin-bottom: 3px;
}

.contacto-desc {
    font-size: 0.8rem;
    color: #64748b;
}

.contacto-datos {
    display: flex;
    flex-direction: column;
    gap: 7px;
}

.dato {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.85rem;
    color: #94a3b8;
}

.dato svg {
    color: #475569;
    flex-shrink: 0;
}

.contacto-link {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.8rem;
    color: #38bdf8;
    text-decoration: none;
    border-top: 1px solid #1e293b;
    padding-top: 12px;
    transition: opacity 0.2s;
}

.contacto-link:hover {
    opacity: 0.75;
}
</style>