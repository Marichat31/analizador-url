<script setup>
import Sidebar from '../components/Sidebar.vue'
import TopBar from '../components/TopBar.vue'
</script>

<template>
    <div class="layout">
        <Sidebar />

        <div class="main">
            <TopBar />
            <div class="content">
                <router-view />
            </div>
        </div>
    </div>
</template>

<style>
.layout {
    display: flex;
    min-height: 100vh;
    background: #0b1220;
    /* Fondo general oscuro */
    color: white;
}

.main {
    flex: 1;
    display: flex;
    flex-direction: column;
    background: #0f1623;
    /* Fondo ligeramente diferente al sidebar */
    transition: padding-left 0.3s ease;
}

@media (min-width: 769px) {
    .main {
        padding-left: 260px;
        /* Ancho exacto del sidebar */
    }
}

/* Mobile / tablet adjustments */
@media (max-width: 768px) {
    .layout {
        flex-direction: column;
    }

    .main {
        padding-left: 0;
    }

    /* ensure content uses full width and small padding */
    .content {
        padding: 16px 24px;
    }
}

.content {
    padding: 32px;
    max-width: 1200px;
    margin: 0 auto;
    width: 100%;
}
</style>
