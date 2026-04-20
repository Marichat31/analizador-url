import { analizarurlService, obtenerResultadoAnalisis } from "../services/analizarService.js";
import { analizarPatrones, calcularRiesgoFinal } from "../services/analizarTextoService.js";

//Analiza URL con VirusTotal 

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

// Controlador principal
export const analizarTextoApi = async (req, res) => {
    try {
        const { mensaje } = req.body;
        //se  valida longitud minima
        if (!mensaje || mensaje.trim().length < 10) {
            return res.status(400).json({ error: 'El mensaje es demasiado corto' });
        }
        // Validar longitud máxima
        if (mensaje.length > 2000) {
            return res.status(400).json({ error: 'El mensaje excede el limite de 2000 caracteres' });
        }
        // Rechazar texto sin sentido (mismo caracter repetido o solo simbolos)
        const trimmed = mensaje.trim();
        const caracterUnico = new Set(trimmed.replace(/\s/g, '')).size;
        if (caracterUnico <= 2) {
            return res.status(400).json({ error: 'El mensaje no parece tener contenido valido para analizar' });
        }
        // Rechazar si mas del 80% son caracteres no alfanumericos repetidos
        const soloSimbolos = (trimmed.match(/[^a-zA-Z0-9\s]/g) || []).length / trimmed.length;
        if (soloSimbolos > 0.8) {
            return res.status(400).json({ error: 'El mensaje contiene demasiados caracteres especiales para analizarlo' });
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
        console.error('Stack:', error.stack);
        res.status(500).json({ error: `Error interno del servidor: ${error.message}` });
    }
};