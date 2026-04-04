<template>
    <div>
        <p class="tab-intro">Hábitos que te protegen de caer en estafas digitales:</p>
        <div class="tips-grid">
            <div v-for="tip in tips" :key="tip.titulo" class="tip-card">
                <div class="tip-icono" :class="tip.color">
                    <component :is="tip.icon" :size="22" stroke-width="1.5" />
                </div>
                <div class="tip-titulo">{{ tip.titulo }}</div>
                <div class="tip-desc">{{ tip.desc }}</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { Lock, Smartphone, Clock, Eye, Wifi, CheckCircle2, UserX, Search } from 'lucide-vue-next'

const tips = [
    { titulo: 'Verifica antes de hacer clic', desc: 'Pasa el cursor sobre cualquier enlace para ver la URL real antes de abrirlo. Si parece sospechoso, no lo abras.', icon: Search, color: 'azul' },
    { titulo: 'Usa contraseñas únicas', desc: 'Nunca uses la misma contraseña en dos sitios. Un gestor de contraseñas como Bitwarden o 1Password te ayuda.', icon: Lock, color: 'verde' },
    { titulo: 'Activa el doble factor', desc: 'La autenticación de dos factores (2FA) protege tu cuenta aunque roben tu contraseña.', icon: Smartphone, color: 'morado' },
    { titulo: 'Desconfía de la urgencia', desc: 'Si un mensaje te presiona a actuar "ahora mismo", es una señal de alarma. Tómate tu tiempo para verificar.', icon: Clock, color: 'naranja' },
    { titulo: 'No compartas datos por mensajes', desc: 'Ningún banco, institución ni empresa legítima te pedirá contraseñas o PIN por WhatsApp, SMS o correo.', icon: Eye, color: 'rojo' },
    { titulo: 'Evita redes WiFi públicas', desc: 'No realices operaciones bancarias en redes públicas. Usa datos móviles o una VPN si es necesario.', icon: Wifi, color: 'amarillo' },
    { titulo: 'Mantén todo actualizado', desc: 'Las actualizaciones de tu sistema y apps corrigen vulnerabilidades que los delincuentes aprovechan.', icon: CheckCircle2, color: 'verde' },
    { titulo: 'Verifica la identidad del remitente', desc: 'Si recibes un mensaje de tu banco o empresa, llama al número oficial para confirmar antes de actuar.', icon: UserX, color: 'azul' },
]
</script>

<style scoped>
.tab-intro {
    color: #64748b;
    font-size: 0.9rem;
    margin-bottom: 20px;
}

.tips-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 14px;
}

.tip-card {
    background: #0f172a;
    border: 1px solid #1e293b;
    border-radius: 14px;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.tip-icono {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.tip-icono.azul {
    background: rgba(56, 189, 248, 0.12);
    color: #38bdf8;
}

.tip-icono.verde {
    background: rgba(34, 197, 94, 0.12);
    color: #4ade80;
}

.tip-icono.rojo {
    background: rgba(239, 68, 68, 0.12);
    color: #f87171;
}

.tip-icono.naranja {
    background: rgba(251, 146, 60, 0.12);
    color: #fb923c;
}

.tip-icono.amarillo {
    background: rgba(234, 179, 8, 0.12);
    color: #facc15;
}

.tip-icono.morado {
    background: rgba(168, 85, 247, 0.12);
    color: #c084fc;
}

.tip-titulo {
    font-size: 0.95rem;
    font-weight: 600;
    color: #e2e8f0;
}

.tip-desc {
    font-size: 0.83rem;
    color: #64748b;
    line-height: 1.55;
}
</style>