<template>
    <section>
        <h1>Analizar Mensaje</h1>
        <form @submit.prevent="submit">
            <textarea v-model="message" rows="6" placeholder="Pega aquí el mensaje..." required></textarea>
            <button type="submit">Analizar</button>
        </form>

        <div v-if="loading">Analizando...</div>
        <pre v-if="result">{{ result }}</pre>
    </section>
</template>

<script setup>
import { ref } from 'vue'

const message = ref('')
const result = ref(null)
const loading = ref(false)

const submit = async () => {
    loading.value = true
    result.value = null
    try {
        const res = await fetch('/analizar-mensaje', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: message.value })
        })
        const data = await res.json()
        result.value = data
    } catch (err) {
        result.value = { error: err.message }
    } finally {
        loading.value = false
    }
}
</script>

<style scoped>
textarea {
    width: 100%;
    padding: 8px;
    margin: 8px 0
}

button {
    padding: 8px 12px
}

pre {
    background: #0b1220;
    color: #dbeafe;
    padding: 12px
}
</style>