import { analizarurlService, obtenerResultadoAnalisis } from "../services/analizarService.js";
import { analizarHeuristicas } from "../services/heuristicasService.js";
import { checkPhishTank } from "../services/phishTankService.js";
import { checkUrlHaus } from "../services/urlHausService.js";

// Polling real: espera hasta que VirusTotal complete el análisis
const esperarResultadoCompletado = async (analysisId, intentos = 10, intervaloMs = 3000) => {
    for (let i = 0; i < intentos; i++) {
        const resultado = await obtenerResultadoAnalisis(analysisId);
        const status = resultado?.data?.attributes?.status;

        console.log(`Intento ${i + 1}/${intentos} — status: ${status}`);

        if (status === 'completed') return resultado;

        await new Promise(resolve => setTimeout(resolve, intervaloMs));
    }

    console.warn('VirusTotal no completó el análisis a tiempo, usando datos parciales');
    return await obtenerResultadoAnalisis(analysisId);
};

const calcularRiesgo = (params) => {
    console.log("PARAMS RECIBIDOS:", JSON.stringify(params));
    const { malicious = 0, suspicious = 0, total = 0, phishTankResult = {}, urlHausResult = {}, heuristicas = {} } = params;
    const pTankSeguro = phishTankResult?.seguro ?? true;
    const uHausSeguro = urlHausResult?.seguro ?? true;

    if (!pTankSeguro || !uHausSeguro) return 'alto';

    const pctMalicious = total > 0 ? malicious / total : 0;
    const pctSuspicious = total > 0 ? suspicious / total : 0;

    if (pctMalicious >= 0.10 || malicious >= 5) return 'alto';

    const alertas = heuristicas?.alertas || [];
    const alertasGraves = alertas.filter(a =>
        a.includes('typosquatting') ||
        a === 'usa_ip_en_lugar_de_dominio' ||
        a === 'extension_dominio_sospechosa' ||
        a === 'acortador_de_url'
    );

    if (pctMalicious >= 0.3 || malicious >= 3 || pctSuspicious >= 0.10 || suspicious >= 5) return 'medio';
    if (alertasGraves.length >= 2) return 'medio';
    if (alertasGraves.length === 1 || alertas.length >= 3) return 'medio';

    return 'bajo';
};

export const analizarUrl = async (req, res) => {
    try {
        const { url } = req.body;

        if (!url) {
            return res.status(400).json({ error: 'Falta la URL' });
        }

        const heuristicas = analizarHeuristicas(url);

        const [analisis, phishTankResult, urlHausResult] = await Promise.all([
            analizarurlService(url),
            checkPhishTank(url),
            checkUrlHaus(url)
        ]);

        const analysisId = analisis?.data?.id;

        if (!analysisId) {
            return res.status(500).json({ error: 'No se pudo obtener el ID del análisis' });
        }

        const resultado = await esperarResultadoCompletado(analysisId);

        //FIX: La API de VirusTotal devuelve stats en data.attributes.stats
        // Si por alguna razón no viene, se usa 0 para no romper nada
        const attrs = resultado?.data?.attributes;

        if (!attrs) {
            console.error('VirusTotal no devolvió atributos:', JSON.stringify(resultado));
            return res.status(500).json({ error: 'No se pudieron obtener los resultados del análisis' });
        }

        //Acceso seguro a stats con fallback explícito
        const stats = {
            malicious: attrs.stats?.malicious ?? 0,
            suspicious: attrs.stats?.suspicious ?? 0,
            harmless: attrs.stats?.harmless ?? 0,
            undetected: attrs.stats?.undetected ?? 0,
            timeout: attrs.stats?.timeout ?? 0,
        };

        const malicious = stats.malicious;
        const suspicious = stats.suspicious;
        const total = malicious + suspicious + stats.harmless + stats.undetected;
        console.log("stats:", stats);
        console.log("malicious:", stats.malicious);
        console.log("phishTankResult:", phishTankResult);
        console.log("urlHausResult:", urlHausResult);
        console.log("heuristicas:", heuristicas);
        const riesgo = calcularRiesgo({
            malicious,
            suspicious,
            total,
            phishTankResult,
            urlHausResult,
            heuristicas
        });

        res.json({
            url,
            riesgo,
            estadisticas: stats,
            fuentes: {
                virusTotal: { estadisticas: stats },
                phishTank: {
                    seguro: phishTankResult?.seguro ?? true,
                    enListaNegra: phishTankResult?.enListaNegra ?? false
                },
                urlHaus: {
                    seguro: urlHausResult?.seguro ?? true,
                    enListaNegra: urlHausResult?.enListaNegra ?? false,
                    tags: urlHausResult?.tags || []
                },
                heuristicas: {
                    seguro: heuristicas.seguro,
                    alertas: heuristicas.alertas
                }
            }
        });

    } catch (error) {
        console.error('Error al analizar la URL:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};

export const obtenerResultado = async (req, res) => {
    try {
        const { id } = req.params;
        const resultado = await obtenerResultadoAnalisis(id);

        if (!resultado?.data?.attributes) {
            return res.status(404).json({ error: 'No se encontraron atributos en el análisis' });
        }

        const stats = resultado.data.attributes.stats || {};
        res.json({
            estado: resultado.data.attributes.status,
            estadisticas: stats
        });

    } catch (error) {
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};