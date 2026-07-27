// src/utils/googleDriveService.js

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxycdbad2uLzdaKwmjUj6mu1wG9lRpzUF-zRXI6badz7V7vZc0efWlNiyFOUgEs7xNJ/exec';

/**
 * Crea o recupera la carpeta única de la obra en Google Drive
 */
export async function crearCarpetaGoogleDrive({ tramiteId, clienteNombre }) {
  try {
    const consultaUrl = `${SCRIPT_URL}?tramiteId=${encodeURIComponent(tramiteId || 'SIN-ID')}&clienteNombre=${encodeURIComponent(clienteNombre || 'CLIENTE')}`;
    const res = await fetch(consultaUrl);
    const data = await res.json();
    
    if (data && data.folderUrl) {
      return data.folderUrl;
    }
  } catch (err) {
    console.error('Error al conectar con Google Drive:', err);
  }
  
  // Enlace de respaldo por búsqueda directa si no responde la API
  const nombreCarpetaBuscada = `Ficha_${tramiteId}_${(clienteNombre || '').replace(/[^a-zA-Z0-9]/g, '_')}`;
  return `https://drive.google.com/drive/u/0/search?q=${encodeURIComponent(nombreCarpetaBuscada)}`;
}

/**
 * Sube archivos a la carpeta de la obra en Google Drive
 */
export async function subirArchivoGoogleDrive({ tramiteId, clienteNombre, file }) {
  return new Promise(async (resolve, reject) => {
    const reader = new FileReader();

    reader.onload = async () => {
      try {
        const payload = {
          tramiteId: tramiteId || 'SIN-ID',
          clienteNombre: clienteNombre || 'CLIENTE',
          archivoNombre: file.name,
          archivoTipo: file.type,
          archivoBase64: reader.result
        };

        await fetch(SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        });

        const folderUrl = await crearCarpetaGoogleDrive({ tramiteId, clienteNombre });
        resolve({ resultado: 'OK', folderUrl });

      } catch (err) {
        reject(new Error('No se pudo conectar con Google Drive.'));
      }
    };

    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
}