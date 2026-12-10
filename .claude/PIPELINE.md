# Pipeline de producción web — método genérico

> Este archivo es **el contrato del proceso**. Es agnóstico del cliente: no menciona
> a ningún cliente concreto. La parametrización vive en `cliente.yml` y los
> artefactos producidos en `docs/`.
>
> Para saber en qué punto está el proyecto actual: `docs/ESTADO.md` o `/wf:estado`.

---

## 1. Principios

1. **Definir antes de maquetar.** No se escribe CSS de una sección cuya puerta de
   diseño no esté aprobada. Es la única regla que evita maquetar dos veces.
2. **Un artefacto por fase.** Si una fase no deja un documento en `docs/`, no ocurrió.
3. **Puertas explícitas.** Una fase termina cuando cumple su *Definition of Done*
   (DoD) y queda aprobada con fecha y aprobador en `docs/ESTADO.md`.
4. **Las decisiones se registran.** Toda elección con alternativa descartada va a un
   ADR (`docs/adr/NNNN-*.md`). Una decisión sin ADR se vuelve a discutir.
5. **Presupuesto antes que efecto.** Ningún efecto entra sin su costo en KB y su
   fallback documentados.
6. **El método es portable, los artefactos no.** `.claude/` viaja al próximo cliente
   con `/wf:nuevo-cliente`; `docs/` y `cliente.yml` se quedan.

## 2. Roles y quién aprueba

| Rol | Abrev. | Aprueba |
|---|---|---|
| Responsable técnico (dev) | **TEC** | Puertas 1, 7, 8 |
| Cliente / organización | **CLI** | Puertas 0, 3, 5′, 10 |
| Ambos | **TEC+CLI** | Puertas 2, 4, 6+9 |

Una puerta aprobada por quien no le corresponde no cuenta. Si el cliente no puede
aprobar a tiempo, se registra en `ESTADO.md` como **bloqueo**, no se da por aprobada.

## 3. Las fases

Cada fase lista: comando que la ejecuta → artefacto → DoD → aprobador.

**Orden de ejecución** (ADR-0003): `0 → 1 → 2 → 3 → 4 → 7 → 5′ → 8 → 6+9 → 10`.
El scaffold (7) se adelanta porque la styleguide (5′) necesita un proyecto donde
renderizarse.

### Fase 0 — Brief / Descubrimiento
- **Comando:** `/wf:brief`
- **Artefacto:** `docs/00-brief.md` + `cliente.yml` + `CLAUDE.md`
- **DoD:**
  - [ ] Cada objetivo tiene público y métrica de éxito medible
  - [ ] CTA primario del sitio identificado y único
  - [ ] Inventario de lo que el cliente ya tiene (marca, fotos, textos, dominio)
  - [ ] Restricciones conocidas: presupuesto, plazo, quién mantendrá el sitio
  - [ ] Dominio y hosting decididos, con dueño de la cuenta y de la factura
  - [ ] `cliente.yml` relleno sin campos `TODO`
- **Aprueba:** CLI

### Fase 1 — Benchmark técnico
- **Comando:** `/wf:research`
- **Artefacto:** `docs/01-referencias.md`
- **DoD:**
  - [ ] Cada sitio de referencia tiene ficha: stack real, librerías, peso, métricas
  - [ ] Tabla *efecto deseado → cómo lo hacen → cómo lo haremos → costo en KB*
  - [ ] Cada efecto marcado como `CSS puro` / `librería X` / `descartado`
  - [ ] Suma de los costos en KB cabe en el presupuesto de la Fase 9
- **Aprueba:** TEC

### Fase 2 — Arquitectura de información y SEO
- **Comando:** `/wf:ia`
- **Artefacto:** `docs/02-ia-sitemap.md`
- **DoD:**
  - [ ] Sitemap con todas las rutas y su jerarquía
  - [ ] Cada ruta tiene: plantilla de página, `title`, `meta description`, tipo de JSON-LD
  - [ ] Matriz contenido × sección (qué bloque de contenido alimenta qué sección)
  - [ ] Mapa de keywords por ruta, sin dos rutas compitiendo por la misma
  - [ ] Recorrido del CTA primario en ≤ 1 clic desde cualquier ruta
- **Aprueba:** TEC+CLI

### Fase 3 — Contenido
- **Comando:** `/wf:contenido`
- **Artefacto:** `docs/03-contenido.md` + archivos en `src/content/` o `content/`
- **DoD:**
  - [ ] Todo texto de la Fase 2 existe como contenido real o placeholder marcado
  - [ ] **Cero placeholders sin dueño y fecha comprometida**
  - [ ] Imágenes inventariadas con autorización de uso verificada
  - [ ] Datos sensibles (cuentas, cifras de impacto) con respaldo del cliente
- **Aprueba:** CLI

### Fase 4 — Design system y tokens
- **Comando:** `/wf:tokens`
- **Artefacto:** `docs/04-design-system.md` + `tokens/tokens.json`
- **DoD:**
  - [ ] Paleta con contraste verificado AA en todas las combinaciones usadas
  - [ ] Escala tipográfica fluida con `clamp()` definida
  - [ ] Escalas de espaciado, radios, sombras y duraciones de animación
  - [ ] Nombres de token coherentes y mecánicos (ver skill `web-design-system`): si
        más adelante hay herramienta de diseño, la equivalencia es 1:1
  - [ ] Inventario de componentes base con sus estados
- **Aprueba:** TEC+CLI

### Fase 5′ — Maqueta en código (styleguide viva)
- **Comando:** `/wf:styleguide`
- **Artefacto:** la ruta `/estilos/` del sitio + `docs/05-maqueta.md`
- **Sustituye a la antigua Fase 5 (Figma).** Ver ADR-0002 y ADR-0003.
- **DoD:**
  - [ ] Paleta mostrada con su ratio de contraste calculado **en vivo** junto a cada par
  - [ ] Los niveles tipográficos a tamaño real, con texto real del cliente
  - [ ] Escala de espaciado visualizada
  - [ ] Cada componente con **todos** sus estados, incluido `foco visible`
  - [ ] Estados vacíos y de error incluidos (listado sin resultados, formulario enviado, envío fallido)
  - [ ] Revisada a 1440 y a 390 en navegador real
  - [ ] Navegable solo con teclado
  - [ ] Verificada con `prefers-reduced-motion` activado
  - [ ] Aprobación registrada
- **Aprueba:** CLI

### Fase 6+9 — Motion: especificación e implementación
- **Comando:** `/wf:motion`, luego `/wf:build motion:<efecto>`
- **Fusionadas por ADR-0003:** el motion se especifica sobre páginas ya construidas.
- **Artefacto:** `docs/06-motion.md`
- **DoD:**
  - [ ] Tabla: efecto · disparador · duración · easing · técnica · KB · fallback
  - [ ] Cada efecto tiene comportamiento definido bajo `prefers-reduced-motion: reduce`
  - [ ] Cada efecto tiene estado inicial legible sin JS
  - [ ] Ningún efecto bloquea el LCP
- **Aprueba:** TEC+CLI

### Fase 7 — Base técnica (scaffold)
- **Comando:** `/wf:scaffold`
- **Artefacto:** repo funcionando + deploy en verde + `docs/adr/` de stack
- **DoD:**
  - [ ] Rutas de la Fase 2 existen (aunque estén vacías) y devuelven HTML real
  - [ ] Layout base con `<head>` SEO completo y JSON-LD
  - [ ] `tokens.css` generado desde `tokens/tokens.json`
  - [ ] CI corriendo build + validadores
  - [ ] Despliegue público accesible por HTTPS
- **Aprueba:** TEC

### Fase 8 — Páginas (contenido y SEO, sin animación)
- **Comando:** `/wf:build <ruta>` (una ruta por vez)
- **Artefacto:** sitio completo y navegable
- **DoD por ruta:**
  - [ ] Fiel a la styleguide de la Fase 5′ en 1440 y 390
  - [ ] Un solo `<h1>`, jerarquía de encabezados correcta
  - [ ] `title`, `description`, canonical, OG y JSON-LD según Fase 2
  - [ ] Navegable con teclado, foco visible, `alt` en todas las imágenes
  - [ ] Lighthouse SEO ≥ 95 y a11y ≥ 95
- **Aprueba:** TEC

### Fase 10 — QA y lanzamiento
- **Comandos:** `/wf:qa`, luego `/wf:launch`
- **Artefacto:** `docs/07-qa.md`
- **DoD:**
  - [ ] Lighthouse en las 4 rutas más importantes, móvil y escritorio
  - [ ] Probado en un móvil real de gama media
  - [ ] Formularios probados end-to-end, con antispam activo
  - [ ] Dominio con HTTPS forzado y verificado en el proveedor
  - [ ] Search Console y analítica recibiendo datos
  - [ ] Guía de mantenimiento entregada al cliente (cómo publicar contenido)
- **Aprueba:** CLI

## 4. Reglas de tránsito

- Las fases 0→4 son **secuenciales**: no se adelanta trabajo de una fase posterior.
- Las fases 1 y 3 pueden correr en paralelo a 2 si la 0 está aprobada.
- La Fase 8 puede empezar por ruta en cuanto los componentes que esa ruta necesita
  estén aprobados en la styleguide: no hace falta que toda la Fase 5′ esté cerrada.
- **Volver atrás es legal y se registra.** Si una decisión de la Fase 4 cambia en la
  Fase 8, se actualiza el artefacto de la Fase 4, se anota en `ESTADO.md` y se evalúa
  qué rutas hay que rehacer. Lo que no es legal es cambiar el código sin actualizar
  el artefacto: eso deja la styleguide y el sitio divergiendo en silencio.

## 5. MVP

Si hay apuro, el MVP se define en la Fase 0 como un **subconjunto de rutas**, nunca
como un recorte de puertas. Las fases se cumplen igual, con menos rutas.
