/**
 * Utilidades de imagen para el CDN de Unsplash.
 *
 * `auto=format` hace que el CDN negocie AVIF o WebP según el header Accept del
 * navegador, con fallback automático a JPEG. Así cumplimos el requisito de
 * servir formatos modernos sin descargar y versionar binarios en el repo.
 */

const QUALITY = 68;

/** Normaliza cualquier URL de Unsplash a un ancho concreto. */
export const unsplash = (src: string, width: number, quality = QUALITY): string =>
  `${src.split('?')[0]}?auto=format&fit=crop&w=${width}&q=${quality}`;

/** Genera el srcset con los anchos indicados. */
export const srcSet = (src: string, widths: readonly number[], quality = QUALITY): string =>
  widths.map((w) => `${unsplash(src, w, quality)} ${w}w`).join(', ');

/** Anchos por tipo de uso, alineados con los breakpoints reales del layout. */
export const WIDTHS = {
  hero: [640, 960, 1280, 1600, 1920],
  half: [400, 600, 800, 1100],
  card: [320, 480, 640, 900],
  thumb: [160, 280, 400],
} as const;

/** Imagen del hero: es el elemento LCP, por eso se precarga en el <head>. */
export const HERO_IMAGE = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd';
export const HERO_SIZES = '100vw';
