export const checkUrlHaus = async (url) => {
    try {
        const response = await fetch('https://urlhaus-api.abuse.ch/v1/url/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams({ url })
        });

        // Si la API falla por cualquier razón (401, 500, etc.), falla silenciosamente
        if (!response.ok) {
            console.error(`Error URLhaus: ${response.status}`);
            return { seguro: true, enListaNegra: false, activa: false, tags: [], fuente: 'urlhaus' };
        }

        const data = await response.json();

        const encontrada = data?.query_status === 'is_host';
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