# Plan de proyecto — Web institucional Ccaytos AQP

> ## ⚠️ Documento fundacional — referencia histórica
>
> Este es el análisis original del proyecto (09/12/2026). Su contenido se repartió en
> artefactos vivos el 09/12/2026:
>
> | Sección de este documento | Vive ahora en |
> |---|---|
> | §0-2 concepto, objetivos, dirección visual | `docs/00-brief.md` |
> | §3 mapa del sitio y estructura de la home | `docs/02-ia-sitemap.md` |
> | §4.2 investigación de referencias | `docs/01-referencias.md` (pendiente) |
> | §5 tecnologías y decisión de stack | `docs/adr/0001-stack-mpa-astro-css-puro.md` |
> | §4.1, §5.4, §5.3, §7, §8 (el *cómo*) | `.claude/skills/*` |
> | §6 estructura del repo | `.claude/skills/web-build/references/astro.md` |
> | §9 fases | `.claude/PIPELINE.md` (con puertas y DoD) |
> | §10 contenido pendiente | `docs/03-contenido.md` + bloqueos en `docs/ESTADO.md` |
> | §11 CLAUDE.md sugerido | `CLAUDE.md` (ampliado) |
>
> **Cuando este documento contradiga un artefacto de fase o un ADR, manda el
> artefacto.** No se edita este archivo para registrar decisiones nuevas: para eso
> está `/wf:adr`.

> Documento base para arrancar el proyecto en Claude Code (CLI).
> Autor: Miguel Mendoza · Fecha: 09/12/2026
> Fuente de contenido: *Documento guía para el desarrollo de la página web institucional de Ccaytos AQP* (PDF de la organización).

---

## 0. Resumen ejecutivo

- **Concepto:** "Un hilo que se vuelve tejido". *Ccaito / gaytu* = hilo o cordón de lana en el habla loncca arequipeña. Cada voluntario es un hilo; juntos forman un tejido fuerte. Ese hilo es el hilo conductor **visual** (una línea que recorre y une las secciones) y **narrativo** de la web.
- **Inspiración principal de flujo y estilo:** Ori Scan 2.0 de KOJI (landing de conversión, 3D con Spline, scroll horizontal, scroll suave, preloader). Inspiración conceptual: Species in Pieces, QADRI (hilo que une capítulos), "Unwoven" (imágenes que se deshilachan).
- **Decisión de arquitectura:** sitio **multipágina estático (MPA)** con rutas reales (`/nosotros/`, `/contacto/`…) para que el SEO sea sólido. La home es la experiencia "hilo" que lo resume todo; cada sección tiene además su propia página indexable.
- **Tecnología:** HTML semántico + **CSS puro** como base (scroll-driven animations y view transitions nativas). JS mínimo y librerías solo donde el CSS no llega (GSAP, Lenis, Spline), y **solo después de investigar** qué usan las webs de referencia.
- **Build / enrutador:** **Astro** (recomendado) como generador estático: da rutas por archivos, componentes para header/footer, sitemap y Markdown para noticias, y **entrega HTML + CSS puros, sin JS por defecto**. Alternativa sin framework: Vite multi-page (ver §5.2).
- **Diseño:** en **Figma**, trabajado desde Claude Code con el **Figma MCP** (lectura de diseño → código, y escritura en el canvas).
- **Hosting:** **GitHub Pages** + dominio propio, despliegue automático con GitHub Actions.

---

## 1. Objetivos de la web

| Objetivo | Público | Cómo lo medimos |
|---|---|---|
| Visibilidad e identidad | Comunidad, jóvenes de Arequipa | Visitas, tiempo en página, shares |
| **Conseguir alianzas** (prioridad del documento) | Empresas, municipalidades, ONG, colegios | Envíos del formulario de alianzas |
| Donaciones | Personas y empresas | Clics en "Dona" / contactos por WhatsApp |
| Captar voluntarios | Jóvenes | Formulario "Únete" |
| Transparencia | Aliados y donantes | Descargas de informes |

**Regla UX nº 1:** el efecto "wow" engancha, pero **una empresa tiene que llegar al formulario de alianzas en un clic** desde cualquier punto. Dos botones fijos en todas las páginas: **"Únete como voluntario"** y **"Aliémonos / Dona"**.

---

## 2. Concepto creativo: el hilo

### 2.1 Ideas de animación por sección

| Sección | Idea |
|---|---|
| Preloader | Hilos sueltos que se enredan y forman el logo. Texto: *"Tejiendo…"* |
| Hero | Ovillo de lana 3D (Spline) que reacciona al mouse; un hilo se suelta y baja con el scroll |
| Frase manifiesto | Tipografía gigante: *"Un hilo es frágil. Muchos hilos son fuerza."* (revelado por scroll) |
| Historia | Línea de tiempo: el hilo hace un nudo en cada hito (2021 → 2022 → hoy) |
| 3 ejes | Tres hilos de color (social, educativo, ambiental). Hover/scroll: el hilo se separa del tejido y abre los proyectos del eje (**scroll horizontal**) |
| Impacto | Cientos de hilos se juntan y forman el número de voluntarios (guiño a Species in Pieces) |
| Galería | Fotos que se tejen y deshilachan (tipo "Unwoven") o foco que sigue al cursor (tipo SolarAid) |
| Aliados | "Teje con nosotros": cada aliado es un hilo nuevo que se suma al tejido |
| Entre páginas | El hilo **persiste** al navegar gracias a las View Transitions entre documentos (§5.4) |

### 2.2 Dirección visual (para validar en Figma)

- **Paleta "lana andina":** fondo crudo/hueso, granate, mostaza, terracota, verde; un color por eje (por definir en Figma).
- **Tipografía:** display grande y expresiva para titulares (estilo "Half the Cost. Double the Value." de Ori) + sans legible para el texto. Fuentes auto-hospedadas (woff2) para no depender de Google Fonts.
- **Texturas:** fibra de lana sutil en los fondos (SVG o noise ligero, nunca imágenes pesadas).
- **Tono:** juvenil, cálido, local, creíble (no "ONG genérica").

---

## 3. Mapa del sitio y rutas

La home cuenta la historia completa con el hilo; cada bloque enlaza a su página profunda (que es la que posiciona en Google).

```
/                         Home — experiencia "hilo" (resumen de todo + CTAs)
/nosotros/                Quiénes somos, historia, significado del nombre, misión, visión, propósito, valores
/ejes/                    Los 3 ejes (índice)
  /ejes/social/           Tejiendo Sonrisas, Mochilas Solidarias, campañas navideñas…
  /ejes/educativo/        Ccaytos Yachay, Ccaytos Joven
  /ejes/ambiental/        Jornadas de limpieza (río Chilina, Salinas), ECORETO
/proyectos/[slug]/        Ficha de cada proyecto (contenido en Markdown)
/impacto/                 Indicadores, testimonios, proyectos destacados (Sin Límites, Sin Etiquetas)
/aliados/                 Por qué aliarse, modalidades, formulario de alianzas, logos de aliados
/dona/                    Formas de ayudar, datos de donación, campañas vigentes
/voluntariado/            Únete: qué hacemos, otros espacios de participación, formulario
/transparencia/           Memorias, informes, rendición de cuentas (PDFs)
/noticias/                Listado de noticias y convocatorias
  /noticias/[slug]/       Cada noticia (Markdown)
/galeria/                 Galería por categorías
/contacto/                Datos, redes, WhatsApp, formulario general
/404                      Página de error con el hilo "roto" 😉
```

### 3.1 Estructura de la home (calcada del flujo de Ori Scan)

| # | Ori Scan 2.0 | Ccaytos | Enlaza a |
|---|---|---|---|
| 1 | Preloader "Loading Ori Experience" | Preloader "Tejiendo…" | — |
| 2 | Hero con producto 3D + CTA | Ovillo 3D + "Únete" / "Aliémonos" | /voluntariado, /aliados |
| 3 | Banner de 2 frases gigantes | "Un hilo es frágil. Muchos hilos son fuerza." | — |
| 4 | 4 características con imagen | Quiénes somos en 4 datos (desde 2021 · 3 ejes · N voluntarios · Arequipa) | /nosotros |
| 5 | Ficha técnica en 2 columnas | Misión / Visión | /nosotros |
| 6 | Tarjetas numeradas 01–03 | 01 Social · 02 Educativo · 03 Ambiental (scroll horizontal de proyectos) | /ejes/* |
| 7 | Beneficios en 3 grupos | Nuestro impacto (contadores) | /impacto |
| 8 | Tarjeta de precios + checklist | Formas de colaborar (alianza, patrocinio, especie, profesional, logística, voluntariado corporativo) | /aliados, /dona |
| 9 | Grilla de 7 especialidades | Los **7 valores** | /nosotros |
| 10 | — | Últimas noticias / convocatorias | /noticias |
| 11 | Formulario "Talk with our team" | Formulario corto de alianza + WhatsApp | /aliados, /contacto |
| 12 | Footer | Footer con redes, enlaces y transparencia | — |

---

## 4. Flujo de trabajo: Figma → estructura → código

### 4.1 Fase de diseño en Figma (con Figma MCP desde Claude Code)

**Instalación en Claude Code** (opciones según la documentación de Figma):

```bash
# Opción recomendada: plugin oficial (incluye MCP + skills)
claude plugin install figma@claude-plugins-official

# Opción manual: servidor remoto
claude mcp add --scope user --transport http figma https://mcp.figma.com/mcp
# luego autenticar y verificar con /mcp
```

**Qué permite:**
- **Leer** diseño: frames, componentes, variables (tokens), auto layout → generar código fiel.
- **Write to canvas** (`use_figma`, solo servidor remoto): crear y editar frames, componentes, variables y auto layout directamente en Figma.
- **Code to canvas**: capturar la web que está corriendo y mandarla a Figma como capas editables (útil para revisar el sitio construido).

**⚠️ Requisitos a verificar:** escribir en el canvas necesita plan Professional, **Education** (gratis si eres estudiante o docente verificado), Organization o Enterprise, y permiso de edición del archivo. Con plan gratuito, el plan B es diseñar a mano en Figma y usar el MCP solo para **leer** y generar código.

**Orden de trabajo en Figma:**
1. **Variables / tokens:** colores (paleta lana andina + color por eje), tipografía (escala fluida), espaciados, radios, sombras, duraciones de animación.
2. **Componentes base:** botón (primario/secundario), tarjeta de proyecto, tarjeta de eje, contador, input/textarea/select, nav, footer, chip de categoría, badge de aliado.
3. **Wireframes** (baja fidelidad) de la home y las páginas internas → validar con el equipo de Ccaytos.
4. **UI final** desktop (1440) + mobile (390).
5. **Prototipo de interacciones** (Smart Animate) para explicar al equipo el hilo, el preloader y el scroll horizontal.
6. **Guía de motion**: frames que documenten cada animación (inicio/fin, duración, easing, disparador).

> Recomendación: definir los tokens en Figma con los **mismos nombres** que tendrán las custom properties de CSS (`--color-eje-social`, `--space-4`…). Así el MCP traduce 1:1.

### 4.2 Fase de investigación técnica de las referencias (Chrome MCP)

**Objetivo:** antes de elegir librerías, saber **con qué están hechas de verdad** las webs que nos gustaron y decidir qué se puede lograr con CSS puro.

**Sitios a analizar (en este orden):**
1. https://ori-koji-global.webflow.io — referencia principal (flujo y estilo)
2. https://webflow.com/made-in-webflow/website/qadri-koji-global → sitio en vivo de QADRI (el hilo que une capítulos; según la ficha: GSAP + WebGL + JS propio)
3. http://species-in-pieces.com/
4. https://tympanus.net/codrops/?p=120129 (Unwoven — Three.js)
5. https://ageofunion.com/ · https://www.farmafrica.org/ · https://www.obama.org/ · https://solar-aid.org/

**Qué revisar en cada uno (checklist para Claude in Chrome / DevTools):**
- [ ] Scripts cargados (`<script src>`) y red: ¿GSAP, ScrollTrigger, Lenis, Locomotive, Spline runtime, Three.js, Lottie, Barba/Swup, Webflow IX2?
- [ ] Globales en consola: `window.gsap`, `window.ScrollTrigger`, `window.Lenis`, `window.THREE`, `window.Webflow`.
- [ ] Clases delatoras en el `<html>`/`<body>`: `lenis`, `lenis-smooth`, `w-mod-ix`, `data-scroll-container`.
- [ ] ¿Las animaciones son CSS (`animation-timeline`, `@keyframes`, `transition`) o JS (estilos inline cambiando con el scroll)?
- [ ] ¿El 3D es `<canvas>` de Spline (`spline-viewer`, `prod.spline.design`) o Three.js propio?
- [ ] Peso total de la página, nº de peticiones, LCP/CLS (Lighthouse), comportamiento en móvil.
- [ ] ¿Cómo resuelven el SEO? Títulos, meta, texto real en el HTML (no dentro del canvas).
- [ ] Grabar un GIF de cada interacción que nos guste para documentarla.

**Entregable:** una tabla *efecto → cómo lo hacen → cómo lo haremos nosotros (CSS puro / librería) → costo en KB*.

### 4.3 Fase de estructura y código

Ver §5 (tecnologías), §6 (estructura del repo) y §9 (fases).

---

## 5. Tecnologías

### 5.1 Principio: CSS primero, librerías solo si se justifican

| Capa | Base (sin dependencias) | Solo si hace falta |
|---|---|---|
| Layout y estilos | CSS puro: custom properties, `clamp()`, grid, container queries, `@layer`, nesting nativo | — |
| Animación por scroll | **CSS scroll-driven animations** (`animation-timeline: scroll()` / `view()`) | GSAP + ScrollTrigger (secuencias complejas, *pinning*, scroll horizontal fino) |
| Dibujo del hilo | SVG + `stroke-dasharray` / `stroke-dashoffset` animados con `view()` | GSAP DrawSVG / MotionPath |
| Scroll suave | `scroll-behavior: smooth` + scroll snap | Lenis (~3 KB) |
| Transición entre páginas | **View Transitions entre documentos** (CSS) | — |
| 3D del hero | Imagen/vídeo de fallback | Spline (`@splinetool/viewer`), carga diferida |
| Efectos tipo "Unwoven" | — | Three.js / OGL (solo en la galería y solo en escritorio) |
| Contadores, interacción | JS vanilla + `IntersectionObserver` | — |

**Estado del soporte de navegadores (diciembre 2026):**
- **Scroll-driven animations:** Firefox 159 (27/10/2026) las activó por defecto, así que ya son *Baseline* en todos los navegadores principales.
- **View Transitions entre documentos:** Chrome/Edge y Safari sí; Firefox con soporte parcial. Se usan como **mejora progresiva**: donde no hay soporte, la página navega normal.
- **GSAP** hoy es gratuito, plugins incluidos (verificar la licencia vigente al instalar).

**Regla de oro:** todo efecto debe tener **fallback** y respetar `@media (prefers-reduced-motion: reduce)`. El contenido siempre se puede leer sin animación.

### 5.2 Enrutador / generador: dos opciones

**Opción A — Astro (recomendada)**
- Rutas por archivos (`src/pages/nosotros.astro` → `/nosotros/`).
- Componentes `.astro` para header, footer, botones (sin duplicar HTML).
- **Content collections** en Markdown para noticias, proyectos y galería: el equipo puede agregar noticias editando un `.md`.
- Integraciones oficiales: `@astrojs/sitemap`, optimización de imágenes (`astro:assets` → AVIF/WebP).
- Salida: **HTML + CSS estáticos, 0 KB de JS por defecto**. Escribimos CSS puro igual; Astro solo es el "compilador".
- Deploy oficial a GitHub Pages con GitHub Actions.

**Opción B — Sin framework (Vite multi-page)**
- Un `index.html` por carpeta (`/nosotros/index.html`…), Vite empaqueta.
- Header/footer con algún plugin de *partials* (p. ej. `vite-plugin-handlebars`) o copiados.
- Noticias a mano o con un script propio que convierta Markdown a HTML.
- Más control, pero más trabajo de mantenimiento y SEO manual (sitemap, etc.).

**❌ Descartado: SPA con router en el cliente** (hash `#/nosotros` o History API). En GitHub Pages obliga a trucos con el `404.html`, perjudica la indexación y rompe el principio de "HTML real por ruta".

### 5.3 Formularios (GitHub Pages no tiene backend)

| Opción | Pros | Contras |
|---|---|---|
| **Google Apps Script → Google Sheets** (recomendada) | Gratis; los datos quedan en un Sheet de Ccaytos; aviso por correo | Hay que programar el endpoint |
| Formspree / Web3Forms | Rápido de poner | Límite de envíos en el plan gratis; datos en un tercero |

Antispam: campo *honeypot* + Cloudflare Turnstile (gratis). Formularios necesarios: **alianzas** (campos del §6.4 del documento guía), **voluntariado**, **contacto general**.

### 5.4 El hilo entre páginas (View Transitions)

```css
/* En el CSS global: activa la transición entre páginas del mismo origen */
@view-transition { navigation: auto; }

/* El SVG del hilo tiene el mismo nombre en todas las páginas → el navegador lo anima de una a otra */
.hilo-global { view-transition-name: hilo; }

@media (prefers-reduced-motion: reduce) {
  @view-transition { navigation: none; }
}
```

Así el sitio es multipágina (bueno para el SEO) pero **se siente como un solo hilo continuo**.

### 5.5 Otras herramientas

- **Analítica:** Cloudflare Web Analytics o GoatCounter (gratis, sin cookies → sin banner de consentimiento).
- **Google Search Console** + **Bing Webmaster Tools** (verificación por DNS).
- **Calidad:** Lighthouse CI en GitHub Actions, `html-validate`, `stylelint`, Prettier.
- **Imágenes:** AVIF/WebP, `loading="lazy"`, `width`/`height` explícitos (evita CLS).

---

## 6. Estructura del repositorio (Opción A — Astro)

```
ccaytos-web/
├─ .github/workflows/deploy.yml     # Build + deploy a GitHub Pages
├─ public/
│  ├─ CNAME                         # dominio propio (ej. ccaytos.org)
│  ├─ robots.txt
│  ├─ favicon.svg / icons/
│  ├─ og/                           # imágenes Open Graph 1200x630
│  └─ docs/                         # PDFs de transparencia
├─ src/
│  ├─ pages/
│  │  ├─ index.astro                # Home "hilo"
│  │  ├─ nosotros.astro
│  │  ├─ ejes/index.astro · social.astro · educativo.astro · ambiental.astro
│  │  ├─ proyectos/[slug].astro
│  │  ├─ impacto.astro · aliados.astro · dona.astro · voluntariado.astro
│  │  ├─ transparencia.astro · galeria.astro · contacto.astro · 404.astro
│  │  └─ noticias/index.astro · [slug].astro
│  ├─ layouts/BaseLayout.astro      # <head> SEO, header, footer, hilo global
│  ├─ components/
│  │  ├─ seo/Seo.astro · JsonLd.astro
│  │  ├─ ui/Button · Card · Counter · Form*
│  │  └─ hilo/Hilo.astro · Preloader.astro · Ovillo3D.astro
│  ├─ content/
│  │  ├─ proyectos/*.md             # tejiendo-sonrisas.md, ccaytos-yachay.md…
│  │  ├─ noticias/*.md
│  │  └─ config.ts                  # esquemas de las colecciones
│  ├─ data/
│  │  ├─ site.json                  # nombre, contacto, redes, WhatsApp
│  │  ├─ impacto.json               # indicadores (actualizables)
│  │  └─ aliados.json
│  ├─ styles/
│  │  ├─ tokens.css                 # variables exportadas de Figma
│  │  ├─ reset.css · base.css · layout.css · utilities.css
│  │  ├─ components/*.css
│  │  └─ motion.css                 # scroll-driven + view transitions + reduced-motion
│  └─ scripts/                      # JS vanilla mínimo (contadores, formularios)
├─ docs/
│  ├─ PLAN.md                       # este documento
│  ├─ investigacion-referencias.md  # resultado de §4.2
│  └─ contenido-pendiente.md        # checklist del §10
├─ astro.config.mjs                 # site: 'https://<dominio>', trailingSlash, sitemap
├─ CLAUDE.md                        # reglas para Claude Code (ver §11)
└─ package.json
```

---

## 7. SEO (checklist)

**Técnico**
- [ ] HTML real por ruta, URLs limpias en español y con barra final (`/nosotros/`).
- [ ] `<title>` único (≤ 60 caracteres) y `meta description` (≤ 155) por página. Ej.: *"Ccaytos AQP · Voluntariado juvenil en Arequipa"*.
- [ ] `<link rel="canonical">` en cada página.
- [ ] `lang="es-PE"` en `<html>`.
- [ ] Open Graph + Twitter Card con imagen 1200×630 por página (cuenta mucho al compartir en WhatsApp/Facebook).
- [ ] `sitemap.xml` automático + `robots.txt` apuntando a él.
- [ ] **Datos estructurados JSON-LD:** `NGO` en la home (nombre, logo, `foundingDate: 2021-12-21`, `areaServed: Arequipa`, `sameAs` con redes), `Event` para campañas con fecha, `NewsArticle` en noticias, `BreadcrumbList` en páginas internas.
- [ ] Un solo `<h1>` por página; jerarquía de encabezados correcta.
- [ ] **El texto importante nunca va solo dentro de un `<canvas>` o un 3D:** siempre en HTML.
- [ ] `alt` descriptivo en todas las imágenes.
- [ ] Página 404 útil.

**Rendimiento (Core Web Vitals) — presupuesto**
- [ ] LCP < 2,5 s en móvil 4G · CLS < 0,1 · INP < 200 ms.
- [ ] JS inicial de la home < 100 KB comprimido (el 3D de Spline se carga **después**, solo si hay conexión/escritorio, con póster estático de respaldo).
- [ ] Fuentes woff2 con subset y `font-display: swap`; precarga de la fuente del titular.

**Local / contenido**
- [ ] Palabras clave naturales: *voluntariado Arequipa*, *voluntariado juvenil Perú*, *ONG juvenil Arequipa*, *campañas solidarias Arequipa*, *limpieza río Chilina*.
- [ ] Noticias frecuentes: es lo que más ayuda al posicionamiento de una organización pequeña.
- [ ] Perfil de Google Business (si aplica) y enlaces desde las redes de Ccaytos y de los aliados.

**Accesibilidad (también suma al SEO)**
- [ ] Contraste AA, foco visible, navegación con teclado, `prefers-reduced-motion`, enlace "Saltar al contenido".

---

## 8. Despliegue: GitHub Pages + dominio propio

1. Repo en GitHub (idealmente en una **organización de GitHub de Ccaytos**, para que la web no dependa de una cuenta personal).
2. **Settings → Pages → Source: GitHub Actions**; workflow oficial de Astro (`withastro/action`).
3. Dominio: archivo `public/CNAME` con el dominio, y en Settings → Pages → *Custom domain*.
4. DNS en el proveedor del dominio:
   - Dominio raíz (`ccaytos.org`): registros **A** → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (y AAAA opcionales de GitHub).
   - `www`: **CNAME** → `<usuario-u-org>.github.io`.
5. **Verificar el dominio** en GitHub (evita que alguien lo secuestre) y activar **Enforce HTTPS**.
6. `astro.config.mjs`: `site: 'https://ccaytos.org'` y **sin** `base` (con dominio propio la web va en la raíz).
7. Ramas: `main` = producción; *pull requests* con build de verificación.

> Nota: el **correo institucional** (contacto@dominio) no lo da GitHub Pages; se configura aparte (por ejemplo, reenvío de correo del proveedor del dominio, Zoho Mail gratis o Google Workspace para ONG).

---

## 9. Fases del proyecto

| Fase | Qué se hace | Entregable |
|---|---|---|
| **0. Setup** | Crear carpeta y repo, `CLAUDE.md`, instalar Figma MCP y Claude in Chrome / DevTools MCP | Repo vacío + herramientas conectadas |
| **1. Investigación** | Análisis técnico de las referencias con Chrome MCP (§4.2) | `docs/investigacion-referencias.md` |
| **2. Contenido** | Ordenar el texto del PDF por página; pedir lo que falta (§10) | `src/content` + `docs/contenido-pendiente.md` |
| **3. Diseño** | Tokens, componentes, wireframes, UI final y guía de motion en Figma | Archivo Figma aprobado por Ccaytos |
| **4. Base técnica** | Astro + CSS (tokens, reset, layout), BaseLayout con SEO, rutas vacías, deploy funcionando en GH Pages | Sitio "esqueleto" en línea |
| **5. Páginas** | Maquetar páginas internas (primero contenido y SEO, sin animaciones) | Sitio completo y navegable |
| **6. Motion** | Hilo global, scroll-driven, view transitions, preloader, scroll horizontal, contadores | Experiencia "hilo" |
| **7. 3D y extras** | Ovillo Spline, galería tipo Unwoven (escritorio) | Hero 3D con fallback |
| **8. Formularios** | Apps Script + Sheets, antispam, WhatsApp | Formularios funcionando |
| **9. QA** | Lighthouse, accesibilidad, móviles reales de gama media, navegadores | Informe de QA |
| **10. Lanzamiento** | Dominio, HTTPS, Search Console, analítica, guía para el equipo (cómo publicar noticias) | Web en producción |

**MVP sugerido** (si hay apuro): Home + Nosotros + Ejes + Aliados (con formulario) + Contacto, con el hilo en SVG/CSS. El 3D, la galería avanzada y Transparencia en una segunda etapa.

---

## 10. Contenido pendiente (pedir a Ccaytos)

Según el propio documento guía, falta:

- [ ] **Indicadores de impacto** con respaldo: voluntarios activos e históricos, proyectos, campañas, beneficiarios, aliados, donaciones, comunidades.
- [ ] **ECORETO:** actividades, colegios participantes, duración, resultados.
- [ ] **Sin Límites, Sin Etiquetas** (IYF, USD 1,500, ejecución 2027): problemática, objetivos, población, actividades, resultados, instituciones, info del concurso.
- [ ] Otros concursos y reconocimientos (§4.2 del documento).
- [ ] **Donaciones:** cuenta institucional, datos de transferencia/Yape/Plin, contacto para donaciones en especie, campañas vigentes.
- [ ] **Contacto:** correo institucional, WhatsApp, redes oficiales, ubicación/ámbito.
- [ ] **Logo** en vector (SVG) y manual de marca, si existe.
- [ ] **Fotos** por eje y actividad (con autorizaciones, sobre todo si salen menores de edad).
- [ ] **Testimonios** de voluntarios, aliados y beneficiarios (con autorización).
- [ ] Logos de aliados (Municipalidad de Yanahuara, I.E. de Cerro Colorado, Comisaría de Casimiro Cuadros, etc.) con permiso de uso.
- [ ] Documentos de transparencia aprobados para publicar.
- [ ] **Dominio elegido** y quién lo paga y administra.

---

## 11. `CLAUDE.md` inicial sugerido

```markdown
# Ccaytos AQP — Web institucional

## Contexto
Web de un voluntariado juvenil de Arequipa. Concepto: "un hilo que se vuelve tejido".
Plan completo en docs/PLAN.md. Contenido fuente en src/content y src/data.

## Reglas
- Sitio multipágina estático con Astro. Nada de SPA ni router en el cliente.
- CSS puro con custom properties (src/styles/tokens.css, sincronizado con las variables de Figma).
  Sin Tailwind ni frameworks de CSS.
- Animaciones: primero CSS (scroll-driven, view transitions). Las librerías (GSAP, Lenis, Spline)
  solo con justificación anotada en docs/investigacion-referencias.md.
- Toda animación con fallback y respetando prefers-reduced-motion.
- El texto importante siempre en HTML, nunca solo dentro de canvas/3D.
- Cada página: <Seo> con title, description, canonical, OG y JSON-LD.
- Presupuesto: LCP < 2.5 s en móvil, JS inicial de la home < 100 KB.
- Idioma: español (es-PE). URLs en español con barra final.
- Diseño: leer de Figma vía MCP antes de maquetar un componente.

## Comandos
- npm run dev / npm run build / npm run preview
```

---

## 12. Prompt sugerido para la primera sesión en Claude Code

> Lee `docs/PLAN.md`. Empecemos por la **Fase 0 y la Fase 1**: verifica que el Figma MCP y el navegador (Claude in Chrome) estén conectados. Luego analiza a fondo https://ori-koji-global.webflow.io y el sitio en vivo de QADRI con el checklist del §4.2 (scripts, librerías, globales, cómo hacen cada animación, peso y rendimiento) y escribe `docs/investigacion-referencias.md` con la tabla *efecto → cómo lo hacen → cómo lo haremos nosotros (CSS puro o librería) → costo*. No instales nada todavía.

---

## 13. Referencias

**Flujo y estilo**
- Ori Scan 2.0 (KOJI): https://ori-koji-global.webflow.io · ficha: https://webflow.com/made-in-webflow/website/ori-koji-team
- QADRI (KOJI) — hilo que une capítulos: https://webflow.com/made-in-webflow/website/qadri-koji-global
- Species in Pieces: http://species-in-pieces.com/

**Hilo / tejido**
- Unwoven (Codrops, Three.js): https://tympanus.net/codrops/?p=120129
- Lusion: https://lusion.co · caso: https://awwwards.com/case-study-for-lusion-by-lusion-winner-of-site-of-the-month-may.html
- Behave (línea en scroll): https://www.awwwards.com/inspiration/page-line-scroll-behave

**ONG**
- Decriminalize Poverty: https://www.awwwards.com/inspiration/storytelling-decriminalize-poverty · caso: https://blog.tubikstudio.com/case-study-storytelling-web-design/
- Age of Union: https://ageofunion.com/ · Farm Africa: https://www.farmafrica.org/ · Obama Foundation: https://www.obama.org/ · SolarAid: https://solar-aid.org/
- Gebtshaus: https://www.awwwards.com/sites/gebtshaus-org
- Ranking 2026: https://numiko.com/insights/the-best-non-profit-websites-2026
- Colección Awwwards "Interactive Narratives": https://www.awwwards.com/mireia_ortega/collections/interactive-narratives/

**Componentes y técnica**
- Threadline (Framer): https://www.framer.com/marketplace/components/threadline/
- Scroll Line Progress (Aceternity): https://www.aceternity.com/components/moving-line
- scroll-svg: https://npmjs.com/package/scroll-svg
- SVG drawing (Codrops): https://tympanus.net/codrops/2013/12/30/svg-drawing-animation/

**Documentación**
- Figma MCP — instalación en Claude Code: https://help.figma.com/hc/en-us/articles/39888612464151
- Figma MCP — write to canvas: https://developers.figma.com/docs/figma-mcp-server/write-to-canvas
- View Transitions entre documentos: https://developer.chrome.com/docs/web-platform/view-transitions/cross-document
- Scroll-driven animations en Firefox 159: https://infoq.com/news/2026/12/firefox-159-scroll-animations
- Astro → GitHub Pages: https://docs.astro.build/en/guides/deploy/github/
- GitHub Pages — dominio propio: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site
