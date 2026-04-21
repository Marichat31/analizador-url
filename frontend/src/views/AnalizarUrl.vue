<template>
	<section class="analizador-container">
		<header class="header">
			<h1>Analizar URL</h1>
			<p>Ingresa un enlace para verificar su nivel de seguridad.</p>
		</header>

		<form @submit.prevent="submit" class="search-box">
			<input v-model="url" type="url" placeholder="https://ejemplo.com/enlace-sospechoso" required />
			<button type="submit" :disabled="loading" class="btn-analizar">
				<span v-if="loading" class="loader"></span>
				{{ loading ? 'Escaneando...' : 'Analizar ahora' }}
			</button>
		</form>

		<p v-if="error" class="error-msg">{{ error }}</p>

		<div v-if="result" class="resultado-wrapper">

			<div class="status-card" :class="result.riesgo">
				<div class="status-icon">
					<span v-if="result.riesgo === 'alto'">🚫</span>
					<span v-else-if="result.riesgo === 'medio'">⚠️</span>
					<span v-else>✅</span>
				</div>
				<div class="status-text">
					<h3>Nivel de Riesgo: {{ result.riesgo.toUpperCase() }}</h3>
					<p>{{ getConsejo(result.riesgo) }}</p>
				</div>
			</div>

			<div class="info-grid">
				<div class="info-item">
					<label>URL Analizada</label>
					<span class="url-text">{{ result.url }}</span>
				</div>
			</div>

			<h3>Reporte Técnico</h3>
			<div class="stats-grid">
				<div v-for="(value, key) in result.estadisticas" :key="key" class="stat-box">
					<span class="stat-value">{{ value }}</span>
					<span class="stat-label">{{ key.replace(/_/g, ' ') }}</span>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup>
import { ref } from 'vue'

const url = ref('')
const result = ref(null)
const loading = ref(false)
const error = ref(null)

const submit = async () => {
	loading.value = true
	result.value = null
	error.value = null

	try {
		const res = await fetch('http://localhost:3000/analizar', {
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
		result.value = data
	} catch (err) {
		error.value = err.message
	} finally {
		loading.value = false
	}
}
const getConsejo = (riesgo) => {
	const mensajes = {
		alto: "¡Peligro! Hemos detectado amenazas graves. No ingreses tus datos en este sitio.",
		medio: "Atención: Este sitio tiene comportamientos sospechosos. Procede con mucha cautela.",
		bajo: "Todo parece estar en orden. No encontramos amenazas evidentes en este enlace."
	}
	return mensajes[riesgo] || "Análisis completado."
}
</script>

<style scoped>
input {
	width: 100%;
	padding: 8px;
	margin: 8px 0;
}

button {
	padding: 8px 12px;
}

.resultado {
	margin-top: 16px;
	background: #0b1220;
	color: #dbeafe;
	padding: 12px;
	border-radius: 6px;
}

.alto {
	color: #ef4444;
}

.medio {
	color: #f59e0b;
}

.bajo {
	color: #22c55e;
}

.error {
	color: #ef4444;
	margin-top: 10px;
}

.analizador-container {
	max-width: 900px;
	margin: 0 auto;
	padding: 20px;
}

/* Buscador */
.search-box {
	display: flex;
	gap: 10px;
	background: #1e293b;
	padding: 10px;
	border-radius: 12px;
	margin-bottom: 30px;
}

.search-box input {
	flex: 1;
	background: transparent;
	border: none;
	color: white;
	outline: none;
	padding: 10px;
}

.btn-analizar {
	background: #2563eb;
	color: white;
	border: none;
	padding: 10px 25px;
	border-radius: 8px;
	font-weight: bold;
	cursor: pointer;
	transition: 0.3s;
}

.btn-analizar:hover {
	background: #3b82f6;
}

/* Tarjeta de Riesgo */
.status-card {
	display: flex;
	align-items: center;
	gap: 20px;
	padding: 25px;
	border-radius: 15px;
	margin-bottom: 20px;
	border-left: 8px solid;
}

.status-card.alto {
	background: #450a0a;
	border-color: #ef4444;
	color: #fecaca;
}

.status-card.medio {
	background: #451a03;
	border-color: #f59e0b;
	color: #ffedd5;
}

.status-card.bajo {
	background: #064e3b;
	border-color: #10b981;
	color: #d1fae5;
}

.status-icon {
	font-size: 2.5rem;
}

/* Grid de estadísticas */
.stats-grid {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
	gap: 15px;
	margin-top: 15px;
}

.stat-box {
	background: #111a36;
	padding: 15px;
	border-radius: 10px;
	text-align: center;
	border: 1px solid #1e293b;
}

.stat-value {
	display: block;
	font-size: 1.5rem;
	font-weight: bold;
	color: #38bdf8;
}

.stat-label {
	font-size: 0.8rem;
	text-transform: uppercase;
	color: #94a3b8;
}
</style>