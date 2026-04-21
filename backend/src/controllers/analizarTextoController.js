import { analizarurlService, obtenerResultadoAnalisis } from "../services/analizarService.js";
import { analizarPatrones, calcularRiesgoFinal } from "../services/analizarTextoService.js";

// Analiza URL con VirusTotal
const analizarUrlConVT = async (url) => {
    try {
        const analisis = await analizarurlService(url);
        const id = analisis?.data?.id;
        if (!id) return null;

        await new Promise(r => setTimeout(r, 3000));
        const resultado = await obtenerResultadoAnalisis(id);
        const stats = resultado?.data?.attributes?.stats;
        if (!stats) return null;

        const malicious = stats.malicious || 0;
        const suspicious = stats.suspicious || 0;
        const harmless = stats.harmless || 0;
        const undetected = stats.undetected || 0;
        const total = malicious + suspicious + harmless + undetected;
        const pctMalicious = total > 0 ? malicious / total : 0;

        let veredicto;
        if (pctMalicious >= 0.10 || malicious >= 5) veredicto = 'peligrosa';
        else if (pctMalicious >= 0.03 || malicious >= 3) veredicto = 'sospechosa';
        else veredicto = 'segura';

        return { url, veredicto, malicious, harmless, total };
    } catch {
        return { url, veredicto: 'error', malicious: 0, harmless: 0, total: 0 };
    }
};

// Verifica si el texto parece un mensaje real
const esMensajeValido = (texto) => {
    const trimmed = texto.trim();

    // Longitud mínima y máxima
    if (trimmed.length < 10) return { valido: false, error: 'El mensaje es demasiado corto para analizarlo' };
    if (trimmed.length > 2000) return { valido: false, error: 'El mensaje excede el limite de 2000 caracteres' };

    // Debe tener al menos una palabra real (secuencia de 2+ letras)
    const palabras = trimmed.match(/[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ]{2,}/g) || [];
    if (palabras.length === 0) {
        return { valido: false, error: 'El mensaje no contiene palabras reconocibles' };
    }

    // Calcular qué porcentaje del texto son letras reales
    const soloLetras = (trimmed.match(/[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ]/g) || []).length;
    const pctLetras = soloLetras / trimmed.replace(/\s/g, '').length;

    // Si menos del 30% son letras, probablemente es basura
    if (pctLetras < 0.30) {
        return { valido: false, error: 'El mensaje no parece tener contenido valido para analizar' };
    }

    // Verificar diversidad de caracteres — si hay pocas letras únicas es spam
    const letrasUnicas = new Set(trimmed.toLowerCase().replace(/[^a-záéíóúüñ]/g, '')).size;
    const longitudSinEspacios = trimmed.replace(/\s/g, '').length;

    // Si el texto es largo pero tiene muy pocas letras únicas, es repetición
    if (longitudSinEspacios > 20 && letrasUnicas <= 5) {
        return { valido: false, error: 'El mensaje parece ser texto repetido sin contenido real' };
    }

    // Si hay muy poca variedad de letras para la longitud del texto, es basura
    // Ej: 'kjkjkjkjkjkj' tiene 2 letras únicas para 12 caracteres
    const ratioVariedad = letrasUnicas / Math.min(longitudSinEspacios, 50);
    if (longitudSinEspacios > 30 && ratioVariedad < 0.15) {
        return { valido: false, error: 'El mensaje parece ser texto repetido sin contenido real' };
    }

    return { valido: true };
};

// Controlador principal
export const analizarTextoApi = async (req, res) => {
    try {
        const { mensaje } = req.body;

        if (!mensaje) {
            return res.status(400).json({ error: 'Falta el mensaje' });
        }

        // Validar que el mensaje sea real
        const validacion = esMensajeValido(mensaje);
        if (!validacion.valido) {
            return res.status(400).json({ error: validacion.error });
        }

        // 1. Análisis local de patrones
        const { puntuacion, hallazgos, urlsEncontradas } = analizarPatrones(mensaje);

        // 2. Análisis de URLs con VirusTotal (máx 3 en paralelo)
        const resultadosUrls = urlsEncontradas.length > 0
            ? await Promise.all(urlsEncontradas.slice(0, 3).map(analizarUrlConVT))
            : [];

        // 3. Calcular riesgo final combinado
        const { riesgo, puntuacion: puntuacionFinal } = calcularRiesgoFinal(puntuacion, resultadosUrls);

        res.json({
            riesgo,
            puntuacion: puntuacionFinal,
            hallazgos,
            urlsAnalizadas: resultadosUrls,
            totalUrls: urlsEncontradas.length,
        });

    } catch (error) {
        console.error('Error al analizar mensaje:', error.message);
        res.status(500).json({ error: `Error interno del servidor: ${error.message}` });
    }
};