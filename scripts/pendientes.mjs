// Audita los placeholders del código.
//
// Dos formatos válidos:
//
//   PENDIENTE(persona, AAAA-MM-DD): descripción   → contenido que debe traer alguien
//   PENDIENTE(fase-N): descripción                → trabajo nuestro, lo rastrea el pipeline
//
// El primero es para lo que depende de terceros: necesita una persona y una fecha,
// o se nos olvida. El segundo es para maquetación pendiente: la fase es el
// seguimiento, y ponerle una fecha inventada sería precisión falsa.
//
// Cualquier otra cosa FALLA: es deuda oculta.
//
// También caza texto provisional que no debería llegar a producción.
//
//   npm run pendientes

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const RAICES = ['src', 'public'];
const IGNORAR = new Set(['node_modules', 'dist', '.git', '.astro', 'fotos', 'fotos-muestra', 'fuentes']);
const EXTENSIONES = new Set(['.astro', '.md', '.mdx', '.html', '.css', '.js', '.ts', '.json', '.txt']);

const RE_PENDIENTE = /PENDIENTE\(\s*([^,)]*?)\s*(?:,\s*([^)]*?)\s*)?\)\s*:?\s*([^\n*<]*)/g;
const RE_LOREM = /\blorem ipsum\b|\bdolor sit amet\b/gi;
const RE_PRUEBA = /\bejemplo\.com\b|\btest@|\b999[\s-]?999[\s-]?999\b|\bxxx+\b/gi;

const archivos = [];
const recorrer = (dir) => {
  for (const entrada of readdirSync(dir)) {
    if (IGNORAR.has(entrada)) continue;
    const p = join(dir, entrada);
    if (statSync(p).isDirectory()) recorrer(p);
    else if (EXTENSIONES.has(extname(entrada))) archivos.push(p);
  }
};
for (const r of RAICES) {
  try { recorrer(r); } catch {}
}

const pendientes = [];
const lorem = [];
const prueba = [];

for (const archivo of archivos) {
  const texto = readFileSync(archivo, 'utf8');
  const lineas = texto.split('\n');

  for (const m of texto.matchAll(RE_PENDIENTE)) {
    const linea = texto.slice(0, m.index).split('\n').length;
    const dueno = (m[1] || '').trim();
    const fecha = (m[2] || '').trim();
    const esFase = /^fase-\d+$/.test(dueno);
    pendientes.push({
      archivo, linea,
      dueno: dueno || null,
      esFase,
      fecha: /^\d{4}-\d{2}-\d{2}$/.test(fecha) ? fecha : null,
      texto: (m[3] || '').trim().slice(0, 60),
    });
  }

  lineas.forEach((l, i) => {
    if (RE_LOREM.test(l)) lorem.push(`${archivo}:${i + 1}`);
    if (RE_PRUEBA.test(l)) prueba.push(`${archivo}:${i + 1}  ${l.trim().slice(0, 60)}`);
  });
}

const deFase = pendientes.filter((p) => p.esFase);
const huerfanos = pendientes.filter((p) => !p.esFase && (!p.dueno || !p.fecha));
const gestionados = pendientes.filter((p) => !p.esFase && p.dueno && p.fecha);
const hoy = new Date().toISOString().slice(0, 10);
const vencidos = gestionados.filter((p) => p.fecha < hoy);

console.log(`\nPendientes — ${archivos.length} archivos revisados\n`);

if (gestionados.length) {
  console.log(`  Gestionados (${gestionados.length}):`);
  for (const p of gestionados) {
    const marca = p.fecha < hoy ? 'VENCIDO' : '       ';
    console.log(`    ${marca} ${p.dueno} · ${p.fecha} · ${p.archivo}:${p.linea}`);
    if (p.texto) console.log(`              ${p.texto}`);
  }
  console.log('');
}

if (deFase.length) {
  const porFase = {};
  for (const p of deFase) (porFase[p.dueno] ??= []).push(p);
  console.log(`  Maquetación pendiente, rastreada por el pipeline (${deFase.length}):`);
  for (const [fase, items] of Object.entries(porFase)) {
    console.log(`    ${fase}: ${items.length} — ${items.map((i) => i.archivo.replace(/^src.pages./, '')).join(', ')}`);
  }
  console.log('');
}

if (huerfanos.length) {
  console.error(`  FALLA — sin dueño o sin fecha (${huerfanos.length}):`);
  for (const p of huerfanos) {
    const falta = [!p.dueno && 'dueño', !p.fecha && 'fecha'].filter(Boolean).join(' y ');
    console.error(`    ${p.archivo}:${p.linea} — falta ${falta}`);
    if (p.texto) console.error(`        ${p.texto}`);
  }
  console.error('');
}

if (lorem.length) {
  console.error(`  FALLA — lorem ipsum (${lorem.length}):`);
  for (const l of lorem) console.error(`    ${l}`);
  console.error('');
}

if (prueba.length) {
  console.error(`  AVISO — posible dato de prueba (${prueba.length}):`);
  for (const l of prueba) console.error(`    ${l}`);
  console.error('');
}

const fallos = huerfanos.length + lorem.length;
console.log(
  `${gestionados.length} gestionado(s) · ${vencidos.length} vencido(s) · ` +
    `${huerfanos.length} sin dueño o fecha · ${lorem.length} lorem\n`
);

if (fallos) {
  console.error('No se puede lanzar con pendientes sin dueño ni con lorem ipsum.\n');
}
process.exit(fallos ? 1 : 0);
