<template>
	<section class="analizador-container">
		<header class="header">
			<Search class="header-icon-svg" :size="40" stroke-width="1.5" />
			<h1>Verificar Enlace</h1>
			<p>Pega cualquier enlace sospechoso y lo analizamos por ti en segundos.</p>
		</header>

		<form @submit.prevent="submit" class="search-box">
			<Link class="search-prefix-svg" :size="18" />
			<input v-model="url" type="url" placeholder="https://enlace-sospechoso.com" required :disabled="loading" />
			<button type="submit" :disabled="loading" class="btn-analizar">
				<span v-if="loading" class="spinner"></span>
				<span v-else>Analizar</span>
			</button>
		</form>

		<p v-if="error" class="error-msg">
			<AlertCircle :size="16" style="display:inline;vertical-align:-3px;margin-right:6px" />{{ error }}
		</p>

		<!-- PANTALLA DE CARGA -->
		<div v-if="loading" class="loading-screen">
			<div class="radar">
				<div class="radar-ring r1"></div>
				<div class="radar-ring r2"></div>
				<div class="radar-ring r3"></div>
				<div class="radar-dot"></div>
				<div class="radar-sweep"></div>
			</div>
			<p class="loading-title">Escaneando enlace...</p>
			<div class="loading-steps">
				<div class="step" :class="{ active: loadStep >= 1, done: loadStep > 1 }">
					<span class="step-dot"></span> Enviando a motores de análisis
				</div>
				<div class="step" :class="{ active: loadStep >= 2, done: loadStep > 2 }">
					<span class="step-dot"></span> Consultando bases de datos de amenazas
				</div>
				<div class="step" :class="{ active: loadStep >= 3 }">
					<span class="step-dot"></span> Generando veredicto
				</div>
			</div>
			<transition name="fade-up">
				<p v-if="tardando" class="loading-aviso">
					<strong>¡Ya casi!</strong> Estamos consultando múltiples motores de seguridad, no te desesperes 😄
				</p>
			</transition>
		</div>

		<!-- RESULTADO -->
		<transition name="fade-up">
			<div v-if="result && !loading" class="resultado-wrapper">

				<!-- Veredicto principal -->
				<div class="veredicto-card" :class="result.riesgo">
					<div class="veredicto-left">
						<div class="veredicto-icono">
							<XCircle v-if="result.riesgo === 'alto'" :size="44" stroke-width="1.5" />
							<AlertTriangle v-else-if="result.riesgo === 'medio'" :size="44" stroke-width="1.5" />
							<ShieldCheck v-else :size="44" stroke-width="1.5" />
						</div>
						<div>
							<div class="veredicto-etiqueta">Veredicto</div>
							<div class="veredicto-titulo">{{ tituloRiesgo(result.riesgo) }}</div>
							<div class="veredicto-desc">{{ getConsejo(result.riesgo) }}</div>
						</div>
					</div>
					<div class="veredicto-badge" :class="result.riesgo">
						{{ result.riesgo.toUpperCase() }}
					</div>
				</div>

				<!-- URL analizada -->
				<div class="url-analizada">
					<span class="url-label">Enlace analizado</span>
					<span class="url-valor">{{ result.url }}</span>
				</div>

				<!-- Resumen visual -->
				<div class="resumen-grid">
					<div class="resumen-item amenaza">
						<div class="resumen-num" :class="{ danger: result.estadisticas.malicious > 0 }">
							{{ result.estadisticas.malicious }}
						</div>
						<div class="resumen-label">Motores detectaron amenaza</div>
						<AlertCircle class="resumen-icon-svg" :size="28" />
					</div>

					<div class="resumen-item sospechoso">
						<div class="resumen-num" :class="{ warn: result.estadisticas.suspicious > 0 }">
							{{ result.estadisticas.suspicious }}
						</div>
						<div class="resumen-label">Comportamiento sospechoso</div>
						<AlertTriangle class="resumen-icon-svg" :size="28" />
					</div>

					<div class="resumen-item seguro">
						<div class="resumen-num ok">{{ result.estadisticas.harmless }}</div>
						<div class="resumen-label">Confirmaron que es seguro</div>
						<CheckCircle2 class="resumen-icon-svg" :size="28" />
					</div>

					<div class="resumen-item total">
						<div class="resumen-num neutral">
							{{ totalMotores }}
						</div>
						<div class="resumen-label">Motores de análisis consultados</div>
						<Microscope class="resumen-icon-svg" :size="28" />
					</div>
				</div>

				<!-- Barra de confianza -->
				<div class="confianza-section">
					<div class="confianza-header">
						<span>Motores que lo consideran seguro (de los que emitieron veredicto)</span>
						<span class="confianza-pct">{{ porcentajeSeguro }}%</span>
					</div>
					<div class="barra-track">
						<div class="barra-fill" :style="{ width: porcentajeSeguro + '%' }" :class="result.riesgo"></div>
					</div>
					<div class="barra-etiquetas">
						<span>Peligroso</span>
						<span>Sospechoso</span>
						<span>Seguro</span>
					</div>
					<p v-if="porcentajeSeguro === 0" class="barra-sin-datos">
						Ningún motor confirmó que sea seguro
					</p>
				</div>

				<!-- Recomendación final -->
				<div class="recomendacion" :class="result.riesgo">
					<span class="rec-icono">
						<XCircle v-if="result.riesgo === 'alto'" :size="28" stroke-width="1.5" />
						<AlertTriangle v-else-if="result.riesgo === 'medio'" :size="28" stroke-width="1.5" />
						<ShieldCheck v-else :size="28" stroke-width="1.5" />
					</span>
					<div>
						<strong>¿Qué debes hacer?</strong>
						<p>{{ recomendacion(result.riesgo) }}</p>
					</div>
				</div>

				<!-- Botón para nuevo análisis -->
				<button class="btn-nuevo" @click="resetear">
					<RotateCcw :size="15" /> Analizar otro enlace
				</button>

			</div>
		</transition>
	</section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ShieldAlert, ShieldCheck, ShieldQuestion, Link, AlertTriangle, Search, AlertCircle, CheckCircle2, Microscope, RotateCcw, XCircle } from 'lucide-vue-next'

const url = ref('')
const result = ref(null)
const loading = ref(false)
const error = ref(null)
const loadStep = ref(0)

const totalMotores = computed(() => {
	if (!result.value) return 0
	const s = result.value.estadisticas
	return (s.malicious || 0) + (s.suspicious || 0) + (s.harmless || 0) + (s.undetected || 0)
})

const totalConVeredicto = computed(() => {
	if (!result.value) return 0
	const s = result.value.estadisticas
	return (s.malicious || 0) + (s.suspicious || 0) + (s.harmless || 0)
})

const porcentajeSeguro = computed(() => {
	if (!result.value || totalConVeredicto.value === 0) return 0
	const seguros = result.value.estadisticas.harmless || 0
	return Math.round((seguros / totalConVeredicto.value) * 100)
})

const tardando = ref(false)
let tardandoTimer = null

const simularPasos = () => {
	loadStep.value = 1
	setTimeout(() => loadStep.value = 2, 1200)
	setTimeout(() => loadStep.value = 3, 2400)
}

const submit = async () => {
	loading.value = true
	result.value = null
	error.value = null
	loadStep.value = 0
	simularPasos()
	tardando.value = false
	tardandoTimer = setTimeout(() => { tardando.value = true }, 15000)

	try {
		const res = await fetch(`${import.meta.env.VITE_API_URL}/analizar`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ url: url.value })
		})

		if (!res.ok) {
			try {
				const data = await res.json()
				throw new Error(data.error || 'Error al analizar la URL')
			} catch (e) {
				if (e.message !== 'Error al analizar la URL') throw e
				throw new Error('Error al analizar la URL')
			}
		}

		const data = await res.json()

		console.log('STATS RAW:', data.estadisticas, '| RIESGO BACKEND:', data.riesgo)

		const s = data.estadisticas
		const malicious = s.malicious || 0
		const suspicious = s.suspicious || 0
		const harmless = s.harmless || 0
		const undetected = s.undetected || 0
		const total = malicious + suspicious + harmless + undetected
		const pctMalicious = total > 0 ? malicious / total : 0
		const pctSuspicious = total > 0 ? suspicious / total : 0

		if (pctMalicious >= 0.10 || malicious >= 5) {
			data.riesgo = 'alto'
		} else if (pctMalicious >= 0.03 || malicious >= 3 || pctSuspicious >= 0.10 || suspicious >= 5) {
			data.riesgo = 'medio'
		} else {
			data.riesgo = 'bajo'
		}

		result.value = data
	} catch (err) {
		error.value = err.message
	} finally {
		loading.value = false
		tardando.value = false
		if (tardandoTimer) clearTimeout(tardandoTimer)
	}
}

const resetear = () => {
	result.value = null
	url.value = ''
	error.value = null
}

const tituloRiesgo = (r) => ({
	alto: 'Enlace Peligroso',
	medio: 'Enlace Sospechoso',
	bajo: 'Enlace Seguro'
}[r] || 'Análisis completado')

const getConsejo = (r) => ({
	alto: 'Varios motores de seguridad detectaron amenazas activas en este enlace.',
	medio: 'Este enlace tiene comportamientos inusuales que podrían representar un riesgo.',
	bajo: 'No encontramos amenazas conocidas. Este enlace parece ser seguro.'
}[r] || '')

const recomendacion = (r) => ({
	alto: 'No abras este enlace bajo ninguna circunstancia. Si lo recibiste por mensaje, repórtalo como phishing y borra el mensaje.',
	medio: 'Evita ingresar datos personales o contraseñas en este sitio. Procede con extrema cautela y verifica la fuente.',
	bajo: 'Puedes visitar este enlace con confianza. Sin embargo, siempre mantén precaución y no compartas información sensible en sitios desconocidos.'
}[r] || '')
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=swap');

.analizador-container {
	font-family: 'DM Sans', sans-serif;
	max-width: 780px;
	margin: 0 auto;
	padding: 32px 24px 60px;
	color: #e2e8f0;
}

.header {
	text-align: center;
	margin-bottom: 36px;
}

.header-icon {
	font-size: 2.8rem;
	margin-bottom: 12px;
}

.header h1 {
	font-size: 2.2rem;
	font-weight: 700;
	color: #f1f5f9;
	margin: 0 0 10px;
}

.header p {
	color: #94a3b8;
	font-size: 1rem;
}

.search-box {
	display: flex;
	align-items: center;
	gap: 10px;
	background: #111827;
	border: 1px solid #1e293b;
	padding: 10px 14px;
	border-radius: 14px;
	margin-bottom: 28px;
	transition: border-color 0.2s;
}

.search-box:focus-within {
	border-color: #38bdf8;
	box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.08);
}

.search-prefix {
	font-size: 1.1rem;
	flex-shrink: 0;
}

.search-box input {
	flex: 1;
	background: transparent;
	border: none;
	color: #e2e8f0;
	font-size: 0.95rem;
	outline: none;
	font-family: 'JetBrains Mono', monospace;
}

.search-box input::placeholder {
	color: #475569;
}

.btn-analizar {
	background: linear-gradient(135deg, #2563eb, #0ea5e9);
	color: white;
	border: none;
	padding: 10px 22px;
	border-radius: 10px;
	font-size: 0.9rem;
	font-weight: 600;
	cursor: pointer;
	display: flex;
	align-items: center;
	gap: 8px;
	white-space: nowrap;
	transition: opacity 0.2s, transform 0.15s;
}

.btn-analizar:hover:not(:disabled) {
	opacity: 0.9;
	transform: translateY(-1px);
}

.btn-analizar:disabled {
	opacity: 0.6;
	cursor: not-allowed;
}

.spinner {
	width: 16px;
	height: 16px;
	border: 2px solid rgba(255, 255, 255, 0.3);
	border-top-color: white;
	border-radius: 50%;
	animation: spin 0.7s linear infinite;
}

@keyframes spin {
	to {
		transform: rotate(360deg);
	}
}

.error-msg {
	background: rgba(239, 68, 68, 0.1);
	border: 1px solid rgba(239, 68, 68, 0.3);
	color: #fca5a5;
	padding: 12px 16px;
	border-radius: 10px;
	font-size: 0.9rem;
	margin-bottom: 20px;
}

.loading-screen {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 48px 0 32px;
	gap: 28px;
}

.radar {
	position: relative;
	width: 120px;
	height: 120px;
}

.radar-ring {
	position: absolute;
	border-radius: 50%;
	border: 1px solid rgba(56, 189, 248, 0.25);
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
}

.r1 {
	width: 120px;
	height: 120px;
}

.r2 {
	width: 80px;
	height: 80px;
}

.r3 {
	width: 40px;
	height: 40px;
}

.radar-dot {
	position: absolute;
	width: 8px;
	height: 8px;
	background: #38bdf8;
	border-radius: 50%;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	box-shadow: 0 0 10px #38bdf8;
}

.radar-sweep {
	position: absolute;
	width: 60px;
	height: 60px;
	top: 50%;
	left: 50%;
	transform-origin: 0 0;
	background: conic-gradient(from 0deg, transparent 270deg, rgba(56, 189, 248, 0.4) 360deg);
	border-radius: 0 60px 60px 0;
	animation: sweep 2s linear infinite;
}

@keyframes sweep {
	to {
		transform: rotate(360deg);
	}
}

.loading-title {
	font-size: 1.1rem;
	font-weight: 600;
	color: #94a3b8;
	margin: 0;
}

.loading-steps {
	display: flex;
	flex-direction: column;
	gap: 10px;
	width: 100%;
	max-width: 340px;
}

.step {
	display: flex;
	align-items: center;
	gap: 10px;
	font-size: 0.85rem;
	color: #475569;
	transition: color 0.3s;
}

.step.active {
	color: #38bdf8;
}

.step.done {
	color: #22c55e;
}

.step-dot {
	width: 8px;
	height: 8px;
	border-radius: 50%;
	background: currentColor;
	flex-shrink: 0;
	transition: background 0.3s;
}

.loading-aviso {
	background: rgba(56, 189, 248, 0.06);
	border: 1px solid rgba(56, 189, 248, 0.15);
	border-radius: 10px;
	padding: 10px 16px;
	font-size: 0.82rem;
	color: #64748b;
	text-align: center;
	line-height: 1.6;
	max-width: 340px;
	margin: 0;
}

.resultado-wrapper {
	display: flex;
	flex-direction: column;
	gap: 20px;
}

.fade-up-enter-active {
	animation: fadeUp 0.5s ease;
}

@keyframes fadeUp {
	from {
		opacity: 0;
		transform: translateY(20px);
	}

	to {
		opacity: 1;
		transform: translateY(0);
	}
}

.veredicto-card {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 24px 28px;
	border-radius: 16px;
	border-left: 5px solid;
	gap: 16px;
}

.veredicto-card.bajo {
	background: #052e16;
	border-color: #22c55e;
}

.veredicto-card.medio {
	background: #1c0a00;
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
	font-size: 2.4rem;
	flex-shrink: 0;
}

.veredicto-card.alto .veredicto-icono {
	color: #f87171;
}

.veredicto-card.medio .veredicto-icono {
	color: #fcd34d;
}

.veredicto-card.bajo .veredicto-icono {
	color: #4ade80;
}

.veredicto-etiqueta {
	font-size: 0.75rem;
	text-transform: uppercase;
	letter-spacing: 0.08em;
	color: #64748b;
	margin-bottom: 4px;
}

.veredicto-titulo {
	font-size: 1.35rem;
	font-weight: 700;
	color: #f1f5f9;
	margin-bottom: 4px;
}

.veredicto-desc {
	font-size: 0.875rem;
	color: #94a3b8;
	max-width: 420px;
	line-height: 1.5;
}

.veredicto-badge {
	padding: 6px 16px;
	border-radius: 999px;
	font-size: 0.75rem;
	font-weight: 700;
	letter-spacing: 0.1em;
	white-space: nowrap;
	flex-shrink: 0;
}

.veredicto-badge.bajo {
	background: rgba(34, 197, 94, 0.15);
	color: #4ade80;
}

.veredicto-badge.medio {
	background: rgba(245, 158, 11, 0.15);
	color: #fcd34d;
}

.veredicto-badge.alto {
	background: rgba(239, 68, 68, 0.15);
	color: #f87171;
}

.url-analizada {
	background: #0f172a;
	border: 1px solid #1e293b;
	border-radius: 12px;
	padding: 14px 18px;
	display: flex;
	flex-direction: column;
	gap: 4px;
}

.url-label {
	font-size: 0.72rem;
	text-transform: uppercase;
	letter-spacing: 0.08em;
	color: #475569;
}

.url-valor {
	font-family: 'JetBrains Mono', monospace;
	font-size: 0.85rem;
	color: #38bdf8;
	word-break: break-all;
}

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
	overflow: hidden;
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

.rec-icono {
	flex-shrink: 0;
	margin-top: 2px;
}

.recomendacion.alto .rec-icono {
	color: #f87171;
}

.recomendacion.medio .rec-icono {
	color: #fcd34d;
}

.recomendacion.bajo .rec-icono {
	color: #4ade80;
}

.recomendacion strong {
	display: block;
	margin-bottom: 4px;
	color: #f1f5f9;
}

.recomendacion p {
	margin: 0;
}

.btn-nuevo {
	align-self: center;
	display: flex;
	align-items: center;
	gap: 8px;
	background: transparent;
	border: 1px solid #1e293b;
	color: #64748b;
	padding: 10px 24px;
	border-radius: 10px;
	font-size: 0.875rem;
	cursor: pointer;
	transition: all 0.2s;
	font-family: 'DM Sans', sans-serif;
}

.btn-nuevo:hover {
	border-color: #38bdf8;
	color: #38bdf8;
	background: rgba(56, 189, 248, 0.05);
}

.header-icon-svg {
	color: #38bdf8;
	margin-bottom: 12px;
	display: block;
	margin-left: auto;
	margin-right: auto;
}

.search-prefix-svg {
	color: #475569;
	flex-shrink: 0;
}
</style>