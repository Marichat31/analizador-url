import { analizarurlService, obtenerResultadoAnalisis } from "../services/analizarService.js";
import { analizarHeuristicas } from "../services/heuristicasService.js";
import { checkPhishTank } from "../services/phishTankService.js";
import { checkUrlHaus } from "../services/urlHausService.js";

const SEGURO = { seguro: true, enListaNegra: false, activa: false, tags: [] };

// Calcular nivel de riesgo
const calcularRiesgo = ({ malicious, suspicious, total, phishTankResult, urlHausResult, heuristicas }) => {
    const pTank = phishTankResult ?? SEGURO;
    const uHaus = urlHausResult ?? SEGURO;

    if (!pTank.seguro || !uHaus.seguro) return 'alto';

    const pctMalicious = total > 0 ? malicious / total : 0;
    const pctSuspicious = total > 0 ? suspicious / total : 0;

    if (pctMalicious >= 0.10 || malicious >= 5) return 'alto';

    const alertasGraves = (heuristicas?.alertas || []).filter(a =>
        a.includes('typosquatting') ||
        a === 'usa_ip_en_lugar_de_dominio' ||
        a === 'extension_dominio_sospechosa' ||
        a === 'acortador_de_url'
    );

    if (pctMalicious >= 0.03 || malicious >= 3 || pctSuspicious >= 0.10 || suspicious >= 5) return 'medio';
    if (alertasGraves.length >= 2) return 'medio';
    if (alertasGraves.length === 1 || (heuristicas?.alertas || []).length >= 3) return 'medio';

    return 'bajo';
};

// Esperar hasta que VirusTotal complete el análisis
const esperarResultado = async (analysisId, intentos = 8, intervaloMs = 3000) => {
    for (let i = 0; i < intentos; i++) {
        const resultado = await obtenerResultadoAnalisis(analysisId);
        const status = resultado?.data?.attributes?.status;
        console.log(`Intento ${i + 1}/${intentos} — status: ${status}`);
        if (status === 'completed') return resultado;
        await new Promise(resolve => setTimeout(resolve, intervaloMs));
    }
    return await obtenerResultadoAnalisis(analysisId);
};

// Controlador para analizar la URL
export const analizarUrl = async (req, res) => {
    try {
        const { url } = req.body;

        if (!url) {
            return res.status(400).json({ error: 'Falta la URL' });
        }

        // Validar que la URL tenga estructura real
        try {
            const parsed = new URL(url);

            if (!['http:', 'https:'].includes(parsed.protocol)) {
                return res.status(400).json({ error: 'La URL debe comenzar con http:// o https://' });
            }

            const hostname = parsed.hostname;

            if (!hostname || hostname.length < 3) {
                return res.status(400).json({ error: 'La URL no tiene un dominio valido' });
            }

            if (!/^[a-zA-Z0-9.-]+$/.test(hostname)) {
                return res.status(400).json({ error: 'La URL contiene caracteres no validos en el dominio' });
            }

            if (/^[.-]|[.-]$/.test(hostname)) {
                return res.status(400).json({ error: 'La URL no tiene un dominio valido' });
            }

            if (!hostname.includes('.')) {
                return res.status(400).json({ error: 'La URL no tiene un dominio valido' });
            }

            const tld = hostname.split('.').pop();
            if (tld.length < 2 || !/^[a-zA-Z]+$/.test(tld)) {
                return res.status(400).json({ error: 'La URL no tiene una extension de dominio valida' });
            }

        } catch (e) {
            return res.status(400).json({ error: 'La URL ingresada no es valida. Verifica que este bien escrita.' });
        }

        // Heuristicas (no necesita fetch)
        const heuristicas = analizarHeuristicas(url);

        // Servicios externos en paralelo con fallback
        const [analisis, phishTankResult, urlHausResult] = await Promise.all([
            analizarurlService(url),
            checkPhishTank(url).catch(() => SEGURO),
            checkUrlHaus(url).catch(() => SEGURO)
        ]);

        const analysisId = analisis?.data?.id;
        if (!analysisId) {
            return res.status(500).json({ error: 'No se pudo obtener el ID del analisis' });
        }

        // Reintentar hasta que VirusTotal complete
        const resultado = await esperarResultado(analysisId);
        const stats = resultado?.data?.attributes?.stats;

        if (!stats) {
            return res.status(500).json({ error: 'No se pudo obtener el resultado del analisis' });
        }

        const malicious = stats.malicious || 0;
        const suspicious = stats.suspicious || 0;
        const harmless = stats.harmless || 0;
        const undetected = stats.undetected || 0;
        const total = malicious + suspicious + harmless + undetected;

        const riesgo = calcularRiesgo({ malicious, suspicious, total, phishTankResult, urlHausResult, heuristicas });

        res.json({
            url,
            riesgo,
            estadisticas: stats,
            fuentes: {
                virusTotal: { estadisticas: stats },
                phishTank: { seguro: (phishTankResult ?? SEGURO).seguro, enListaNegra: (phishTankResult ?? SEGURO).enListaNegra },
                urlHaus: { seguro: (urlHausResult ?? SEGURO).seguro, enListaNegra: (urlHausResult ?? SEGURO).enListaNegra, tags: (urlHausResult ?? SEGURO).tags },
                heuristicas: { seguro: heuristicas.seguro, alertas: heuristicas.alertas }
            }
        });

    } catch (error) {
        console.error('Error al analizar la URL:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};

// Controlador para obtener el resultado del analisis
export const obtenerResultado = async (req, res) => {
    try {
        const { id } = req.params;
        const resultado = await obtenerResultadoAnalisis(id);
        const stats = resultado?.data?.attributes?.stats || {};
        res.json({
            estado: resultado?.data?.attributes?.status,
            estadisticas: stats
        });
    } catch (error) {
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};