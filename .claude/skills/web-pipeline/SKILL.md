---
name: web-pipeline
description: Entrada y router del pipeline de producción web por fases con puertas de aprobación. Úsalo al empezar cualquier sesión de este proyecto, cuando no esté claro en qué fase vamos, antes de ejecutar un comando /wf:*, cuando alguien pida "¿qué sigue?", "¿en qué estamos?", o cuando se vaya a cerrar o abrir una fase. También para registrar decisiones, bloqueos y aprobaciones.
---

# Router del pipeline

## Qué hacer primero, siempre

1. Leer `docs/ESTADO.md` → fase actual, puertas aprobadas, bloqueos.
2. Leer `cliente.yml` → datos del cliente y presupuestos. Nunca inventarlos.
3. Leer `.claude/PIPELINE.md` solo la sección de la fase actual (no todo).

Si `docs/ESTADO.md` no existe, el proyecto está en Fase 0 sin arrancar: proponer
`/wf:brief`.

## Mapa fase → skill → comando

| Fase | Skill a cargar | Comando |
|---|---|---|
| 0 Brief | `web-discovery` | `/wf:brief` |
| 1 Benchmark | `web-benchmark` | `/wf:research` |
| 2 IA / SEO | `web-discovery` | `/wf:ia` |
| 3 Contenido | `web-discovery` | `/wf:contenido` |
| 4 Design system | `web-design-system` | `/wf:tokens` |
| 5 Figma | `web-design-system` | `/wf:figma` |
| 6 Motion spec | `web-motion` | `/wf:motion` |
| 7 Scaffold | `web-build` | `/wf:scaffold` |
| 8 Páginas | `web-build` | `/wf:build <ruta>` |
| 9 Motion impl. | `web-motion` + `web-build` | `/wf:build motion` |
| 10 QA / lanzamiento | `web-qa` | `/wf:qa`, `/wf:launch` |

Carga **un solo** skill de fase por vez. Si la tarea no corresponde a la fase actual,
dilo antes de hacerla y pide confirmación explícita para adelantar trabajo.

## Cerrar una puerta

Nunca marcar una fase como aprobada por iniciativa propia. El procedimiento:

1. Recorrer el DoD de la fase en `.claude/PIPELINE.md` ítem por ítem contra el
   artefacto real. No por memoria: abrir el archivo y verificar.
2. Reportar el resultado como lista: cumplido / incumplido / no verificable.
3. Si hay incumplidos, proponer el trabajo que falta. **No pedir aprobación.**
4. Si todo está cumplido, pedir la aprobación al rol que corresponde (TEC / CLI /
   ambos) y solo entonces escribir en `ESTADO.md`.

## Formato de registro en ESTADO.md

Al cerrar una puerta, añadir una fila a la tabla de puertas y una entrada al
historial:

```markdown
| 2 | IA / SEO | docs/02-ia-sitemap.md | ✅ 2026-12-15 | TEC+CLI |
```

```markdown
### 2026-12-15 — Puerta 2 aprobada
Sitemap cerrado en 14 rutas. Se quitó /blog/ (se usa /noticias/).
Aprobó: Miguel (TEC) + junta directiva (CLI).
```

## Bloqueos

Un bloqueo es algo que impide cerrar una puerta y **no depende de nosotros**. Se
registra con dueño y fecha comprometida:

```markdown
| Dominio sin decidir | Fase 0 | Junta Ccaytos | 2026-12-20 | abierto |
```

Un bloqueo sin dueño y sin fecha no es un bloqueo, es un olvido. Siempre pedir ambos.

## Decisiones

Si en la conversación se toma una decisión con alternativa descartada, proponer un
ADR (`/wf:adr`). Señales de que hace falta ADR: "mejor usemos X en vez de Y",
"descartamos Z", "al final vamos con...". No esperar a que lo pidan.

## Antipatrones a frenar activamente

| Señal | Respuesta |
|---|---|
| "Hazme la home" en Fase 2 | Falta diseño aprobado; ofrecer avanzar la fase actual |
| "Agrega GSAP" sin Fase 1 cerrada | Pedir la justificación y el costo en KB primero |
| Valor de color escrito a mano | Debe salir de `tokens/tokens.json` |
| Dominio o endpoint hardcodeado | Debe leerse de `cliente.yml` |
| Fase declarada lista sin verificar DoD | Verificar ítem por ítem antes de responder |
