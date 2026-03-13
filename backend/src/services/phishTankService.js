// services/phishTankService.js

export const checkPhishTank = async (url) => {
    try {
        const response = await fetch('https://checkurl.phishtank.com/checkurl/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'User-Agent': 'phishtank/mi-app-seguridad'
            },
            //URLSearchParams ya codifica internamente,
            // pasar encodeURIComponent causaba doble codificación
            body: new URLSearchParams({
                url: url,
                format: 'json',
                app_key: process.env.PHISHTANK_API_KEY || ''
            })
        });

        if (!response.ok) {
            console.error(`Error PhishTank: ${response.status}`);
            return { seguro: true, enListaNegra: false, fuente: 'phishtank' };
        }

        const data = await response.json();
        const esPhishing = data?.results?.in_database && data?.results?.valid;

        return {
            seguro: !esPhishing,
            enListaNegra: esPhishing,
            fuente: 'phishtank'
        };

    } catch (error) {
        console.error('Error al consultar PhishTank:', error);
        return { seguro: true, enListaNegra: false, fuente: 'phishtank' };
    }
};