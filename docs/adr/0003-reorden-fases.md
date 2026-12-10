# ADR-0003 — Adelantar el scaffold antes de la maqueta

- **Fecha:** 2026-12-10
- **Estado:** aceptado
- **Fase:** proceso
- **Decide:** Miguel Mendoza (TEC)

## Contexto

ADR-0002 convierte la puerta de diseño en una styleguide viva servida por el propio
sitio. Pero el orden de fases original era:

```
4 tokens → 5 Figma → 6 motion → 7 scaffold → 8 páginas → 9 motion impl → 10 QA
```

La styleguide no puede existir en la Fase 5 porque **todavía no hay proyecto donde
renderizarla**: el scaffold estaba en la 7.

Hay además un segundo motivo. La especificación de motion (Fase 6) se diseñó para
alimentarse de la guía de motion de Figma. Sin Figma, especificar movimiento sobre
páginas que aún no existen es describir en prosa algo que se decide mejor viéndolo.
Y de la Fase 1 ya sabemos exactamente qué técnica usa cada efecto y que todos cuestan
0 KB, así que el riesgo de dejarlo para después es bajo.

## Decisión

Nuevo orden:

```
4 tokens → 7 scaffold → 5′ styleguide en código → 8 páginas → 6+9 motion → 10 QA
```

- La **Fase 7 (scaffold)** se adelanta, en versión mínima: proyecto, generador de
  tokens, layout base con SEO y las rutas vacías. Sin CI ni dominio, que no hacen
  falta para renderizar la styleguide.
- La **Fase 5′** pasa a ser "maqueta en código": la styleguide `/estilos/`. Mantiene
  su carácter de puerta.
- Las **Fases 6 y 9 se fusionan**: especificar e implementar el motion en el mismo
  paso, sobre páginas ya construidas.

## Alternativas consideradas

| Alternativa | Por qué no |
|---|---|
| **Mantener el orden y hacer la styleguide en HTML suelto** | Habría que montar un servidor y unos estilos aparte, y luego portarlo. Trabajo desechable, y la styleguide dejaría de probar el sistema real |
| **Styleguide en Storybook o similar** | Una dependencia y un sistema de build enteros para un sitio de 17 rutas estáticas, contra la regla de no añadir librerías sin justificar su coste |
| **Mantener la Fase 6 separada y antes de maquetar** | Especificar motion en prosa, sin frames y sin páginas, produce una especificación que habrá que reescribir al implementarla |

## Consecuencias

**A favor**

- La styleguide se renderiza con el mismo Astro, el mismo CSS y los mismos tokens que
  el sitio final: lo que se aprueba es lo que se construye.
- Hay algo visible en el navegador mucho antes.
- El motion se decide viendo las páginas reales, no imaginándolas.

**En contra / lo que perdemos**

- El scaffold se construye antes de que el diseño esté aprobado. Si la dirección
  visual cambia de raíz, el layout base podría necesitar ajustes — acotado, porque el
  scaffold no maqueta nada: solo estructura, `<head>` y rutas vacías.
- Fusionar las fases 6 y 9 elimina una puerta intermedia. Se compensa manteniendo
  íntegro el DoD de motion (fallback, `prefers-reduced-motion`, presupuesto de KB)
  como condición para cerrar la fase fusionada.

**Qué habría que rehacer si esto cambia**

Nada: es un reordenamiento del proceso, no de la arquitectura. Los artefactos de cada
fase y sus DoD siguen siendo los mismos.

## Referencias

- ADR-0002 — la decisión que obliga a este reordenamiento
- `.claude/PIPELINE.md` §3 — fases y DoD actualizados
- `docs/01-referencias.md` — por qué el motion es de bajo riesgo (0 KB, técnicas ya identificadas)
