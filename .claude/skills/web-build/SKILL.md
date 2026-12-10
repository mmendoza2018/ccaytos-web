---
name: web-build
description: Construcción del sitio estático — scaffold del proyecto (Astro o Vite multipágina), estructura de carpetas, layout base con SEO y JSON-LD, convenciones de CSS puro por capas, colecciones de contenido en Markdown, formularios sin backend (Google Apps Script, honeypot, Turnstile), CI y despliegue a GitHub Pages con dominio propio. Úsalo en las Fases 7, 8 y 9, o al crear una ruta, un componente, un formulario, el workflow de deploy o al configurar el dominio.
---

# Construcción

Cubre las fases 7 (base técnica), 8 (páginas) y la parte de implementación de la 9.

## Antes de escribir una línea

1. ¿La puerta de diseño de esta sección está aprobada? Si no, no se maqueta.
2. ¿El contenido existe o está marcado como `PENDIENTE(dueño, fecha)`?
3. ¿El frame de Figma está leído? (No una captura: el frame.)
4. ¿Los tokens que necesito existen en `tokens/tokens.json`?

Si alguna respuesta es no, eso es el trabajo, no maquetar.

## Estructura del proyecto

Estructura de referencia completa (Astro en la raíz del repo del cliente), scripts de
`package.json`, configuración y el generador de tokens: `references/astro.md`.

Esencial:

```
src/pages/          una ruta = un archivo; sin router en el cliente
src/layouts/        BaseLayout con <head>, header, footer
src/components/     ui/ · seo/ · secciones/
src/content/        Markdown de colecciones (noticias, proyectos)
src/data/           JSON de datos que el cliente actualiza
src/styles/         tokens.css (generado) + capas
src/scripts/        JS vanilla, uno por efecto, cargado donde se usa
public/             CNAME, robots.txt, favicon, og/, docs/
tokens/tokens.json  fuente de verdad del design system
scripts/            tokens.mjs, contraste.mjs
```

## CSS: capas y orden

```css
@layer reset, base, layout, componentes, utilidades, motion;
```

Reglas:
- Un archivo por componente, importado en su propio `.astro` o en el índice de capas.
- **Cero valores literales.** Color, espaciado, radio, duración: siempre `var(--token)`.
- Clases con nombre semántico del dominio (`.eje`, `.dato`, `.aliado`), no utilidades
  tipo framework.
- `:where()` para bajar especificidad en selectores de base.
- Container queries antes que media queries cuando el componente deba adaptarse a su
  contenedor y no al viewport.
- `motion` es la última capa: puede sobrescribir, y se puede apagar entera bajo
  `prefers-reduced-motion`.

## Layout base y SEO por ruta

Todo lo que va en `<head>`, el componente `<Seo>`, el JSON-LD y el sitemap:
`references/astro.md` §SEO. Cada ruta pasa `title`, `description`, `canonical`,
imagen OG y tipo de JSON-LD según `docs/02-ia-sitemap.md`. Un valor por defecto que se
olvide cambiar es peor que un valor vacío: el componente `<Seo>` debe **fallar el
build** si falta `title` o `description`.

## HTML semántico

| En vez de | Usar |
|---|---|
| `div` de sección | `<section>` con `aria-labelledby` apuntando a su encabezado |
| `div` clicable | `<a>` o `<button>` |
| `div` de navegación | `<nav aria-label="…">` |
| `br` para separar | margen o `<p>` |
| Encabezado por tamaño | Encabezado por jerarquía; el tamaño lo da el token |

Un solo `<h1>` por página. Enlace "Saltar al contenido" como primer elemento enfocable.

## Contenido en Markdown

Colecciones con esquema validado: si el cliente escribe mal un campo, el build falla
en lugar de publicar una página rota. Esquemas y ejemplos en `references/astro.md`
§Colecciones.

## Formularios sin backend

Google Apps Script → hoja de cálculo, con honeypot y Turnstile. Código completo del
endpoint, del cliente y del antispam: `references/formularios.md`.

Requisitos no negociables de cualquier formulario:
- `<label>` real asociado a cada campo (no marcador de posición como etiqueta)
- Mensajes de error junto al campo, con `aria-describedby` y `aria-invalid`
- Estado de envío y de éxito visibles sin recargar, anunciados con `aria-live`
- Alternativa no-formulario siempre visible (WhatsApp, correo): si el endpoint cae, el
  cliente no pierde el contacto
- Aviso de privacidad enlazado
- Funciona sin JS, aunque sea con recarga de página

## Despliegue

GitHub Pages con dominio propio, workflow de Actions, DNS, HTTPS y los errores
clásicos (`base`, barra final, CNAME borrado en cada deploy): `references/deploy.md`.

## Al terminar una ruta (DoD de Fase 8)

- [ ] Fiel al frame en 1440 y 390
- [ ] Un `<h1>`, jerarquía correcta, landmarks
- [ ] `<Seo>` completo según Fase 2, JSON-LD validado
- [ ] Navegable con teclado, foco visible, `alt` en imágenes
- [ ] Sin valores literales en el CSS
- [ ] Sin `PENDIENTE(` sin dueño
- [ ] Lighthouse SEO ≥ 95 y a11y ≥ 95
