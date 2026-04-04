<template>
    <div>
        <p class="tab-intro">Selecciona la situación que más se acerca a lo que viviste:</p>
        <div class="situaciones">
            <div v-for="s in situaciones" :key="s.id" class="situacion-card" :class="{ expanded: abierta === s.id }"
                @click="abierta = abierta === s.id ? null : s.id">
                <div class="situacion-header">
                    <div class="situacion-left">
                        <div class="situacion-icono" :class="s.color">
                            <component :is="s.icon" :size="20" stroke-width="1.5" />
                        </div>
                        <span class="situacion-titulo">{{ s.titulo }}</span>
                    </div>
                    <ChevronDown class="chevron" :class="{ rotated: abierta === s.id }" :size="18" />
                </div>

                <div v-if="abierta === s.id" class="situacion-pasos">
                    <div v-for="(paso, i) in s.pasos" :key="i" class="paso">
                        <div class="paso-num">{{ i + 1 }}</div>
                        <p>{{ paso }}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { ChevronDown, LinkIcon, KeyRound, CreditCard, UserX, Building2, TriangleAlert } from 'lucide-vue-next'

const abierta = ref(null)

const situaciones = [
    {
        id: 'link',
        titulo: 'Hice clic en un enlace sospechoso',
        icon: LinkIcon, color: 'naranja',
        pasos: [
            'No ingreses ningún dato en el sitio al que te llevó el enlace.',
            'Cierra el navegador inmediatamente.',
            'Si usaste tu teléfono, activa el modo avión por unos minutos.',
            'Cambia las contraseñas de tus cuentas importantes desde otro dispositivo.',
            'Activa la autenticación de dos factores en tus cuentas.',
            'Escanea tu dispositivo con un antivirus actualizado.',
            'Si el enlace llegó por WhatsApp o SMS, bloquea y reporta al remitente.',
        ]
    },
    {
        id: 'datos',
        titulo: 'Compartí mis datos personales o contraseña',
        icon: KeyRound, color: 'rojo',
        pasos: [
            'Cambia tu contraseña inmediatamente desde un dispositivo seguro.',
            'Si usaste la misma contraseña en otros servicios, cámbialas todas.',
            'Activa la autenticación de dos factores en todas tus cuentas.',
            'Revisa los accesos recientes a tus cuentas (correo, redes sociales, banco).',
            'Si compartiste datos bancarios, llama a tu banco de inmediato para bloquear.',
            'Reporta el incidente a la Policía Cibernética.',
        ]
    },
    {
        id: 'banco',
        titulo: 'Me robaron dinero o hicieron cargos no reconocidos',
        icon: CreditCard, color: 'rojo',
        pasos: [
            'Llama a tu banco inmediatamente al número que viene en tu tarjeta para bloquearla.',
            'Solicita el reporte de operaciones no reconocidas y pide un folio.',
            'Acude a la sucursal más cercana para presentar la aclaración formalmente.',
            'Reporta el fraude a la CONDUSEF al 800 999 80 80.',
            'Guarda todos los comprobantes, capturas y mensajes relacionados.',
            'Presenta una denuncia ante la Fiscalía General de Justicia.',
        ]
    },
    {
        id: 'identidad',
        titulo: 'Alguien está suplantando mi identidad',
        icon: UserX, color: 'morado',
        pasos: [
            'Documenta todo: guarda capturas de pantalla como evidencia.',
            'Reporta el perfil o cuenta falsa directamente en la plataforma.',
            'Avisa a tus contactos para que no caigan en el engaño.',
            'Cambia las contraseñas de todas tus cuentas.',
            'Presenta una denuncia ante la Fiscalía o el Ministerio Público.',
            'Reporta el caso a la Policía Cibernética con todas las evidencias.',
        ]
    },
    {
        id: 'trabajo',
        titulo: 'Caí en una oferta de trabajo falsa',
        icon: Building2, color: 'amarillo',
        pasos: [
            'No envíes más dinero ni documentos personales.',
            'Si ya enviaste dinero, contacta a tu banco para intentar revertir la transferencia.',
            'Bloquea a los contactos involucrados en la estafa.',
            'Guarda todos los mensajes y comprobantes como evidencia.',
            'Reporta la oferta falsa en la plataforma donde la encontraste.',
            'Presenta una denuncia ante la Policía Cibernética o la Fiscalía.',
        ]
    },
    {
        id: 'extorsion',
        titulo: 'Estoy siendo extorsionado o amenazado',
        icon: TriangleAlert, color: 'rojo',
        pasos: [
            'No cedas a las demandas ni pagues nada — el pago rara vez detiene al extorsionador.',
            'No borres los mensajes, son evidencia importante.',
            'Bloquea al contacto después de haber guardado las evidencias.',
            'Llama al 911 si sientes que hay un peligro físico.',
            'Contacta a la Policía Cibernética al 55 5242 5100 ext. 5086.',
            'Presenta una denuncia formal ante la Fiscalía General de Justicia.',
        ]
    },
]
</script>

<style scoped>
.tab-intro {
    color: #64748b;
    font-size: 0.9rem;
    margin-bottom: 20px;
}

.situaciones {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.situacion-card {
    background: #0f172a;
    border: 1px solid #1e293b;
    border-radius: 14px;
    overflow: hidden;
    cursor: pointer;
    transition: border-color 0.2s;
}

.situacion-card:hover {
    border-color: #334155;
}

.situacion-card.expanded {
    border-color: #38bdf8;
}

.situacion-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
}

.situacion-left {
    display: flex;
    align-items: center;
    gap: 14px;
}

.situacion-icono {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.situacion-icono.rojo {
    background: rgba(239, 68, 68, 0.12);
    color: #f87171;
}

.situacion-icono.naranja {
    background: rgba(251, 146, 60, 0.12);
    color: #fb923c;
}

.situacion-icono.amarillo {
    background: rgba(234, 179, 8, 0.12);
    color: #facc15;
}

.situacion-icono.morado {
    background: rgba(168, 85, 247, 0.12);
    color: #c084fc;
}

.situacion-titulo {
    font-size: 0.95rem;
    font-weight: 500;
    color: #e2e8f0;
}

.chevron {
    color: #475569;
    transition: transform 0.25s;
    flex-shrink: 0;
}

.chevron.rotated {
    transform: rotate(180deg);
}

.situacion-pasos {
    padding: 4px 20px 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    border-top: 1px solid #1e293b;
    margin-top: 4px;
}

.paso {
    display: flex;
    gap: 14px;
    align-items: flex-start;
    padding-top: 12px;
}

.paso-num {
    width: 24px;
    height: 24px;
    background: rgba(56, 189, 248, 0.12);
    color: #38bdf8;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
    font-weight: 700;
    flex-shrink: 0;
}

.paso p {
    margin: 0;
    font-size: 0.875rem;
    color: #94a3b8;
    line-height: 1.6;
    padding-top: 2px;
}
</style>