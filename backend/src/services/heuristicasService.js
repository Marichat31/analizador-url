// services/heuristicasService.js

export const analizarHeuristicas = (url) => {
    const alertas = [];
    let parsed;

    // Validar que la URL sea válida
    try {
        parsed = new URL(url);
    } catch {
        return { seguro: false, alertas: ['url_invalida'] };
    }

    const hostname = parsed.hostname.toLowerCase();

    // 1. Sin HTTPS
    if (parsed.protocol === 'http:') {
        alertas.push('sin_https');
    }

    // 2. Usa IP en lugar de dominio
    const esIP = /^(\d{1,3}\.){3}\d{1,3}$/.test(hostname);
    if (esIP) {
        alertas.push('usa_ip_en_lugar_de_dominio');
    }

    // 3. Extensiones de dominio gratuitas y sospechosas
    const extensionesSospechosas = ['.tk', '.ml', '.cf', '.ga', '.gq', '.xyz', '.top', '.click'];
    if (extensionesSospechosas.some(ext => hostname.endsWith(ext))) {
        alertas.push('extension_dominio_sospechosa');
    }

    // 4. Demasiados subdominios (más de 3 puntos = sospechoso)
    const partes = hostname.split('.');
    if (partes.length > 4) {
        alertas.push('demasiados_subdominios');
    }

    // 5. Typosquatting de marcas conocidas
    const marcas = ['paypal', 'google', 'facebook', 'amazon', 'apple', 'microsoft', 'netflix', 'instagram', 'twitter', 'banco'];
    marcas.forEach(marca => {
        const dominioEsperado = `${marca}.com`;
        if (hostname.includes(marca) && !hostname.endsWith(dominioEsperado)) {
            alertas.push(`posible_typosquatting_${marca}`);
        }
    });

    // 6. Números reemplazando letras (paypa1, g00gle)
    const caracteresEngañosos = /[0-9]/.test(hostname.replace(/\.(com|net|org|io)$/, ''));
    if (caracteresEngañosos) {
        alertas.push('caracteres_numericos_en_dominio');
    }

    // 7. Palabras sospechosas en la URL
    const palabrasSospechosas = ['login', 'verify', 'secure', 'account', 'update', 'confirm', 'banking', 'signin', 'password'];
    const urlCompleta = url.toLowerCase();
    palabrasSospechosas.forEach(palabra => {
        if (urlCompleta.includes(palabra)) {
            alertas.push(`palabra_sospechosa_${palabra}`);
        }
    });

    // 8. URL demasiado larga
    if (url.length > 200) {
        alertas.push('url_muy_larga');
    }

    // 9. Parámetros codificados en Base64 sospechosos
    const base64Pattern = /[?&][^=]+=([A-Za-z0-9+/]{20,}={0,2})(&|$)/;
    if (base64Pattern.test(url)) {
        alertas.push('parametros_posiblemente_codificados');
    }

    // 10. Acortadores de URL conocidos
    const acortadores = ['bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'ow.ly', 'short.io'];
    if (acortadores.some(a => hostname.includes(a))) {
        alertas.push('acortador_de_url');
    }

    // Determinar si es seguro según cantidad de alertas
    const seguro = alertas.length === 0;

    return { seguro, alertas };
};