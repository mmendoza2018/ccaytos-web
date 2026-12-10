---
description: Fase 6 — especificación de motion: efecto, disparador, técnica, KB, fallback
argument-hint: "[efecto o sección concreta; vacío = toda la especificación]"
---

Fase 6 del pipeline. Carga el skill `web-motion` y trabaja `docs/06-motion.md`.

Alcance de esta sesión: $ARGUMENTS

Procedimiento:

1. Lee `docs/01-referencias.md` (tabla de decisión de efectos y KB),
   `docs/05-figma.md` (frames de guía de motion) y `cliente.yml`
   (`stack.librerias_aprobadas`, `presupuesto_rendimiento`).
2. Para cada efecto, rellena la tabla de `docs/06-motion.md`:
   `# · efecto · sección/ruta · disparador · duración · easing · técnica · KB ·
   estado inicial sin JS · con reduced-motion`.
3. Decide la técnica siguiendo el orden del skill, sin saltos tácitos:
   CSS puro → JS vanilla → librería autorizada. Si propones una librería, escribe
   primero por qué el nivel anterior no alcanza.
4. Las dos últimas columnas no son opcionales. Para cada efecto:
   - **sin JS**: ¿se ve el contenido? Un `opacity: 0` esperando un observador que
     nunca llega es contenido invisible.
   - **reduced-motion**: qué hace. "Nada" suele ser la respuesta correcta; no
     haberlo decidido no es una respuesta.
5. Suma los KB y compáralos con el presupuesto. Si se excede, propón qué degradar a
   CSS, qué aplazar a v2 y qué cargar de forma diferida con condición explícita.

Reglas duras que debes aplicar al especificar:

- Ningún efecto bloquea el LCP. El preloader es el sospechoso habitual: límite duro de
  tiempo y salida garantizada.
- Nada que anime `width`, `height`, `top`, `left` o `margin`. Solo `transform`,
  `opacity`, `filter`, `clip-path`.
- Todo lo que aparece reserva su espacio (`aspect-ratio` o dimensiones).
- Si un efecto no aporta en móvil, especifica que ahí se apaga. Eso no es una renuncia:
  es la decisión que toman también los sitios de referencia.

No implementes nada en este comando. La implementación es la Fase 9 (`/wf:build`).

Al terminar, verifica el DoD de la Fase 6. Esta puerta la aprueban TEC+CLI.
