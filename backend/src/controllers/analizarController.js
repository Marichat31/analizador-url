import { analizarurlService, obtenerResultadoAnalisis } from "../services/analizarService.js";
import { analizarHeuristicas } from "../services/heuristicasService.js";
import { checkPhishTank } from "../services/phishTankService.js";
import { checkUrlHaus } from "../services/urlHausService.js";

//Calcular nivel de riesgo
const calcularRiesgo = ({ malicious, suspicious, total, phishTankResult, urlHausResult, heuristicas }) => {
    // Cualquier lista negra externa = riesgo alto inmediato
    const pTank = phishTankResult ?? { seguro: true };
    const uHaus = urlHausResult ?? { seguro: true };
    if (!pTank.seguro || !uHaus.seguro) {
        return 'alto';
    }

    const pctMalicious = total > 0 ? malicious / total : 0;
    const pctSuspicious = total > 0 ? suspicious / total : 0;

    //VirusTotal con muchas detecciones
    if (pctMalicious >= 0.10 || malicious >= 5) return 'alto';
    //VirusTotal moderado o heuristicas con multiples alertas graves
    const alertasGraves = heuristicas.alertas.filter(a =>
        a.includes('typosquatting') ||
        a === 'usa_ip_en_lugar_de_dominio' ||
        a === 'extension_dominio_sospechosa' ||
        a === 'acortador_de_url'
    );
    if (pctMalicious >= 0.3 || malicious >= 3 || pctSuspicious >= 0.10 || suspicious >= 5) return 'medio';
    if (alertasGraves.length >= 2) return 'medio';
    if (alertasGraves.length === 1 || heuristicas.alertas.length >= 3) return 'medio';

    return 'bajo';
}
//Controllador para analizar la URL
export const analizarUrl = async (req, res) => {
    try {
        const { url } = req.body;

        if (!url) {
            return res.status(400).json({ error: 'Falta la URL' });
        }
        //Heuristicas ( no necesita fetch)
        const heuristicas = analizarHeuristicas(url);

        const SEGURO = { seguro: true, enListaNegra: false, activa: false, tags: [] };
        const [analisis, phishTankResult, urlHausResult] = await Promise.all([
            analizarurlService(url),
            checkPhishTank(url).catch(() => SEGURO),
            checkUrlHaus(url).catch(() => SEGURO)
        ]);

        //obtener resultado de VirusTotal
        const analysisId = analisis?.data?.id;

        if (!analysisId) {
            return res.status(500).json({ error: 'No se pudo obtener el ID del análisis' });
        }

        //Esperar un poco
        await new Promise(resolve => setTimeout(resolve, 3000));

        //  Obtener resultado
        const resultado = await obtenerResultadoAnalisis(analysisId);
        const stats = resultado?.data?.attributes?.stats;

        if (!stats) {
            return res.status(500).json({ error: 'No se pudo obtener el resultado del analisis' });
        }

        const malicious = stats.malicious || 0;
        const suspicious = stats.suspicious || 0;
        const harmless = stats.harmless || 0;
        const undetected = stats.undetected || 0;
        const total = malicious + suspicious + harmless + undetected;

        const riesgo = calcularRiesgo({
            malicious,
            suspicious,
            total,
            //googleResult
            phishTankResult,
            urlHausResult,
            heuristicas
        });

        res.json({
            url,
            riesgo,
            fuentes: {
                virusTotal: {
                    estadisticas: stats
                },
                //googleSafeBrowsing
                phishTank: {
                    seguro: phishTankResult.seguro,
                    enListaNegra: phishTankResult.enListaNegra
                },
                urlHaus: {
                    seguro: urlHausResult.seguro,
                    enListaNegra: urlHausResult.enListaNegra,
                    activa: urlHausResult.activa,
                    tags: urlHausResult.tags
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
//Controlador para obtener el resultaod del analisis
export const obtenerResultado = async (req, res) => {
    console.log("Estoy aqui")
    try {
        //Obtener el id del analisis de los parametros de la solicitud
        const { id } = req.params;
        //Llmar al servicio para pbtener el resultado
        const resultado = await obtenerResultadoAnalisis(id);
        //Extraer las estadisticas del resultado
        const stats = resultado.data.attributes.stats;
        //Devolver las estadisticas en la respuest
        res.json({
            estado: resultado.data.attributes.status,
            estadisticas: stats
        });


    } catch (error) {
        //Si hay un error, devuelve un error 500
        res.status(500).json({ error: 'Error interno del servidor' });
    }


};