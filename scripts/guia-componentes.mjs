/**
 * Empaqueta la galería de componentes en un HTML autónomo.
 *
 * La fuente sigue siendo `src/pages/componentes.astro`: esto solo toma la
 * página ya compilada, mete dentro todo lo que necesita (estilos, fuente,
 * imágenes y scripts) y deja un único archivo que se abre con doble clic,
 * sin servidor ni conexión.
 *
 * Después borra `dist/componentes/`: la guía es material para quien trabaja
 * en el proyecto, no una página del portfolio publicado.
 *
 * Se ejecuta solo al final de `npm run build`. No edites el HTML resultante
 * a mano: se regenera entero en la siguiente compilación.
 */
import { readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';

// Astro puede generar páginas como `componentes/index.html` (formato directorio)
// o `componentes.html` (formato archivo). Aceptamos ambos.
const ENTRADA_DIR = join(DIST, 'componentes', 'index.html');
const ENTRADA_FILE = join(DIST, 'componentes.html');
const ENTRADA = existsSync(ENTRADA_DIR) ? ENTRADA_DIR : ENTRADA_FILE;
const SALIDA = 'guia-componentes.html';

if (!existsSync(ENTRADA)) {
  console.error(`[guía] No existe ${ENTRADA_DIR} ni ${ENTRADA_FILE}. Ejecuta antes \`astro build\`.`);
  process.exit(1);
}

const TIPOS = {
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

/** Convierte una ruta absoluta del sitio (`/_astro/x.webp`) en un data URI. */
function dataUri(ruta) {
  const extension = ruta.slice(ruta.lastIndexOf('.')).toLowerCase();
  const tipo = TIPOS[extension];
  const archivo = join(DIST, ruta.replace(/^\//, ''));
  if (!tipo || !existsSync(archivo)) return null;
  return `data:${tipo};base64,${readFileSync(archivo).toString('base64')}`;
}

function leerDist(ruta) {
  return readFileSync(join(DIST, ruta.replace(/^\//, '')), 'utf8');
}

let html = readFileSync(ENTRADA, 'utf8');
const pesos = {};

// ── Estilos, con la fuente incrustada dentro ──────────────────────────────
html = html.replace(/<link rel="stylesheet" href="(\/_astro\/[^"]+\.css)"\s*\/?>/g, (_, href) => {
  let css = leerDist(href);
  css = css.replace(/url\((\/[^)]+\.woff2)\)/g, (coincidencia, fuente) => {
    const uri = dataUri(fuente);
    pesos.fuente = true;
    return uri ? `url(${uri})` : coincidencia;
  });
  return `<style>${css}</style>`;
});

// ── Scripts externos ──────────────────────────────────────────────────────
html = html.replace(
  /<script type="module" src="(\/_astro\/[^"]+\.js)"><\/script>/g,
  (_, src) => `<script type="module">${leerDist(src)}</script>`
);

// ── Imágenes ──────────────────────────────────────────────────────────────
// `srcset` y `sizes` sobran en un archivo suelto: sin servidor no hay nada que
// negociar, y multiplicarían el peso por cada densidad.
html = html.replace(/\s(?:srcset|sizes)="[^"]*"/g, '');
html = html.replace(/src="(\/_astro\/[^"]+)"/g, (coincidencia, ruta) => {
  const uri = dataUri(ruta);
  return uri ? `src="${uri}"` : coincidencia;
});

// ── Cabecera: lo que solo tiene sentido servido desde un dominio ──────────
html = html
  .replace(/<link rel="apple-touch-icon"[^>]*>/g, '')
  .replace(/<link rel="manifest"[^>]*>/g, '')
  .replace(/<link rel="preconnect"[^>]*>/g, '')
  .replace(/<link rel="preload"[^>]*>/g, '')
  .replace(/<link rel="canonical"[^>]*>/g, '')
  // Metadatos de compartición: describen una URL que ya no se publica.
  .replace(/<meta property="og:[^"]*"[^>]*>/g, '')
  .replace(/<meta name="twitter:[^"]*"[^>]*>/g, '')
  .replace(/<meta name="robots"[^>]*>/g, '')
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '');

html = html.replace(/<link rel="icon"([^>]*)href="(\/_astro\/[^"]+)"([^>]*)>/g, (c, a, ruta, b) => {
  const uri = dataUri(ruta);
  return uri ? `<link rel="icon"${a}href="${uri}"${b}>` : c;
});

// ── Enlaces internos ──────────────────────────────────────────────────────
// Un `href="/acerca-de"` abierto con file:// apunta a la raíz del disco. Se
// les quita el href y se guarda la ruta en un atributo: siguen mostrando sus
// estados (los selectores son de elemento) pero ya no llevan a ninguna parte.
let neutralizados = 0;
html = html.replace(/<a ([^>]*?)href="(\/[^"]*)"/g, (_, antes, ruta) => {
  neutralizados++;
  return `<a ${antes}data-ruta="${ruta}" aria-disabled="true"`;
});

// ── Aviso de qué es este archivo ──────────────────────────────────────────
const aviso = `<div class="guia-aviso" role="note">
  <strong>Guía visual del sistema de diseño.</strong>
  Copia estática generada desde <code>src/pages/componentes.astro</code> al compilar el proyecto.
  Los enlaces están desactivados a propósito. No la edites a mano: se regenera con <code>npm run build</code>.
</div>
<style>
  .guia-aviso {
    max-width: var(--max-width);
    margin: var(--space-4) auto 0;
    padding: var(--space-4) var(--space-6);
    border: 1px dashed var(--border);
    border-radius: var(--radius-md);
    background-color: var(--surface);
    color: var(--fg-1);
    font-size: 0.875rem;
    line-height: 1.57;
  }
  .guia-aviso strong { color: var(--fg-0); }
  .guia-aviso code { font-size: 0.8125em; }
  [data-ruta] { cursor: default; }
</style>`;
html = html.replace('<body>', `<body>\n${aviso}`);

html = html.replace(
  /<title>[^<]*<\/title>/,
  '<title>Guía de componentes — copia local</title>'
);

writeFileSync(SALIDA, html);

// Limpia el archivo fuente según el formato de build.
if (ENTRADA === ENTRADA_DIR) {
  rmSync(join(DIST, 'componentes'), { recursive: true, force: true });
} else {
  rmSync(ENTRADA_FILE, { force: true });
}

const kb = (Buffer.byteLength(html) / 1024).toFixed(0);
console.log(
  `[guía] ${SALIDA} generada (${kb} kB, ${neutralizados} enlaces desactivados). ` +
    `dist/componentes eliminada: la guía no se publica.`
);
