// Copia las fotos de assets/img/Fotos/ a src/assets/fotos/ con nombres normalizados.
//
// COPIA, no mueve: los originales son el archivo maestro y no se tocan.
// Los nombres actuales llevan espacios y tildes, que rompen URLs; y cinco archivos
// colisionan en dos nombres al normalizar (se resuelven con sufijo numérico).
// La conversión a AVIF/WebP la hace astro:assets en el build, no este script.
//
// Inventario completo en docs/03-contenido.md §Inventario de fotos.
//
//   npm run fotos

import { readdirSync, copyFileSync, mkdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, basename } from 'node:path';

const ORIGEN = 'assets/img/Fotos';
const DESTINO = 'src/assets/fotos';
const DOCS = 'public/docs';

// No son contenido fotográfico:
const EXCLUIR = [
  /^Captura de pantalla/i, // captura, no foto
  /^logo\./i, // la marca va aparte
];
// Documentos, no fotos: van a public/docs/ para poder enlazarlos como PDF/imagen
const DOCUMENTOS = [/^Constancia SENAJU/i];

const slug = (nombre) =>
  basename(nombre, extname(nombre))
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '') // quitar tildes
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-+/g, '-')
    .toLowerCase();

if (!existsSync(ORIGEN)) {
  console.error(`No existe ${ORIGEN}`);
  process.exit(1);
}

const todos = readdirSync(ORIGEN).filter((f) => statSync(join(ORIGEN, f)).isFile());

const documentos = todos.filter((f) => DOCUMENTOS.some((r) => r.test(f)));
const excluidos = todos.filter((f) => EXCLUIR.some((r) => r.test(f)));
const fotos = todos.filter(
  (f) => !documentos.includes(f) && !excluidos.includes(f)
);

// resolver colisiones de slug con sufijo numérico estable (orden alfabético)
const cuenta = {};
for (const f of fotos) {
  const s = slug(f);
  cuenta[s] = (cuenta[s] ?? 0) + 1;
}
const usados = {};
const plan = fotos.map((f) => {
  const s = slug(f);
  let destino;
  if (cuenta[s] > 1) {
    usados[s] = (usados[s] ?? 0) + 1;
    destino = `${s}-${usados[s]}${extname(f).toLowerCase()}`;
  } else {
    destino = `${s}${extname(f).toLowerCase()}`;
  }
  return { origen: f, destino, colision: cuenta[s] > 1 };
});

mkdirSync(DESTINO, { recursive: true });
mkdirSync(DOCS, { recursive: true });

for (const { origen, destino } of plan) {
  copyFileSync(join(ORIGEN, origen), join(DESTINO, destino));
}
for (const d of documentos) {
  copyFileSync(join(ORIGEN, d), join(DOCS, `${slug(d)}${extname(d).toLowerCase()}`));
}

const colisiones = plan.filter((p) => p.colision);
console.log(`\nfotos: ${plan.length} copiadas a ${DESTINO}/`);
console.log(`documentos: ${documentos.length} a ${DOCS}/`);
console.log(`excluidos: ${excluidos.length} (${excluidos.join(', ') || '—'})`);
if (colisiones.length) {
  console.log(`\ncolisiones de nombre resueltas con sufijo (${colisiones.length}):`);
  for (const c of colisiones) console.log(`  ${c.origen}  ->  ${c.destino}`);
  console.log(
    '\n  Pendiente (faltante 14): confirmar si son duplicados o fotos distintas.'
  );
}
console.log('');
