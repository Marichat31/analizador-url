<template>
    <form @submit.prevent="$emit('submit')" class="form-area">
        <div class="textarea-wrapper" :class="{ focused: isFocused }">
            <textarea :value="modelValue" @input="onInput($event)" placeholder="Pega aquí el mensaje sospechoso..."
                rows="7" required :disabled="loading" @focus="isFocused = true" @blur="isFocused = false"></textarea>
            <div class="textarea-footer">
                <span class="char-count" :class="{ warn: modelValue.length > 1800 }">
                    {{ modelValue.length }} / 2000
                </span>
                <button type="button" class="btn-limpiar" @click="$emit('update:modelValue', '')"
                    v-if="modelValue.length > 0">
                    <X :size="13" /> Limpiar
                </button>
            </div>
        </div>

        <button type="submit" :disabled="loading || modelValue.trim().length < 5" class="btn-analizar">
            <span v-if="loading" class="spinner"></span>
            <ScanText v-else :size="17" />
            {{ loading ? 'Analizando...' : 'Escanear mensaje' }}
        </button>
    </form>
</template>

<script setup>
import { ref } from 'vue'
import { X, ScanText } from 'lucide-vue-next'

defineProps({ modelValue: String, loading: Boolean })
const emit = defineEmits(['update:modelValue', 'submit'])

const onInput = (e) => {
    const val = e.target.value
    if (val.length > 2000) {
        e.target.value = val.slice(0, 2000)
        emit('update:modelValue', val.slice(0, 2000))
    } else {
        emit('update:modelValue', val)
    }
}

const isFocused = ref(false)
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');

.form-area {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 28px;
}

.textarea-wrapper {
    background: #111827;
    border: 1px solid #1e293b;
    border-radius: 14px;
    overflow: hidden;
    transition: border-color 0.2s, box-shadow 0.2s;
}

.textarea-wrapper.focused {
    border-color: #38bdf8;
    box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.08);
}

textarea {
    width: 100%;
    background: transparent;
    border: none;
    color: #e2e8f0;
    font-size: 0.95rem;
    font-family: 'DM Sans', sans-serif;
    padding: 16px;
    resize: none;
    outline: none;
    line-height: 1.6;
    box-sizing: border-box;
}

textarea::placeholder {
    color: #334155;
}

.textarea-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 14px;
    border-top: 1px solid #1e293b;
}

.char-count {
    font-size: 0.75rem;
    color: #475569;
}

.char-count.warn {
    color: #f59e0b;
}

.btn-limpiar {
    display: flex;
    align-items: center;
    gap: 4px;
    background: transparent;
    border: none;
    color: #475569;
    font-size: 0.75rem;
    cursor: pointer;
    padding: 4px 8px;
    border-radius: 6px;
    transition: color 0.2s;
    font-family: 'DM Sans', sans-serif;
}

.btn-limpiar:hover {
    color: #94a3b8;
}

.btn-analizar {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background: linear-gradient(135deg, #2563eb, #0ea5e9);
    color: white;
    border: none;
    padding: 13px 28px;
    border-radius: 12px;
    font-size: 0.95rem;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.2s, transform 0.15s;
    font-family: 'DM Sans', sans-serif;
}

.btn-analizar:hover:not(:disabled) {
    opacity: 0.9;
    transform: translateY(-1px);
}

.btn-analizar:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.spinner {
    width: 16px;
    height: 16px;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-top-color: white;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
    flex-shrink: 0;
}

@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}
</style>