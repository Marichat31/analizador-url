// services/urlHausService.js

export const checkUrlHaus = async (url) => {
    try {
        const response = await fetch('https://urlhaus-api.abuse.ch/v1/url/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                //API key requerida desde versiones recientes de URLhaus
                'Auth-Key': process.env.URLHAUS_API_KEY || ''
            },
            body: `url=${encodeURIComponent(url)}`
        });

        if (!response.ok) {
            console.error(`Error URLhaus: ${response.status}`);
            return { seguro: true, enListaNegra: false, activa: false, tags: [], fuente: 'urlhaus' };
        }

        const data = await response.json();

        // 'blacklisted' = URL encontrada en lista negra
        const encontrada = data?.query_status === 'blacklisted';
        const malware = data?.urls?.[0]?.url_status === 'online';

        return {
            seguro: !encontrada,
            enListaNegra: encontrada,
            activa: malware,
            tags: data?.tags || [],
            fuente: 'urlhaus'
        };

    } catch (error) {
        console.error('Error al consultar URLhaus:', error);
        return { seguro: true, enListaNegra: false, activa: false, tags: [], fuente: 'urlhaus' };
    }
};