// Copia los woff2 del subset `latin` de los paquetes de fontsource a public/fuentes/.
//
// Por qué copiar en vez de importar el CSS del paquete:
//   · cero dependencia en tiempo de ejecución — los paquetes son solo el origen
//   · controlamos font-display, unicode-range y qué fuente se precarga
//   · no se descarga nada de un CDN de terceros
//
//   npm run fuentes   (manual: solo hace falta al cambiar de familia)

import { copyFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const DESTINO = 'public/fuentes';

// Pesos medidos el 2026-12-10 (subset latin, woff2):
//   fraunces full 118 KB · opsz 65 · soft 60 · wght 35
//   atkinson 400 16 KB + 700 17 KB (no es variable)
//   public-sans wght 26 KB
//
// Se usa la variante `wght` de Fraunces (35 KB) y no la `full` (118 KB): los ejes
// SOFT y WONK los fijaríamos una vez y nunca los animaríamos, así que no justifican
// 83 KB extra en la fuente que bloquea el titular.
const FAMILIAS = [
  // [paquete, patrón de los archivos que queremos, nombre de salida]
  ['@fontsource-variable/fraunces', /^fraunces-latin-wght-normal\.woff2$/, 'fraunces-variable'],
  ['@fontsource/atkinson-hyperlegible', /^atkinson-hyperlegible-latin-(400|700)-normal\.woff2$/, 'atkinson'],
  ['@fontsource-variable/public-sans', /^public-sans-latin-wght-normal\.woff2$/, 'public-sans-variable'],
];

mkdirSync(DESTINO, { recursive: true });
const copiados = [];

for (const [paquete, patron, salida] of FAMILIAS) {
  const dir = join('node_modules', paquete, 'files');
  if (!existsSync(dir)) {
    console.error(`  falta ${paquete} — ejecuta npm install`);
    process.exitCode = 1;
    continue;
  }
  const archivos = readdirSync(dir).filter((f) => patron.test(f));
  if (!archivos.length) {
    console.error(`  ${paquete}: ningún archivo coincide con ${patron}`);
    console.error(`     disponibles: ${readdirSync(dir).slice(0, 8).join(', ')}…`);
    process.exitCode = 1;
    continue;
  }
  for (const f of archivos) {
    // conservar el peso en el nombre cuando no es variable
    const peso = f.match(/-(\d00)-/)?.[1];
    const destino = peso ? `${salida}-${peso}.woff2` : `${salida}.woff2`;
    copyFileSync(join(dir, f), join(DESTINO, destino));
    copiados.push(destino);
  }
}

console.log(`\nfuentes copiadas a ${DESTINO}/`);
for (const c of copiados) console.log(`  · ${c}`);
console.log(
  '\nRecuerda: las declaraciones @font-face viven en src/styles/base.css, a mano.\n'
);
