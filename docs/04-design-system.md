# 04 · Design system — Ccaytos AQP

> Fase 4. Aprueban: técnico + cliente. DoD en `.claude/PIPELINE.md` §Fase 4.
> **Valores en `tokens/tokens.json`** — este documento explica el *porqué*; el JSON
> tiene el *qué*. `src/styles/tokens.css` se genera, no se edita.
> Verificación: `npm run contraste` → **25/25 pares, salida 0** (2026-12-10).

## Dirección visual

- **Tono:** juvenil, cálido, local y creíble. No "ONG genérica", pero tampoco agencia
  de diseño: una empresa tiene que creerles.
- **Origen de la paleta:** el logo. No se inventó nada. El apretón de manos que forma
  el Misti ya traía granate, oro y marrón, y esos son los colores de Arequipa.
- **Qué evitar:** blanco puro como fondo (frío y clínico), negro puro en texto o
  sombras (sucio sobre un fondo cálido), y verdes o azules saturados que no
  pertenezcan a la paleta de tierra.

## Color

### Primitivos

Los tres primeros se extrajeron del logo (`assets/img/Fotos/logo.jpg`) con un muestreo
de frecuencia. El resto se derivó buscando la **luminosidad mínima que cumple AA**
sobre el fondo más oscuro de la familia.

| Token | Valor | Origen |
|---|---|---|
| `granate-600` | `#9E2024` | Logo · H358 S66 L37 |
| `oro-500` | `#B48340` | Logo · H35 S48 L48 |
| `marron-800` | `#623417` | Logo · H23 S62 L24 |
| `oro-700` | `#7C641D` | Derivado: el oro de marca no es legible como texto |
| `verde-700` | `#29754F` | Derivado de los polos de voluntario |
| `crudo-50` | `#F8F5F2` | Derivado: fondo, familia del oro casi desaturada |
| `crudo-100` | `#EFE9E2` | Fondo alterno para secciones |
| `crudo-200` | `#E2D9CE` | Bordes |
| `tinta-900` | `#2D1E16` | Texto: marrón muy oscuro, no negro |
| `tinta-600` | `#6B5848` | Texto secundario |
| `azul-600` | `#1A6ACC` | Foco. Único color frío, **a propósito** |
| `blanco` | `#FFFFFF` | Texto sobre superficies de color |

### Roles verificados

Los componentes **solo consumen roles**, nunca primitivos. Cada rol que lleva texto
declara `sobre` (y `tambien_sobre` si se usa en más de un fondo) y su `minimo`, lo que
hace la verificación automatizable.

| Rol | Sobre | Ratio | Mín |
|---|---|---|---|
| `base-texto` | base-fondo / alt | 14,77 / 13,31 | 4,5 |
| `base-texto-suave` | base-fondo / alt | 6,21 / 5,59 | 4,5 |
| `accion-fondo` | base-fondo | 7,20 | 3,0 |
| `accion-texto` | accion-fondo | 7,82 | 4,5 |
| `accion-enlace` | base-fondo / alt | 7,20 / 6,49 | 4,5 |
| `foco` | base-fondo / alt | 4,86 / 4,38 | 3,0 |
| `foco-inverso` | accion / educativo / ambiental | 7,82 / 5,68 / 5,60 | 3,0 |
| `eje-social` | base-fondo / alt | 7,20 / 6,49 | 4,5 |
| `eje-educativo` | base-fondo / alt | 5,23 / 4,71 | 4,5 |
| `eje-ambiental` | base-fondo / alt | 5,15 / 4,64 | 4,5 |
| `adorno-oro` | base-fondo | 3,09 | 3,0 |
| `marca-marron` | base-fondo | 9,56 | 4,5 |

### Las tres decisiones de color

**1. El oro de marca no puede usarse para texto.** `oro-500 #B48340` da **3,09:1**
sobre crudo, por debajo del 4,5 que exige AA. Queda restringido por el sistema al rol
`adorno-oro`: superficies, iconos y bordes. Para texto existe `oro-700`. No es una
limitación inventada: es el logo, medido.

**2. Los ejes son tres hues, y el social toma el granate.** Un cuarto color rojo para
el eje social quedaría a ΔE 16 del granate de marca — dos rojos casi iguales en
pantalla se leen como un error de impresión, no como un sistema. El eje social **es**
el apretón de manos del logo, así que toma su color.

ΔE entre ejes: granate↔oro 42 · granate↔verde 87 · oro↔verde 46. Todos por encima de
25, perceptiblemente distintos.

El CTA comparte hue con el eje social pero se distingue por **tratamiento**: botón
relleno con texto blanco y posición persistente, frente a chip con borde y el nombre
del eje escrito. Lo que lo hace seguro es la regla de abajo.

> **Regla:** ningún eje se comunica solo por color. Siempre lleva su nombre escrito.
> Vale para daltonismo y vale para la ambigüedad granate-CTA / granate-social.

**3. El anillo de foco necesita dos colores.** La verificación atrapó que el azul de
foco sobre un botón granate da **1,48:1**: invisible. Por eso existe `foco-inverso`
(blanco) para superficies de color. El patrón CSS usa el que corresponde según el
fondo, nunca uno solo.

Este fallo justifica la fase entera: una revisión manual de los pares "obvios" no lo
habría encontrado, y habría llegado a producción como un sitio inoperable con teclado
sobre todos los botones principales.

### Modo oscuro

**No.** Decidido ahora y no después: duplicaría la matriz de verificación de
contraste, y el sitio es cálido y claro por identidad. Si algún día se pide, se
redefinen los **roles** bajo `prefers-color-scheme: dark`; los primitivos no se tocan.

## Tipografía

Escala fluida entre 360 px y 1440 px. **Seis niveles semánticos**, nombrados por su
papel y no por su tamaño, porque el tamaño cambia y el papel no.

| Nivel | @360px | @1440px | clamp() generado | line-height |
|---|---|---|---|---|
| `titulo-xl` | 40px | 80px | `clamp(2.5rem, 1.667rem + 3.704vw, 5rem)` | 1.02 |
| `titulo-l` | 30px | 48px | `clamp(1.9rem, 1.533rem + 1.63vw, 3rem)` | 1.08 |
| `titulo-m` | 23px | 32px | `clamp(1.45rem, 1.267rem + 0.815vw, 2rem)` | 1.15 |
| `titulo-s` | 19px | 22px | `clamp(1.2rem, 1.133rem + 0.296vw, 1.4rem)` | 1.25 |
| `cuerpo` | 16px | 18px | `clamp(1rem, 0.958rem + 0.185vw, 1.125rem)` | 1.6 |
| `nota` | 14px | 15px | `clamp(0.875rem, 0.854rem + 0.093vw, 0.9375rem)` | 1.45 |

El cuerpo nunca baja de 16px en móvil.

### Familias — propuestas, no cerradas

| Papel | Propuesta | Por qué |
|---|---|---|
| Display | **Fraunces** (variable, ejes SOFT y WONK) | Serif cálida con carácter artesanal; evoca oficio y tejido, y se aleja del aire genérico |
| Texto | **Atkinson Hyperlegible** (Braille Institute) | Diseñada para legibilidad máxima. En una ONG es coherente con lo que el sitio dice ser |

Alternativa de texto si Atkinson resulta demasiado particular vista en bloque:
**Public Sans**.

**Se deciden mirándolas en `/estilos/` con texto real, no aquí.** Ambas son libres y
se auto-hospedan en woff2 con subset latino; no se carga nada desde Google Fonts.

## Espaciado, radios, sombras

| Escala | Valores |
|---|---|
| Espaciado | `1 2 3 4 6 8 12 16 24 32` → 0,25rem … 8rem |
| Radios | `sm 4px · md 12px · lg 24px · pill 999px` |
| Sombras | 2 niveles, en `rgb(45 30 22 / …)` — **marrón, no negro**: una sombra negra sobre fondo crudo se ve sucia |

## Motion

| Token | Valor | Para qué |
|---|---|---|
| `duracion-rapida` | 150ms | hover, foco, cambios de estado |
| `duracion-media` | 320ms | entradas, transiciones entre páginas |
| `duracion-lenta` | 700ms | revelados largos ligados al scroll |
| `easing-salida` | `cubic-bezier(.22,1,.36,1)` | algo que entra o aparece |
| `easing-entrada` | `cubic-bezier(.5,0,.75,0)` | algo que sale |

## Layout

| Token | Valor |
|---|---|
| `ancho-contenido` | 68rem |
| `ancho-texto` | 34rem (≈65 caracteres por línea) |
| `gutter` | `space-4` |
| `altura-cabecera` | 4,5rem |
| `altura-barra-movil` | 4rem — la barra fija con los dos CTA |

`altura-barra-movil` existe porque la Fase 2 exige el CTA de alianzas a un clic desde
cualquier ruta. En móvil eso es una barra inferior fija, y su altura tiene que estar
en el sistema para que todas las páginas reserven ese espacio.

## Componentes base — inventario para la Fase 5′

Cada uno se construye en `/estilos/` con **todos** sus estados.

| Componente | Estados obligatorios |
|---|---|
| Botón primario / secundario | reposo · hover · **foco visible** · activo · deshabilitado · cargando |
| Enlace en texto | reposo · hover · foco · visitado |
| Campo de formulario | vacío · foco · relleno · **error con mensaje** · deshabilitado |
| Tarjeta de proyecto | con y sin imagen · título de 1 y de 3 líneas · hover |
| Tarjeta de eje | los 3 colores · hover |
| Chip de eje | los 3, **siempre con el nombre escrito** |
| Contador | estado inicial (valor final visible) · animando |
| Navegación | escritorio · móvil cerrada · móvil abierta · ruta activa |
| Barra CTA móvil | fija, 4rem |
| Dato / cifra | con período · sin dato disponible |

## Pendiente de esta fase

- **Logo en SVG.** El JPG de 2048 px sirvió para derivar la paleta y servirá de
  favicon. El trazado vectorial se hace al construir el header en la Fase 8.
- **Validar las familias tipográficas** en `/estilos/`.
- La paleta aún no se ha visto **junto a las fotos reales**. Es lo que resuelve la
  Fase 5′ y la razón de que las fuentes queden propuestas.
