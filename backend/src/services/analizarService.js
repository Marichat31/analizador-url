//Servicio para analizar una URL usando la API de VirusTotal
export const analizarurlService = async (url) => {
    //LLamada a la API de VirusTotal
    const response = await fetch(`https://www.virustotal.com/api/v3/urls`,
        {
            method: 'POST',
            //Agregar la clase de API Key a los headers
            headers: {
                'x-apikey': process.env.VIRUSTOTAL_API_KEY,
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: `url=${encodeURIComponent(url)}`//Enviar la URL en el cuerpto de la solicitud
        }
    );

    if (!response.ok) {
        throw new Error(`Error en VirusTotal: ${response.status} ${response.statusText}`);
    }

    //Parsear la respuesta json
    const data = await response.json();
    console.log("Análisis iniciado:", data?.data?.id);
    return data;
};
//Servicio para obtener el resultado de analisis usando el id del analisis
export const obtenerResultadoAnalisis = async (analysidId) => {
    //Llamada a la API del virustotal
    const response = await fetch(
        `https://www.virustotal.com/api/v3/analyses/${analysidId}`,
        {
            //Agregar la clase de API Key a los headers
            headers: {
                'x-apikey': process.env.VIRUSTOTAL_API_KEY
            }
        }
    );

    if (!response.ok) {
        console.error(`Error al obtener resultado: ${response.status}`);
        return null;
    }

    //Parsear la respuesta json
    const data = await response.json();
    console.log("Resultado de analisis:", data?.data?.attributes?.status);
    return data;
}
