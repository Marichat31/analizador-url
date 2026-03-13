<template>
    <div class="dashboard-container">
        <section class="hero-section">
            <div class="hero-content">
                <h1>Bienvenido a <span class="brand-aqua">NetGuard</span></h1>
                <p>
                    Tu centro de seguridad inteligente. Detecta enlaces maliciosos e intentos
                    de phishing en segundos utilizando nuestra tecnología de análisis en tiempo real.
                </p>
            </div>
        </section>

        <section class="bottom-container">
            <div class="phishing-info">
                <h3>🛡️ Protección contra Phishing</h3>
                <p>
                    NetGuard analiza URLs utilizando múltiples motores de seguridad
                    para detectar amenazas, phishing y contenido malicioso en tiempo real.
                </p>

                <div class="how-it-works">
                    <h4>¿Cómo funciona?</h4>
                    <ul>
                        <li>🔎 Recibe la URL ingresada por el usuario</li>
                        <li>⚙️ Consulta motores de análisis externos</li>
                        <li>📊 Evalúa resultados (harmless, suspicious, malicious)</li>
                        <li>🧠 Genera un veredicto de riesgo en segundos</li>
                    </ul>
                </div>
            </div>
            <div class="news-card">
                <div class="news-card-header">
                    <div class="title">
                        <h4>Analiza una URL ahora</h4>
                        <span class="badge">Gratis</span>
                    </div>
                    <div class="icon" aria-hidden="true">🔗</div>
                </div>

                <div class="news-card-body">
                    <p>
                        Verifica si un enlace es seguro antes de hacer clic. Obtén
                        un veredicto en segundos y protege a tus usuarios.
                    </p>
                </div>

                <div class="news-card-footer">
                    <span class="url">ingresaunaUrl.com</span>
                    <router-link :to="{ name: 'analizar' }" class="analyze-btn">Comenzar análisis</router-link>
                </div>
            </div>
        </section>
    </div>
</template>

<style scoped>
.dashboard-container {
    width: 100%;
}

.hero-section {
    flex: 2;
    display: flex;
    align-items: center;
    padding: 0 60px;
    background: radial-gradient(circle at center, #172554 0%, #020617 100%);
    border-radius: 12px;
    overflow: hidden;
    margin: 20px 40px;
    box-shadow: 0 10px 30px rgba(2, 6, 23, 0.6);
}

.hero-content h1 {
    font-size: 3.5rem;
    font-weight: 700;
    color: white;
    margin-bottom: 20px;
}

.brand-aqua {
    color: #2dd4bf;
    text-shadow: 0 0 20px rgba(45, 212, 191, 0.14);
}

.hero-content p {
    color: #e2e8f0;
    font-size: 1.25rem;
    line-height: 1.6;
    max-width: 650px;
}

.bottom-container {
    flex: 1;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    padding: 40px 60px;
    gap: 24px;
}

.phishing-info h3 {
    color: #e2e8f0;
    font-size: 1.4rem;
    margin-bottom: 12px;
}

.phishing-info p {
    color: #94a3b8;
    font-size: 1rem;
    max-width: 520px;
    margin-bottom: 20px;
}

.how-it-works h4 {
    color: #2dd4bf;
    font-size: 1rem;
    margin-bottom: 10px;
}

.how-it-works ul {
    list-style: none;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.how-it-works li {
    color: #cbd5e1;
    font-size: 0.95rem
}

/* News card modernizada */
.news-card {
    background: linear-gradient(145deg, #0b1220, #10213a);
    width: 320px;
    max-width: 40vw;
    min-width: 260px;
    padding: 18px 20px;
    border-radius: 12px;
    box-shadow: 0 12px 30px rgba(2, 6, 23, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.02);
    display: flex;
    flex-direction: column;
    gap: 12px;
    color: #e2e8f0;
    transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.news-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 18px 40px rgba(2, 6, 23, 0.65)
}

.news-card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px
}

.news-card-header .title {
    display: flex;
    align-items: center;
    gap: 10px
}

.news-card-header h4 {
    margin: 0;
    font-size: 1.05rem;
    font-weight: 600;
    color: #e6eef8
}

.badge {
    background: rgba(45, 212, 191, 0.12);
    color: #2dd4bf;
    padding: 4px 8px;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 700
}

.icon {
    font-size: 1.35rem;
    opacity: 0.95
}

.news-card-body p {
    margin: 0;
    color: #bfcfe0;
    font-size: 0.95rem;
    line-height: 1.45
}

.news-card-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px
}

.news-card-footer .url {
    color: #94a3b8;
    font-size: 0.9rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 160px
}

.analyze-btn {
    background: linear-gradient(90deg, #2dd4bf, #14b8a6);
    color: #021018;
    border: none;
    padding: 8px 12px;
    border-radius: 8px;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 6px 18px rgba(20, 184, 166, 0.12);
    transition: transform 0.12s ease, box-shadow 0.12s ease;
}

.analyze-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 22px rgba(20, 184, 166, 0.16)
}

.url,
.engines {
    color: #94a3b8
}

.risk.low {
    color: #22c55e
}

.risk.medium {
    color: #facc15
}

.risk.high {
    color: #ef4444
}

@media (max-width: 900px) {
    .bottom-container {
        flex-direction: column;
        align-items: flex-start
    }

    .news-card {
        width: 100%;
        max-width: 520px
    }
}

@media (max-width: 640px) {
    .hero-section {
        flex-direction: column;
        padding: 20px;
        margin: 10px 20px;
        text-align: center;
    }

    .hero-content h1 {
        font-size: 2.5rem;
    }

    .hero-content p {
        font-size: 1rem;
        max-width: 100%;
    }

    .bottom-container {
        padding: 20px 30px;
        gap: 16px;
    }

    .phishing-info,
    .news-card {
        width: 100%;
    }
}

@media (max-width: 480px) {
    .hero-content h1 {
        font-size: 2rem;
    }

    .hero-section {
        padding: 16px;
        margin: 8px 12px;
    }

    .bottom-container {
        padding: 16px 20px;
    }

    .phishing-info h3 {
        font-size: 1.2rem;
    }
}
</style>