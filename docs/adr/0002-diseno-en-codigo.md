# ADR-0002 — Diseñar en código, sin Figma

- **Fecha:** 2026-12-10
- **Estado:** aceptado
- **Fase:** 5 (sustituye la fase tal como estaba definida)
- **Decide:** Miguel Mendoza (TEC)

## Contexto

El pipeline original situaba el diseño en Figma (Fase 5) y la maquetación después
(Fase 8), con una puerta entre medias: no se maqueta una sección cuya puerta de diseño
no esté aprobada. Esa puerta es la regla que evita maquetar dos veces.

Dos hechos la vuelven impracticable tal como estaba:

1. **La cuenta de Figma es del plan gratuito.** El Figma MCP solo puede *leer* el
   canvas; escribir requiere Professional, Education, Organization o Enterprise. El
   flujo previsto (generar tokens y componentes en Figma desde Claude Code) no es
   posible.
2. **El responsable técnico no quiere invertir en Figma** para este proyecto. Con plan
   gratuito, Figma significaría dibujar todo a mano y después traducirlo a código:
   el mismo trabajo dos veces, con una fuente de verdad que diverge en cuanto alguien
   ajusta un valor en el CSS.

Además, el material fotográfico disponible (48 fotos de celular, documentales) y la
paleta (extraída del logo) hacen que lo que haya que validar sea **cómo se ve el
sistema con contenido real en un navegador**, no cómo se ve un frame estático.

## Decisión

**El diseño se construye directamente en código.** La puerta de diseño pasa a ser una
**styleguide viva** en la ruta `/estilos/` del propio sitio: una página que muestra la
paleta con sus ratios de contraste calculados, la escala tipográfica a tamaño real, el
espaciado y todos los componentes con todos sus estados.

Esa página se aprueba en el navegador, a 1440 y a 390. Una vez aprobada, se congela y
rige igual que regía el archivo de Figma: ningún componente inventa valores, todo sale
de `tokens/tokens.json`.

## Alternativas consideradas

| Alternativa | Por qué no |
|---|---|
| **Figma con plan gratuito, a mano** | Trabajo duplicado y dos fuentes de verdad que divergen. El MCP no puede escribir, así que no hay automatización que lo compense |
| **Pagar Figma Professional** | El responsable técnico lo descartó para este proyecto. Education es gratuito pero requiere verificación y tarda |
| **Penpot** (alternativa libre) | Misma curva de trabajo manual y sin integración MCP: todos los costes de Figma sin su única ventaja |
| **Maquetar sin ninguna puerta de diseño** | Es exactamente el riesgo que el pipeline existe para evitar. Sin un sistema aprobado antes de las páginas, cada sección inventa sus valores y hay que rehacerlas al unificar |

## Consecuencias

**A favor**

- Una sola fuente de verdad: `tokens/tokens.json` → `tokens.css` → componentes.
  Imposible que el diseño y el código diverjan, porque son lo mismo.
- Se valida en el medio real: navegador, con las fotos reales, en los dos anchos, con
  el teclado y con `prefers-reduced-motion`. Un frame de Figma no prueba nada de eso.
- El contraste se verifica por script en CI, no a ojo.
- Elimina una fase de traducción completa (Figma → HTML), que es donde se pierde
  fidelidad.

**En contra / lo que perdemos**

- **No hay prototipo que enseñar al cliente antes de construir.** Para validar una
  dirección visual con Ccaytos habrá que enseñarles la styleguide y la primera página
  ya construidas. Si rechazan la dirección, se rehace código en vez de un frame.
  Mitigación: la styleguide es barata de iterar precisamente porque es CSS.
- Explorar alternativas visuales en paralelo es más caro que en Figma. Convergemos
  antes, con menos exploración.
- No queda un entregable de diseño independiente del repo, que algunos clientes
  esperan recibir.

**Qué habría que rehacer si esto cambia**

Nada del código. Si en el futuro hay presupuesto para Figma, se construye el archivo
*desde* los tokens ya existentes, en la dirección contraria a la original.

## Referencias

- `.claude/skills/web-design-system/references/figma-mcp.md` — requisitos de plan del MCP
- `docs/04-design-system.md` — el sistema que sustituye al archivo de Figma
- ADR-0003 — el reordenamiento de fases que esta decisión obliga
