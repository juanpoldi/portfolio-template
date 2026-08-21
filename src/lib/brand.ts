/**
 * Imagen de marca del sitio: el avatar y los iconos que se derivan de él.
 *
 * Todo sale de `site.avatar` (o de `site.icon`, si prefieres una marca
 * distinta de tu foto). La cabecera, el hero y el pie usan `avatarImage`;
 * el favicon, el icono de iOS y el del manifest usan `icons`. Al venir del
 * mismo sitio no pueden acabar mostrando cosas distintas.
 *
 * Los tamaños se generan una sola vez por compilación: este módulo los
 * resuelve al cargarse, no en cada página.
 */
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import { site } from '@config';

/**
 * Las imágenes de `src/assets/` se recogen de golpe: Vite necesita conocer
 * la ruta en tiempo de compilación, así que no vale con importar la que diga
 * la configuración.
 */
const localImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/**/*.{jpg,jpeg,png,webp,avif}',
  { eager: true }
);

/**
 * Convierte la referencia escrita en `site.config.ts` en algo que
 * `astro:assets` sepa procesar: una URL remota tal cual, o la imagen
 * importada desde `src/assets/`.
 */
function resolveImage(reference: string, field: string): ImageMetadata | string {
  if (/^https?:\/\//.test(reference)) return reference;

  const path = reference.startsWith('/') ? reference : `/${reference}`;

  if (!path.startsWith('/src/assets/')) {
    throw new Error(
      `site.config.ts → ${field}: "${reference}" no es una ruta válida.\n` +
        'Usa una URL (https://…, con su dominio en remoteImageHosts) o un ' +
        'archivo dentro de src/assets/ (por ejemplo "src/assets/avatar.jpg").\n' +
        'Las imágenes de public/ no sirven aquí: de ahí no se pueden generar ' +
        'los tamaños del icono.'
    );
  }

  const found = localImages[path];
  if (!found) {
    const available = Object.keys(localImages);
    throw new Error(
      `site.config.ts → ${field}: no existe "${reference}".\n` +
        (available.length > 0
          ? `Imágenes disponibles: ${available.join(', ')}`
          : 'La carpeta src/assets/ está vacía: copia ahí tu imagen.')
    );
  }

  return found.default;
}

/** El avatar ya resuelto. Es lo que consumen Header, Hero, Footer y Avatar. */
export const avatarImage = resolveImage(site.avatar, 'avatar');

/** De aquí salen los iconos. Si no hay `icon`, es la misma foto del avatar. */
const iconSource = site.icon ? resolveImage(site.icon, 'icon') : avatarImage;

/**
 * Recorta al centro y exporta en PNG: es el único formato que entienden
 * todas las pestañas y todos los lanzadores de móvil.
 */
async function iconAt(size: number): Promise<string> {
  const image = await getImage({
    src: iconSource,
    width: size,
    height: size,
    format: 'png',
    fit: 'cover',
    position: 'center',
  });
  return image.src;
}

export const icons = {
  /** Pestaña del navegador en escritorio. */
  png32: await iconAt(32),
  /** Pantalla de inicio de iOS, que ignora el manifest. */
  png180: await iconAt(180),
  /** Acceso directo de Android. */
  png192: await iconAt(192),
  /** Tiendas y pantallas de alta densidad. */
  png512: await iconAt(512),
};
