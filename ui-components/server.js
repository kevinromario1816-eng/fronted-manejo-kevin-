/**
 * server.js
 * 
 * Servidor HTTP local ultra-ligero para desarrollo.
 * Permite servir todos los archivos estáticos del catálogo de componentes (HTML, CSS, JS, etc.)
 * de manera local sin necesidad de instalar dependencias pesadas como Express.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

// Puerto en el que correrá el servidor local
const PORT = 3000;

// Diccionario de Tipos MIME soportados para servir correctamente los recursos al navegador
const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.map': 'application/json; charset=utf-8'
};

// Crear la instancia del servidor HTTP
const server = http.createServer((req, res) => {
    // Decodificar la URL para soportar rutas con caracteres especiales o espacios
    let filePath = '.' + decodeURIComponent(req.url);
    
    // Si se accede a la raíz, redirigir al index.html (catálogo de componentes)
    if (filePath === './') {
        filePath = './index.html';
    }

    // Remover los query parameters (e.g. ?v=1.0) para que no afecten la lectura física del archivo
    filePath = filePath.split('?')[0];

    // Obtener la extensión y determinar el tipo de contenido correspondiente
    const extname = String(path.extname(filePath)).toLowerCase();
    const contentType = MIME_TYPES[extname] || 'application/octet-stream';

    // Leer el archivo del disco de manera asíncrona
    fs.readFile(filePath, (error, content) => {
        if (error) {
            // Manejar error de archivo no encontrado (404)
            if (error.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 - Archivo No Encontrado</h1><p>El archivo ' + filePath + ' no existe en el proyecto.</p>', 'utf-8');
            } else {
                // Manejar otros errores internos del sistema (500)
                res.writeHead(500);
                res.end('Lo sentimos, ha ocurrido un error interno en el servidor: ' + error.code + ' ..\n');
            }
        } else {
            // Responder con el contenido del archivo y cabeceras de prevención de caché para facilitar el desarrollo
            res.writeHead(200, { 
                'Content-Type': contentType,
                'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
                'Pragma': 'no-cache',
                'Expires': '0'
            });
            res.end(content, 'utf-8');
        }
    });
});

// Arrancar el servidor en el puerto configurado
server.listen(PORT, () => {
    console.log(`\n🚀 Servidor de desarrollo corriendo en http://localhost:${PORT}`);
    console.log(`📂 Cargando el catálogo interactivo de componentes ui-components.`);
    console.log(`Presiona Ctrl+C para detener el servidor.\n`);
});
