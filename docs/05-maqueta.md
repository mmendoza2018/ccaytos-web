# 05′ · Maqueta en código — styleguide

> Fase 5′. Aprueba: cliente. DoD en `.claude/PIPELINE.md` §Fase 5′.
> Sustituye a la antigua Fase 5 (Figma) — ver ADR-0002 y ADR-0003.

## Dónde está

```
npm run dev   →   http://localhost:4321/estilos/
```

No es Apache: el build apunta a la raíz de un dominio, así que servido desde
`localhost/PHP/PAGINAS/ccaytos/` las rutas absolutas se romperían.

La página lleva `noindex` y está excluida del sitemap.

## Qué es

La **puerta de diseño** del proyecto. Importa los componentes reales de
`src/components/ui/`, los mismos que usarán las páginas: una styleguide con HTML
escrito a mano no probaría nada, sería un Figma más pero en HTML.

Los ratios de contraste se calculan en el frontmatter desde `tokens/tokens.json`,
en tiempo de build. Cero KB de JavaScript.

## Contenido

| Sección | Qué muestra |
|---|---|
| Color | Los 25 pares de rol × fondo con su ratio medido y su mínimo |
| | La demostración del par que **falla a propósito**: oro-500 como texto, 3,09:1 |
| | Los tres chips de eje, con el nombre siempre escrito |
| Tipografía | Los 6 niveles a tamaño real + comparador de las 3 familias candidatas |
| Espaciado | La escala visualizada |
| Botones | reposo · secundario · deshabilitado · cargando · enlace con forma de botón |
| Formularios | vacío · con ayuda · relleno · **error con mensaje** · deshabilitado · textarea |
| Tarjetas | los 3 ejes · título de 3 líneas · sin eje ni resumen |
| Cifras | con período · **estado «sin dato»** (hoy ninguna cifra tiene respaldo) |
| Fotos | la paleta junto a fotos reales + texto sobre superficie granate |

## Verificación hecha (2026-12-10)

| Prueba | Resultado |
|---|---|
| `npm run contraste` | 25/25, salida 0 |
| `npm run build` | sin errores · 17 páginas |
| **JavaScript enviado al navegador** | **0 archivos** |
| Capas CSS en orden | reset → base → layout → componentes → utilidades → motion |
| Valores literales de color en componentes | 0 |
| Foco con teclado sobre botón granate | anillo **blanco**, 3px, visible |
| Móvil 390 px | sin scroll horizontal · nada se desborda · cuerpo 16px · H1 80→41px |
| Menú móvil | abre, 5 enlaces, no desborda, objetivo táctil 46px |
| Barra CTA fija | 72px, y `main` reserva exactamente 72px |
| `prefers-reduced-motion` | 2 reglas activas, incluida la de view transitions |

## Tres bugs que encontró esta fase

1. **El icono `⚠` aparecía en campos sin error.** `.campo__error { display: flex }`
   gana al `[hidden]` del navegador. Arreglado en `reset.css` con
   `[hidden] { display: none !important; }` — afecta a todo el sitio, no solo al
   formulario.
2. **La barra de CTA tapaba 15 px del final de cada página**: medía 79 px pero `main`
   reservaba 64. Ahora la barra tiene altura **exacta** del token y `main` reserva el
   mismo `calc()`, así no pueden divergir.
3. **No había navegación en móvil.** La nav de escritorio se ocultaba y no la
   sustituía nada. Añadido `MenuMovil.astro` con `<details>/<summary>` nativo:
   0 KB de JS, funciona con teclado y sin JavaScript.

## Decisiones pendientes de tu aprobación

1. **La familia de texto.** La styleguide compara Atkinson Hyperlegible (propuesta,
   33 KB) con Public Sans (alternativa, 26 KB) en el mismo párrafo. Atkinson está
   diseñada por el Braille Institute para legibilidad máxima.
2. **Fraunces en variante solo-peso** (35 KB) en lugar de la completa (118 KB): los
   ejes SOFT y WONK se fijarían una vez y no se animarían nunca.
3. **El botón «Únete como voluntario» parte en dos líneas en móvil** dentro de la
   barra fija, y queda desigual frente a «Aliémonos». Cabe y es accesible, pero
   convendría un texto más corto («Únete»).

## Pendiente para la Fase 8

- Cerrar el menú móvil con `Escape` (~150 bytes de JS; `<details>` no lo hace solo).
- Logo en SVG para la cabecera y el favicon.
- Estados vacíos de `/noticias/` y `/galeria/` maquetados en sus propias rutas.

## Aprobación

| Qué | Fecha | Quién |
|---|---|---|
| Styleguide completa | ✅ 2026-12-10 | Miguel (TEC) |
| Familia tipográfica | ✅ 2026-12-10 | Fraunces + Atkinson Hyperlegible |
| CTA secundario | ✅ 2026-12-10 | «Únete» en móvil, «Únete como voluntario» en escritorio |

**Pendiente de que el cliente la vea.** Miguel aprobó para desbloquear la Fase 8; si
Ccaytos pide cambios de dirección visual, se ajusta aquí y se propaga a las rutas ya
maquetadas (de momento solo `/nosotros/`).
