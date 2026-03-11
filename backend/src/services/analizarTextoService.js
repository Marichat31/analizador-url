// Patrones de phishing 

const PATRONES_URGENCIA = [
    /act[úu]a?\s*(de\s*)?inmediatamente/i,
    /cuenta\s*(suspendida|bloqueada|cancelada|desactivada|eliminada)/i,
    /verifica\s*(tu|su|la)?\s*cuenta/i,
    /acceso\s*(restringido|bloqueado|suspendido|limitado)/i,
    /caduca?\s*(en|dentro\s*de)\s*\d+\s*(hora|minuto|d[íi]a)/i,
    /expira?\s*(en|dentro\s*de)\s*\d+\s*(hora|minuto|d[íi]a)/i,
    /[úu]ltim[ao]\s*(aviso|oportunidad|intento|llamado)/i,
    /responde?\s*(antes|en)\s*(de\s*)?\d+\s*(hora|minuto)/i,
    /sin\s*demora/i,
    /de\s*inmediato/i,
    /urgente[:\s!]/i,
    /acci[óo]n\s*(requerida|necesaria|inmediata)/i,
    /no\s*(ignores?|omitas?)\s*este/i,
    /tienes?\s*(solo|únicamente)\s*\d+\s*(hora|minuto|d[íi]a)/i,
    /antes\s*de\s*(que\s*)?(expire|venza|caduque)/i,
    /haz\s*(clic|click)\s*(ahora|inmediatamente|ya)/i,
    /tu\s*cuenta\s*(ser[aá]|estar[aá]|ha\s*sido)\s*(suspendida|bloqueada|cerrada|eliminada)/i,
    /si\s*no\s*(act[uú]as?|respondes?|verificas?)/i,
    /atenci[óo]n\s*(urgente|inmediata|requerida)/i,
    /importante[:\s!]/i,
];

const PATRONES_DATOS_PERSONALES = [
    /ingresa?\s*(tu|su)\s*(contrase[ñn]a|clave|pin|tarjeta|n[úu]mero|datos)/i,
    /confirma?\s*(tu|su)\s*(contrase[ñn]a|clave|datos|informaci[óo]n|identidad)/i,
    /proporciona?\s*(tu|su)\s*(n[úu]mero|datos|informaci[óo]n|tarjeta|clave)/i,
    /env[íi]a?\s*(tu|su|nos)\s*(datos|informaci[óo]n|contrase[ñn]a|clave|foto)/i,
    /contrase[ñn]a\s*(actual|anterior|nueva|de\s*acceso)/i,
    /datos?\s*(bancarios?|de\s*tarjeta|de\s*cr[eé]dito|de\s*acceso|personales)/i,
    /n[úu]mero\s*de\s*(tarjeta|cuenta|seguro\s*social|seguridad|tel[eé]fono)/i,
    /c[óo]digo\s*(de\s*)?(verificaci[óo]n|seguridad|sms|otp|autenticaci[óo]n)/i,
    /cvv|cvc|pin\s*(bancario|de\s*tarjeta)/i,
    /actualiza?\s*(tu|su)\s*(informaci[óo]n|datos|contrase[ñn]a|perfil)/i,
    /comparte?\s*(tu|su)\s*(ubicaci[óo]n|datos|informaci[óo]n)/i,
    /foto\s*(de\s*)?(tu|su)\s*(ine|credencial|pasaporte|identificaci[óo]n)/i,
    /verif[ií]cate|verifica\s*tu\s*identidad/i,
    /completa?\s*(tu|el)\s*(perfil|registro|formulario)/i,
];

const PATRONES_PREMIO = [
    /has?\s*(ganado|sido\s*seleccionado|sido\s*elegido|resultado\s*ganador)/i,
    /felicidades?[,!.]/i,
    /eres?\s*el?\s*(ganador|afortunado|seleccionado|elegido)/i,
    /premio\s*(de|en|por)\s*(efectivo|dinero|\$)/i,
    /reclama?\s*(tu|su)\s*(premio|recompensa|regalo|bono)/i,
    /\$\s*\d{3,}[\.,]\d{3}/,
    /tarjeta\s*de\s*regalo\s*(gratis|gratuita)/i,
    /loter[íi]a\s*(ganada|premiada|nacional)/i,
    /has?\s*(sido\s*)?(premiado|recompensado|seleccionado\s*para\s*ganar)/i,
    /gana(ste|ron)?\s*(un|el|una)\s*(premio|viaje|auto|carro|iphone|celular)/i,
    /regalo\s*(especial|exclusivo|gratis)\s*(para\s*ti|te\s*espera)/i,
    /bono\s*(de\s*)?\$?\d+/i,
];

const PATRONES_SUPLANTACION = [
    /banco\s*(bbva|santander|banamex|hsbc|banorte|inbursa|azteca|del\s*baj[íi]o)/i,
    /paypal\s*(te\s*)?(informa|notifica|avisa|detectó|identificó)/i,
    /microsoft\s*(soporte|support|security|te\s*informa)/i,
    /apple\s*(id|account|security|soporte|support)/i,
    /google\s*(account|security|alert|soporte)/i,
    /soporte\s*(t[eé]cnico|de\s*)?(microsoft|apple|google|amazon)/i,
    /servicio\s*al\s*cliente\s*de\s*(amazon|netflix|spotify|mercado\s*libre)/i,
    /sat\s*(m[eé]xico|notifica|informa|te\s*avisa)?/i,
    /imss|issste|infonavit|condusef|profeco/i,
    /gobierno\s*(de\s*m[eé]xico|federal|municipal)/i,
    /telmex|telcel|at&t|movistar/i,
    /mercado\s*(libre|pago)/i,
    /banco\s*central|banco\s*de\s*m[eé]xico|banxico/i,
    /departamento\s*de\s*(seguridad|fraudes|riesgos)/i,
    /equipo\s*de\s*(seguridad|soporte|verificaci[óo]n)/i,
];

const PATRONES_OFERTA_TRABAJO = [
    /salario\s*(de|es|:)\s*\$?\s*\d+/i,
    /sueldo\s*(de|es|:)\s*\$?\s*\d+/i,
    /ganar\s*(hasta|de|m[aá]s\s*de)\s*\$?\s*\d+/i,
    /trabajo\s*(desde\s*casa|en\s*casa|remoto|en\s*l[íi]nea|online|sin\s*experiencia)/i,
    /solicitud\s*(ha\s*sido\s*)?(aprobada|aceptada|seleccionada)/i,
    /oferta\s*de\s*(trabajo|empleo)\s*(disponible|exclusiva|para\s*ti)/i,
    /contratado|seleccionado\s*para\s*el\s*puesto/i,
    /ingreso\s*(extra|adicional|desde\s*casa|pasivo)/i,
    /gana\s*(dinero|efectivo)\s*(f[aá]cil|r[aá]pido|desde\s*casa|sin\s*esfuerzo)/i,
    /\$?\d{3,}\s*(a|-)\s*\$?\d{3,}\s*(pesos|d[oó]lares|usd|mxn)\s*(diarios|semanales|mensuales)/i,
    /sin\s*experiencia\s*(necesaria|requerida|previa)/i,
    /trabajo\s*(f[aá]cil|sencillo|r[aá]pido)\s*(y\s*)?(bien\s*)?pagado/i,
    /empleo\s*(inmediato|disponible\s*ya|urgente)/i,
    /\d+\s*(pesos|d[oó]lares)\s*(la\s*hora|por\s*hora|diarios)/i,
];

const PATRONES_CONTACTO_SOSPECHOSO = [
    /wa\.me\/\d+/i,
    /whatsapp\.com\/send/i,
    /cont[aá]ct[ae](nos|me|a\s*m[íi])\s*(por|al|en|via|vía)\s*(whatsapp|wsp|wp|tel[eé]fono)/i,
    /escr[íi]be(me|nos)?\s*(al|por|en)\s*(whatsapp|wsp|numero|n[úu]mero)/i,
    /ll[aá]ma(nos|me)?\s*(al|al\s*n[uú]mero)/i,
    /n[úu]mero\s*(de\s*)?(contacto|whatsapp|directo)\s*:/i,
    /\+1[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{4}/,   // USA
    /\+44[\s-]?\d+/,   // UK
    /\+55[\s-]?\d+/,   // Brasil
    /\+91[\s-]?\d+/,   // India
    /wa\.me\/(1|44|55|91|86)\d+/i,
    /env[íi]a\s*(un\s*)?(mensaje|msg|dm)\s*a/i,
    /contacta\s*(a\s*)?(nuestro\s*)?(agente|asesor|representante)/i,
];

const DOMINIOS_SOSPECHOSOS = [
    /bit\.ly|tinyurl|t\.co|goo\.gl|ow\.ly|rb\.gy|short\.io|cutt\.ly/i,
    /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/,
    /[a-z0-9]+-[a-z0-9]+-[a-z0-9]+\.(com|net|xyz|tk|ml|ga|cf)/i,
    /(paypal|google|microsoft|apple|amazon|facebook|bbva|santander|banamex)[^.]*\.(com|net|org)\.[a-z]{2,}/i,
    /\.(xyz|tk|ml|ga|cf|pw|top|click|link|live|online|site|fun)\//i,
    /http:\/\/(?!localhost)/i,  // HTTP sin S (no localhost)
];

//Extrae URLs del texto 

export const extraerUrls = (texto) => {
    const regex = /https?:\/\/[^\s"'<>\])\}]+/gi;
    return [...new Set(texto.match(regex) || [])];
};

//Analiza el mensaje con patrones locales 
export const analizarPatrones = (texto) => {
    const hallazgos = [];
    let puntuacion = 0;

    // Chequea todos los patrones de una categoría y suma si alguno matchea
    const chequear = (patrones, categoria, peso, descripcion) => {
        for (const patron of patrones) {
            if (patron.test(texto)) {
                hallazgos.push({ categoria, descripcion });
                puntuacion += peso;
                break; // un hallazgo por categoría
            }
        }
    };

    chequear(PATRONES_URGENCIA, 'urgencia', 25, 'Lenguaje de urgencia o presión psicológica');
    chequear(PATRONES_DATOS_PERSONALES, 'datos', 35, 'Solicitud de datos personales o contraseñas');
    chequear(PATRONES_PREMIO, 'premio', 25, 'Promesa de premio o recompensa falsa');
    chequear(PATRONES_SUPLANTACION, 'suplantacion', 25, 'Posible suplantación de identidad');
    chequear(PATRONES_OFERTA_TRABAJO, 'oferta_trabajo', 30, 'Oferta de trabajo o dinero fácil sospechosa');
    chequear(PATRONES_CONTACTO_SOSPECHOSO, 'contacto', 25, 'Solicitud de contacto por canal externo o número desconocido');

    // Revisar URLs del propio texto por dominios sospechosos
    const urls = extraerUrls(texto);
    for (const url of urls) {
        for (const patron of DOMINIOS_SOSPECHOSOS) {
            if (patron.test(url)) {
                hallazgos.push({ categoria: 'url_sospechosa', descripcion: 'URL con dominio sospechoso o acortador de enlaces' });
                puntuacion += 20;
                break;
            }
        }
    }

    // Bonus por combinación de señales (mensaje más elaborado = más peligroso)
    if (hallazgos.length >= 2) puntuacion += 10;
    if (hallazgos.length >= 3) puntuacion += 10;

    return { puntuacion, hallazgos, urlsEncontradas: urls };
};

// Calcula el riesgo final combinando patrones con los resultados de virustotal

export const calcularRiesgoFinal = (puntuacionPatrones, resultadosUrls) => {
    let bonusPorUrls = 0;
    for (const r of resultadosUrls) {
        if (r?.veredicto === 'peligrosa') bonusPorUrls += 40;
        else if (r?.veredicto === 'sospechosa') bonusPorUrls += 20;
    }

    const puntuacionFinal = Math.min(puntuacionPatrones + bonusPorUrls, 100);

    let riesgo;
    if (puntuacionFinal >= 45) riesgo = 'alto';
    else if (puntuacionFinal >= 20) riesgo = 'medio';
    else riesgo = 'bajo';

    return { riesgo, puntuacion: puntuacionFinal };
};