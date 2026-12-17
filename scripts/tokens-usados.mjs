/**
 * Comprueba que todo `var(--token)` usado en el CSS y en los componentes EXISTE
 * en `src/styles/tokens.css`.
 *
 * Por qué hace falta: un custom property indefinido no es un error, se resuelve
 * a nada. `padding: var(--space-7)` con un token inexistente deja el padding en
 * cero sin avisar, y eso ya pasó: la escala es 1-2-3-4-6-8-12-16-24-32 y escribí
 * 5, 7 y 10. Falla el build, que es lo único que lo impide repetirse.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const tokens = new Set(
  [...readFileSync('src/styles/tokens.css', 'utf8').matchAll(/^\s*(--[a-z0-9-]+)\s*:/gim)].map(
    (m) => m[1]
  )
);

// Los que define el propio componente, no `tokens.css`: se declaran y se usan
// en el mismo archivo, así que no son un error.
const locales = /^--_/;

// `var(--font-size-${n})` deja el nombre cortado al hacer la expresión regular:
// no es un token, es una plantilla. Se ignora.
const plantilla = /-$/;

const archivos = [];
const recorrer = (dir) => {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) recorrer(p);
    else if (['.css', '.astro'].includes(extname(p))) archivos.push(p);
  }
};
recorrer('src');

// Declaradas en cualquier parte de `src`, no solo en el archivo que las usa:
// `--i` se fija en el marcado con `style="--i: 3"` y se lee desde el CSS.
const declaradas = new Set();
for (const f of archivos) {
  for (const m of readFileSync(f, 'utf8').matchAll(/(--[a-z0-9-]+)\s*:/g)) declaradas.add(m[1]);
}

const fallos = [];
for (const f of archivos) {
  for (const m of readFileSync(f, 'utf8').matchAll(/var\(\s*(--[a-z0-9-]+)/g)) {
    const t = m[1];
    if (tokens.has(t) || locales.test(t) || plantilla.test(t) || declaradas.has(t)) continue;
    fallos.push(`${f}: var(${t}) no existe en tokens.css ni se declara en ninguna parte`);
  }
}

if (fallos.length) {
  console.error(`\n${fallos.length} token(s) inexistente(s):\n`);
  for (const f of [...new Set(fallos)]) console.error('  ·', f);
  console.error('\nUn token indefinido se resuelve a NADA, no a un error.\n');
  process.exit(1);
}
console.log(`${tokens.size} tokens · todas las referencias existen`);
