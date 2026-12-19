// Normaliza los logos de aliados a un lienzo común.
//
// Llegan como los manda cada institución: de 225×224 a 1080×1350, en JPEG con
// fondo blanco o PNG con transparencia, y con cantidades de margen muy
// distintas. Puestos en fila tal cual, uno se ve el triple de grande que otro
// aunque el recuadro mida lo mismo.
//
// El tratamiento, por archivo:
//   1. `trim` recorta el margen que trae de fábrica, para que el margen lo
//      ponga esta escala y no el diseñador de cada logo;
//   2. `contain` lo mete en un área fija sin deformarlo — un escudo no se
//      estira para parecerse a un logotipo horizontal;
//   3. `extend` le devuelve un margen idéntico para todos.
//
// Salida: PNG de 480×300 con transparencia, iguales al píxel. El AVIF/WebP
// final lo hace astro:assets en el build, no este script.
//
// Los originales en assets/img/ son el archivo maestro y no se tocan.
//
//   npm run logos

import { readdirSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const DESTINO = 'src/assets/logos';

// Dónde vive cada original y con qué nombre sale. El mapa es explícito a
// propósito: los nombres de origen («descarga (2).png», «images (12).jpg») no
// dicen de quién es el logo, así que adivinarlos no es una opción.
const BASE_ALIADOS = 'assets/img/Logos de Aliados-20261218T234803Z-1-001/Logos de Aliados';
const BASE_ACREDITAN =
  'assets/img/logo de instituciones que nos acreditan-20261218T234841Z-1-001/logo de instituciones que nos acreditan';

// `escala` < 1 para los que vienen con su propio panel de fondo: sin ella ese
// panel llena el recuadro entero y el logo pesa el doble que los de al lado.
const LOGOS = [
  { de: `${BASE_ALIADOS}/Diseño sin título (1).png`, a: 'muni-arequipa-juventud.png' },
  { de: `${BASE_ALIADOS}/images (12).jpg`, a: 'educa-impacta-crece.png' },
  { de: `${BASE_ACREDITAN}/images (2).png`, a: 'senaju.png' },
  { de: `${BASE_ACREDITAN}/sinavol.png`, a: 'sinavol.png', escala: 0.8 },
  { de: `${BASE_ACREDITAN}/images (10).jpg`, a: 'gobierno-regional-arequipa.png' },
  { de: `${BASE_ACREDITAN}/descarga (2).png`, a: 'cpj-arequipa.png' },
  { de: `${BASE_ACREDITAN}/images (3).png`, a: 'coreju-arequipa.png' },
  // `images (11).jpg` es otra vez la Municipalidad Provincial de Arequipa, sin la
  // Subgerencia de Juventud. Dos escudos iguales en la misma fila se leen como un
  // error de montaje, así que se queda fuera y vale el de arriba, que además
  // nombra el área con la que se trabaja.
];

const LIENZO = { w: 480, h: 300 };
const MARGEN = 30; // idéntico para todos: es lo que iguala el peso visual
const AREA = { w: LIENZO.w - MARGEN * 2, h: LIENZO.h - MARGEN * 2 };

if (!existsSync(DESTINO)) mkdirSync(DESTINO, { recursive: true });

let hechos = 0;
for (const { de, a, escala = 1 } of LOGOS) {
  if (!existsSync(de)) {
    console.error(`  FALTA  ${de}`);
    continue;
  }

  const salida = join(DESTINO, a);
  const TRANSPARENTE = { r: 255, g: 255, b: 255, alpha: 0 };

  // Dos pasadas, no dos `resize` encadenados: el segundo `resize` vuelve a
  // escalar la salida del primero y se come el margen que acaba de ponerse.
  // Primero se ajusta el contenido —`withoutEnlargement: false` para que un
  // logo pequeño también llene su área—, y después se rellena hasta el lienzo.
  const contenido = await sharp(de)
    // Umbral alto: varios traen el margen en JPEG, donde el blanco no es
    // exactamente #fff y un trim estricto no recorta nada.
    .trim({ threshold: 20 })
    .resize(Math.round(AREA.w * escala), Math.round(AREA.h * escala), {
      fit: 'inside',
      background: TRANSPARENTE,
    })
    .png()
    .toBuffer();

  const { width, height } = await sharp(contenido).metadata();
  const libreX = LIENZO.w - width;
  const libreY = LIENZO.h - height;

  await sharp(contenido)
    .extend({
      left: Math.floor(libreX / 2),
      right: Math.ceil(libreX / 2),
      top: Math.floor(libreY / 2),
      bottom: Math.ceil(libreY / 2),
      background: TRANSPARENTE,
    })
    .png({ compressionLevel: 9 })
    .toFile(salida);

  hechos += 1;
}

const pesados = readdirSync(DESTINO).length;
console.log(`${hechos} logo(s) normalizado(s) a ${LIENZO.w}×${LIENZO.h} · ${pesados} en ${DESTINO}`);
