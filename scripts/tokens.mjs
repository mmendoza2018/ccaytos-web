// Genera src/styles/tokens.css desde tokens/tokens.json.
//
// Reglas que impone este script:
//   · solo se exportan ROLES de color, nunca primitivos: los componentes no pueden
//     consumir "la pintura", solo "el uso"
//   · un alias {a.b.c} que no existe hace FALLAR el build, no genera CSS inválido
//   · {min,max} se convierte en clamp() fluido entre 360px y 1440px
//
//   npm run tokens   (enganchado a dev y build)

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const ORIGEN = 'tokens/tokens.json';
const DESTINO = 'src/styles/tokens.css';
const VW_MIN = 360;
const VW_MAX = 1440;

const t = JSON.parse(readFileSync(ORIGEN, 'utf8'));
const errores = [];

/** Resuelve alias tipo {color.primitivo.granate-600} de forma recursiva. */
const resolver = (v, visto = new Set()) => {
  if (typeof v !== 'string' || !v.startsWith('{')) return v;
  const ruta = v.slice(1, -1);
  if (visto.has(ruta)) {
    errores.push(`referencia circular: ${ruta}`);
    return 'INVALIDO';
  }
  visto.add(ruta);
  const val = ruta.split('.').reduce((o, k) => (o ?? {})[k], t);
  if (val === undefined) {
    errores.push(`referencia inexistente: {${ruta}}`);
    return 'INVALIDO';
  }
  return resolver(typeof val === 'object' ? val.valor : val, visto);
};

/** min/max en rem -> clamp() que escala entre VW_MIN y VW_MAX. */
const fluida = ({ min, max }) => {
  const pendiente = (max - min) / (VW_MAX / 16 - VW_MIN / 16);
  const intercepto = min - pendiente * (VW_MIN / 16);
  return `clamp(${min}rem, ${intercepto.toFixed(3)}rem + ${(pendiente * 100).toFixed(3)}vw, ${max}rem)`;
};

const lineas = [];
const recorrer = (obj, prefijo = []) => {
  for (const [k, v] of Object.entries(obj)) {
    if (k.startsWith('$')) continue;
    const nombre = [...prefijo, k];
    if (v && typeof v === 'object' && 'min' in v && 'max' in v) {
      lineas.push(`  --${nombre.join('-')}: ${fluida(v)};`);
    } else if (v && typeof v === 'object' && 'valor' in v) {
      lineas.push(`  --${nombre.join('-')}: ${resolver(v.valor)};`);
    } else if (v && typeof v === 'object') {
      recorrer(v, nombre);
    } else {
      lineas.push(`  --${nombre.join('-')}: ${resolver(v)};`);
    }
  }
};

// Solo roles de color. El resto de escalas se exporta entera.
recorrer({
  color: t.color.rol,
  font: t.font,
  space: t.space,
  radius: t.radius,
  shadow: t.shadow,
  motion: t.motion,
  layout: t.layout,
});

if (errores.length) {
  console.error('\ntokens.mjs — el design system tiene referencias rotas:\n');
  for (const e of errores) console.error(`  · ${e}`);
  console.error('\nNo se generó tokens.css.\n');
  process.exit(1);
}

const cabecera = [
  '/* ============================================================',
  '   GENERADO desde tokens/tokens.json — NO EDITAR A MANO.',
  '   Cualquier cambio aquí se pierde en el próximo `npm run dev`.',
  '   Para cambiar un valor: edítalo en tokens/tokens.json y ejecuta',
  '   `npm run contraste` antes de darlo por bueno.',
  '   ============================================================ */',
].join('\n');

mkdirSync('src/styles', { recursive: true });
writeFileSync(DESTINO, `${cabecera}\n\n:root {\n${lineas.join('\n')}\n}\n`, 'utf8');

console.log(`tokens.css generado · ${lineas.length} custom properties`);
