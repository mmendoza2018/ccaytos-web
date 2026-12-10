# Ccaytos AQP — sitio web institucional

Voluntariado juvenil de Arequipa, Perú. Concepto rector: **"un hilo que se vuelve
tejido"** — cada voluntario es un hilo; juntos forman un tejido fuerte. Ese hilo es el
hilo conductor visual (una línea que recorre y une las secciones) y narrativo del sitio.

## Cómo trabajar en este proyecto

1. **Antes de cualquier tarea, leer `docs/ESTADO.md`.** Dice la fase actual, las
   puertas aprobadas y los bloqueos. No se trabaja fuera de la fase actual.
2. El proceso completo está en `.claude/PIPELINE.md`. Las fases se ejecutan con los
   comandos `/wf:*`. Si no sabes qué sigue: `/wf:estado`.
3. Los datos del cliente se leen de `cliente.yml`. **Nunca hardcodear** dominio,
   nombre, endpoints, redes o presupuestos: salen de ahí.
4. Al terminar una fase, actualizar `docs/ESTADO.md` con fecha y aprobador.
5. Toda decisión con alternativa descartada → ADR en `docs/adr/`.
6. `docs/PLAN.md` es el documento fundacional del proyecto (análisis original). Es
   **referencia histórica**: cuando contradiga un artefacto de fase o un ADR, manda
   el artefacto.

## Reglas duras

- Sitio **multipágina estático con Astro**. Nada de SPA ni router en el cliente.
- **CSS puro** con custom properties. Sin Tailwind ni frameworks de CSS.
- **No se maqueta una sección cuya puerta de diseño no esté aprobada** (PIPELINE §1.1).
- **No se añade una librería** que no esté en `stack.librerias_aprobadas` de
  `cliente.yml` y justificada en `docs/01-referencias.md` con su costo en KB.
  Candidatas a evaluar en Fase 1: GSAP+ScrollTrigger, Lenis, Spline, Three.js/OGL.
- **Animación: primero CSS** (scroll-driven animations, view transitions nativas).
  Librería solo cuando el CSS no llega y está anotado por qué.
- **Todo efecto de motion** necesita fallback y comportamiento bajo
  `prefers-reduced-motion: reduce`. El contenido se lee siempre sin animación.
- **El texto importante va en HTML**, nunca solo dentro de un `<canvas>` o un 3D.
- **Cada página** lleva `title`, `description`, canonical, Open Graph y JSON-LD según
  `docs/02-ia-sitemap.md`.
- **Los tokens de CSS se generan desde `tokens/tokens.json`**, espejo de las variables
  de Figma. No se escribe un valor de color o espaciado a mano en un componente.
- **Presupuesto de rendimiento** (`cliente.yml`): LCP < 2,5 s en móvil 4G, CLS < 0,1,
  INP < 200 ms, JS inicial de la home < 100 KB. Es un límite, no una aspiración.
- **Regla UX nº 1:** el efecto "wow" engancha, pero una empresa debe llegar al
  formulario de alianzas **en un clic** desde cualquier página.
- Idioma `es-PE`. URLs en español con barra final (`/nosotros/`).

## Mapa del repo

```
cliente.yml            parametrización (leer, no duplicar)
CLAUDE.md              este archivo
docs/ESTADO.md         dónde vamos  ← empezar siempre aquí
docs/00..07-*.md       artefactos de cada fase
docs/adr/              decisiones registradas
docs/PLAN.md           documento fundacional (referencia histórica)
tokens/tokens.json     fuente de verdad del design system
.claude/PIPELINE.md    el proceso: fases, DoD, aprobadores
.claude/skills/        el método (genérico, portable a otros clientes)
.claude/commands/wf/   los comandos de fase
```

El proyecto Astro vivirá en **la raíz** (`package.json`, `src/`, `astro.config.mjs`)
a partir de la Fase 7, junto a `docs/` y `.claude/`.

## Comandos

### Proceso
| Comando | Qué hace |
|---|---|
| `/wf:estado` | Dónde vamos, qué sigue, qué bloquea |
| `/wf:brief` | Fase 0 — brief y parametrización |
| `/wf:research` | Fase 1 — benchmark técnico de referencias |
| `/wf:ia` | Fase 2 — sitemap, plantillas, SEO |
| `/wf:contenido` | Fase 3 — contenido y faltantes |
| `/wf:tokens` | Fase 4 — design system y tokens |
| `/wf:figma` | Fase 5 — trabajo en Figma vía MCP |
| `/wf:motion` | Fase 6 — especificación de motion |
| `/wf:scaffold` | Fase 7 — base técnica y deploy |
| `/wf:build <ruta>` | Fase 8/9 — implementar una ruta o un efecto |
| `/wf:qa` | Fase 10 — QA |
| `/wf:launch` | Fase 10 — lanzamiento |
| `/wf:adr <decisión>` | Registrar una decisión |
| `/wf:nuevo-cliente <nombre>` | Clonar el método a un cliente nuevo |

### Desarrollo (desde Fase 7)
- `npm run dev` · `npm run build` · `npm run preview`
