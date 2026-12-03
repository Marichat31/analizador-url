# Analizador URL

Analizador URL es una aplicación web que ayuda a detectar posibles enlaces y mensajes de phishing. Permite analizar una URL mediante varias fuentes de seguridad y examinar mensajes para identificar patrones frecuentes de fraude.

**Demo en vivo:** [analizador-url.vercel.app](https://analizador-url.vercel.app/)

## Tecnologías utilizadas

- **Frontend:** Vue 3, Vite, JavaScript, HTML y CSS
- **Backend:** Node.js, Express
- **Servicios de seguridad:** VirusTotal API, PhishTank, URLhaus
- **Despliegue:** Vercel

## Interfaz inicial

<p align="center">
  <img src="screenshots/screenshots/01-interfaz-principal.png" alt="Interfaz principal" width="700">
</p>

Al abrir la aplicación se presenta el panel principal, desde donde el usuario puede seleccionar si desea analizar un enlace o un mensaje sospechoso.

## Análisis de URL

<p align="center">
  <img src="screenshots/screenshots/02-analizar-url.png" alt="Análisis de enlaces" width="700">
</p>

El usuario introduce una URL y puede enviarla al backend para su análisis. La aplicación consulta VirusTotal, PhishTank, URLhaus y un conjunto de reglas heurísticas. El resultado puede clasificarse como seguro, sospechoso o peligroso.

## Análisis de mensajes

<p align="center">
  <img src="screenshots/screenshots/03-analizar-mensaje.png" alt="Análisis de mensajes" width="700">
</p>

El usuario puede pegar el contenido de un correo electrónico, SMS o mensaje de WhatsApp. El sistema busca señales de urgencia, solicitud de datos personales, suplantación de identidad, premios falsos y ofertas sospechosas.

Además, identifica las URLs contenidas en el mensaje y las analiza mediante VirusTotal.

## Funcionamiento general

1. El usuario selecciona el tipo de análisis.
2. Introduce una URL o pega un mensaje.
3. El frontend envía la información al API.
4. El backend valida los datos recibidos.
5. Las URLs se evalúan con servicios externos y reglas heurísticas.
6. Los mensajes se comparan con patrones asociados al phishing.
7. La aplicación genera un nivel de riesgo y muestra recomendaciones.
8. El usuario decide si continúa con el enlace o abandona el análisis.

## Requisitos previos

- Node.js (versión LTS) y npm
- Una clave de API de [VirusTotal](https://www.virustotal.com/) (gratuita al crear una cuenta)

## Instalación local

1. Clona el repositorio:

   ```bash
   git clone https://github.com/Marichat31/analizador-url.git
   cd analizador-url
   ```

2. Configura las variables de entorno del backend copiando el archivo de ejemplo:

   ```bash
   cd backend
   cp .env.example .env
   ```

   Abre `.env` y escribe tu propia clave:

   ```env
   VIRUSTOTAL_API_KEY=tu_clave_aqui
   ```

3. Instala las dependencias e inicia el backend:

   ```bash
   npm install
   npm run dev
   ```

4. En otra terminal, inicia el frontend:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

5. Abre en el navegador la dirección que indique Vite (normalmente `http://localhost:5173`).

## Autora

**Maria Juarez Matias**
[LinkedIn](https://www.linkedin.com/in/maria-juárez-matías-744219426) · matiasmaria932004@gmail.com
