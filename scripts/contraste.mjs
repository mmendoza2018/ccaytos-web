// Verifica el contraste de todos los roles de color declarados en tokens/tokens.json.
// Un rol se verifica solo si declara `sobre`. Si no lo declara, se avisa: un rol de
// color sin par declarado convierte esta verificación en decorativa.
// Sale con código 1 si algún par incumple su mínimo.  ->  npm run contraste

import { readFileSync } from 'node:fs';

const t = JSON.parse(readFileSync('tokens/tokens.json', 'utf8'));

const lum = (hex) => {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

const resolver = (v, visto = new Set()) => {
  if (typeof v !== 'string') throw new Error(`valor no textual: ${JSON.stringify(v)}`);
  if (!v.startsWith('{')) return v;
  const ruta = v.slice(1, -1);
  if (visto.has(ruta)) throw new Error(`referencia circular: ${ruta}`);
  visto.add(ruta);
  const val = ruta.split('.').reduce((o, k) => (o ?? {})[k], t);
  if (val === undefined) throw new Error(`referencia inexistente: {${ruta}}`);
  return resolver(typeof val === 'object' ? val.valor : val, visto);
};

const roles = t.color.rol;
let fallos = 0;
let sinPar = [];
const filas = [];

for (const [nombre, def] of Object.entries(roles)) {
  let fg;
  try {
    fg = resolver(def.valor);
  } catch (e) {
    console.error(`ERROR  ${nombre}: ${e.message}`);
    fallos++;
    continue;
  }

  if (!def.sobre) {
    sinPar.push(nombre);
    continue;
  }

  const minimo = def.minimo ?? 4.5;

  // el fondo principal, mas cualquier fondo adicional declarado en `tambien_sobre`
  for (const nombreFondo of [def.sobre, ...(def.tambien_sobre ?? [])]) {
    const rolFondo = roles[nombreFondo];
    if (!rolFondo) {
      console.error(`ERROR  ${nombre}: declara sobre "${nombreFondo}", que no es un rol`);
      fallos++;
      continue;
    }
    const bg = resolver(rolFondo.valor);
    const r = ratio(fg, bg);
    const ok = r >= minimo;
    if (!ok) fallos++;
    filas.push({ nombre, sobre: nombreFondo, fg, bg, r, minimo, ok });
  }
}

const ancho = Math.max(...filas.map((f) => f.nombre.length + f.sobre.length)) + 7;
console.log('\nContraste de los roles de color — tokens/tokens.json\n');
for (const f of filas) {
  const etiqueta = `${f.nombre} sobre ${f.sobre}`.padEnd(ancho);
  const r = `${f.r.toFixed(2)}:1`.padStart(8);
  console.log(`  ${f.ok ? 'OK   ' : 'FALLA'} ${etiqueta} ${r}   min ${f.minimo}   ${f.fg} / ${f.bg}`);
}

const fondosUsados = new Set(filas.map((f) => f.sobre));
const fondosHuerfanos = Object.keys(roles).filter(
  (n) => /fondo/.test(n) && !fondosUsados.has(n)
);
if (fondosHuerfanos.length) {
  console.error(`
  FALLA  fondos sin ningun texto verificado encima:`);
  for (const n of fondosHuerfanos) console.error(`    · ${n}`);
  fallos += fondosHuerfanos.length;
}

if (sinPar.length) {
  console.log(`\n  Sin par declarado (no verificables, revisar a mano si llevan texto):`);
  for (const n of sinPar) console.log(`    · ${n}`);
}

console.log(
  `\n${filas.length - fallos}/${filas.length} pares cumplen · ${fallos} fallo(s)\n`
);
process.exit(fallos ? 1 : 0);
