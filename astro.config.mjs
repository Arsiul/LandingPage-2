// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Dominio .example (reservado por IANA): la landing es una demostración, no un sitio real.
  site: 'https://constructorarea.example',

  // Minifica el HTML de salida (quita espacios y saltos entre etiquetas).
  compressHTML: true,

  build: {
    // Inserta el CSS crítico pequeño en línea y enlaza el resto: menos peticiones
    // sin inflar el HTML.
    inlineStylesheets: 'auto',
  },
  server: {
    port: 4000,
    host: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
