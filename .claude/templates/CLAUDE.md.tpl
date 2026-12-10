# {{CLIENTE}} — sitio web

## Cómo trabajar en este proyecto

1. **Antes de cualquier tarea, leer `docs/ESTADO.md`.** Dice la fase actual, las
   puertas aprobadas y los bloqueos. No se trabaja fuera de la fase actual.
2. El proceso completo está en `.claude/PIPELINE.md`. Las fases se ejecutan con los
   comandos `/wf:*`. Si no sabes qué sigue: `/wf:estado`.
3. Los datos del cliente se leen de `cliente.yml`. **Nunca hardcodear** dominio,
   nombre, endpoints, redes o presupuestos: salen de ahí.
4. Al terminar una fase, actualizar `docs/ESTADO.md` con fecha y aprobador.
5. Toda decisión con alternativa descartada → ADR en `docs/adr/`.

## Reglas duras

- **No se maqueta una sección cuya puerta de diseño no esté aprobada** (PIPELINE §1.1).
- **No se añade una librería** que no esté en `stack.librerias_aprobadas` de
  `cliente.yml` y justificada en `docs/01-referencias.md` con su costo en KB.
- **Todo efecto de motion** necesita fallback y comportamiento bajo
  `prefers-reduced-motion: reduce`. El contenido se lee siempre sin animación.
- **El texto importante va en HTML**, nunca solo dentro de un `<canvas>` o un 3D.
- **Cada página** lleva `title`, `description`, canonical, Open Graph y JSON-LD según
  `docs/02-ia-sitemap.md`.
- **Los tokens de CSS se generan desde `tokens/tokens.json`**, que es el espejo de las
  variables de Figma. No se escribe un valor de color o espaciado a mano.
- **Presupuesto de rendimiento** de `cliente.yml` → no es una aspiración, es un límite.
- Idioma y locale: `cliente.idioma`. URLs en el idioma del cliente, con barra final.

## Mapa del repo

```
cliente.yml            parametrización (leer, no duplicar)
CLAUDE.md              este archivo
docs/ESTADO.md         dónde vamos  ← empezar siempre aquí
docs/00..07-*.md       artefactos de cada fase
docs/adr/              decisiones registradas
tokens/tokens.json     fuente de verdad del design system
.claude/PIPELINE.md    el proceso
.claude/skills/        el método (genérico, portable)
.claude/commands/wf/   los comandos de fase
```

## Comandos

{{COMANDOS}}
