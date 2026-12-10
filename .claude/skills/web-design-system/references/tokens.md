# Tokens: escalas, fórmulas y verificación

## Estructura de `tokens/tokens.json`

```json
{
  "$meta": { "version": 1, "cliente": "<nombre>", "actualizado": "AAAA-MM-DD" },
  "color": {
    "primitivo": { "crudo-100": "#F7F3EC", "granate-600": "#7A1F2B" },
    "rol": {
      "base-fondo":      { "valor": "{color.primitivo.crudo-100}", "sobre": null },
      "base-texto":      { "valor": "#1B1714", "sobre": "base-fondo", "minimo": 4.5 },
      "accion-fondo":    { "valor": "{color.primitivo.granate-600}", "sobre": null },
      "accion-texto":    { "valor": "#FFFFFF", "sobre": "accion-fondo", "minimo": 4.5 }
    }
  },
  "font": {
    "family": { "titulo": "…", "texto": "…" },
    "size": { "titulo-xl": { "min": 2.5, "max": 6, "unidad": "rem" } },
    "weight": { "normal": 400, "fuerte": 700 },
    "leading": { "apretado": 1.05, "normal": 1.5 }
  },
  "space": { "1": "0.25rem", "2": "0.5rem", "4": "1rem" },
  "radius": { "sm": "4px", "md": "12px", "pill": "999px" },
  "shadow": { "sm": "…", "md": "…" },
  "motion": {
    "duracion": { "rapida": "150ms", "media": "320ms", "lenta": "700ms" },
    "easing": { "salida": "cubic-bezier(.22,1,.36,1)", "entrada": "cubic-bezier(.5,0,.75,0)" }
  },
  "layout": { "ancho-contenido": "68rem", "ancho-texto": "34rem", "gutter": "{space.4}" }
}
```

Dos niveles de color a propósito:
- **primitivo**: la pintura (`granate-600`). Puede cambiar en un rediseño.
- **rol**: el uso (`accion-fondo`). Es lo que consumen los componentes.

Los componentes **solo** usan roles. Si un componente referencia un primitivo, el
rediseño se vuelve una cacería.

Cada rol de texto declara `sobre` (el rol de fondo con el que se usa) y `minimo` (el
ratio exigido). Eso hace la verificación de contraste automatizable.

## Tipografía fluida

Fórmula para pasar de `min`/`max` en rem a un `clamp()` que escale entre dos anchos de
viewport (por defecto 360px y 1440px):

```
pendiente = (max - min) / (1440/16 - 360/16)
intercepto = min - pendiente * (360/16)
clamp( {min}rem, {intercepto}rem + {pendiente*100}vw, {max}rem )
```

Ejemplo: `min: 2.5`, `max: 6` →
`clamp(2.5rem, 1.33rem + 5.19vw, 6rem)`

Reglas:
- Nombrar por **nivel semántico** (`titulo-xl`, `titulo-l`, `cuerpo`, `nota`), nunca
  por tamaño (`text-32`). El tamaño cambia; el nivel no.
- Máximo 6 niveles. Más niveles = jerarquía ilegible.
- `line-height` sin unidad y más apretado cuanto mayor el tamaño.
- Verificar que el nivel más pequeño no baja de 16px efectivos en móvil.
- `ancho-texto` ≈ 60-75 caracteres por línea: es un token de layout, no una decisión
  por componente.

## Contraste

Verificación de todos los pares declarados en `tokens.json`. Guardar como
`scripts/contraste.mjs` y correr con `node scripts/contraste.mjs`:

```js
import { readFileSync } from 'node:fs';

const lum = hex => {
  const [r, g, b] = hex.replace('#', '').match(/../g)
    .map(h => parseInt(h, 16) / 255)
    .map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

const t = JSON.parse(readFileSync('tokens/tokens.json', 'utf8'));
const resolver = v => v.startsWith('{')
  ? v.slice(1, -1).split('.').reduce((o, k) => o[k], t)
  : v;

let fallos = 0;
for (const [nombre, def] of Object.entries(t.color.rol)) {
  if (!def.sobre) continue;
  const fg = resolver(def.valor);
  const bg = resolver(t.color.rol[def.sobre].valor);
  const r = ratio(fg, bg);
  const ok = r >= (def.minimo ?? 4.5);
  if (!ok) fallos++;
  console.log(`${ok ? 'OK ' : 'FALLA'}  ${nombre} sobre ${def.sobre}: ${r.toFixed(2)}:1 (mín ${def.minimo ?? 4.5})`);
}
process.exit(fallos ? 1 : 0);
```

Umbrales AA: **4.5:1** texto normal, **3:1** texto ≥ 24px o ≥ 18.66px en negrita, y
**3:1** para bordes de componentes de interfaz y estados de foco.

Lo que la gente olvida verificar:
- texto sobre imagen (medir contra el punto más claro de la imagen, no el promedio),
- texto de marcador de posición en campos de formulario,
- el anillo de foco contra el fondo,
- estados `hover` y `deshabilitado`,
- texto blanco sobre colores "cálidos medios" (mostaza, terracota): casi nunca pasa.

## Salida de `tokens.css`

```css
/* GENERADO desde tokens/tokens.json — no editar a mano */
:root {
  --color-base-fondo: #F7F3EC;
  --color-accion-fondo: #7A1F2B;
  --font-size-titulo-xl: clamp(2.5rem, 1.33rem + 5.19vw, 6rem);
  --space-4: 1rem;
  --motion-duracion-media: 320ms;
}
```

Si el proyecto necesita modo oscuro, los **roles** se redefinen bajo
`@media (prefers-color-scheme: dark)`; los primitivos no se tocan. Decidir si hay modo
oscuro en la Fase 4, no después: añade una variante a cada verificación de contraste.
