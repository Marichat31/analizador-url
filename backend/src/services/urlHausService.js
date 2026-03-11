// services/urlHausService.js

export const checkUrlHaus = async (url) => {
    try {
        const response = await fetch('https://urlhaus-api.abuse.ch/v1/url/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams({ url })
        });

        if (!response.ok) {
            console.error(`Error URLhaus: ${response.status}`);
            return { seguro: true, enListaNegra: false, fuente: 'urlhaus' };
        }

        const data = await response.json();

        // query_status: 'is_host' o 'no_results'
        const encontrada = data?.query_status === 'is_host';
        const malware = data?.urls?.[0]?.url_status === 'online';

        return {
            seguro: !encontrada,
            enListaNegra: encontrada,
            activa: malware,          // Si el malware sigue activo
            tags: data?.tags || [],
            fuente: 'urlhaus'
        };

    } catch (error) {
        console.error('Error al consultar URLhaus:', error);
        return { seguro: true, enListaNegra: false, fuente: 'urlhaus' };
    }
};