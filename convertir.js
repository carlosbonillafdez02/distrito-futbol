import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const carpetaOrigen = './imagenes_originales';
const carpetaDestino = './imagenes_web';

// Función recursiva para recorrer carpetas y subcarpetas
function procesarCarpeta(rutaActual, rutaDestinoActual) {
  // Crear la carpeta de destino si no existe
  if (!fs.existsSync(rutaDestinoActual)) {
    fs.mkdirSync(rutaDestinoActual, { recursive: true });
  }

  const archivos = fs.readdirSync(rutaActual);

  archivos.forEach(archivo => {
    const rutaArchivoOrigen = path.join(rutaActual, archivo);
    const estado = fs.statSync(rutaArchivoOrigen);

    if (estado.isDirectory()) {
      // Si es una carpeta, entramos en ella recursivamente
      const nuevaRutaDestino = path.join(rutaDestinoActual, archivo);
      procesarCarpeta(rutaArchivoOrigen, nuevaRutaDestino);
    } else {
      // Si es un archivo, comprobamos la extensión
      const extension = path.extname(archivo).toLowerCase();
      
      if (extension === '.jpg' || extension === '.jpeg' || extension === '.png') {
        const nombreSinExt = path.parse(archivo).name;
        const rutaArchivoDestino = path.join(rutaDestinoActual, `${nombreSinExt}.webp`);

         // Si el WebP ya existe, no lo volvemos a convertir
        if (fs.existsSync(rutaArchivoDestino)) {
          return;
        }

        sharp(rutaArchivoOrigen)
          .webp({ quality: 90 }) // Calidad 90 para máxima nitidez
          .toFile(rutaArchivoDestino)
          .then(() => console.log(`✅ Convertida: ${rutaArchivoOrigen} ➡️ ${rutaArchivoDestino}`))
          .catch(err => console.error(`❌ Error con ${rutaArchivoOrigen}:`, err));
      }
    }
  });
}

// Iniciar el proceso
console.log("🚀 Empezando la conversión del catálogo...");
procesarCarpeta(carpetaOrigen, carpetaDestino);