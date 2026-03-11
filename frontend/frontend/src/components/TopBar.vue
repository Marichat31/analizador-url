<template>
    <header class="topbar">
        <h3>Resumen General</h3>
        <div class="status">
            <span class="badge">{{ currentDate }}</span>

            <span class="badge">Protección Activada</span>
        </div>
    </header>
</template>

<script>
export default {
  computed: {
    currentDate() {
      return new Date().toLocaleDateString('es-ES');
    }
  }
}
</script>

<style scoped>
.topbar {
    height: 70px;
    background: rgba(15, 23, 42, 0.8);
    /* Slate 900 con transparencia */
    backdrop-filter: blur(8px);
    color: white;
    padding: 0 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #1e293b;
    position: sticky;
    top: 0;
    z-index: 10;
}

.badge {
    background: rgba(56, 189, 248, 0.1);
    color: #38bdf8;
    border: 1px solid rgba(56, 189, 248, 0.2);
    padding: 6px 14px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
    margin-right: 8px;
}
</style>