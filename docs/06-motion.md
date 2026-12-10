# 06 · Especificación de motion

> Fase 6. Aprueban: técnico + cliente. DoD en `.claude/PIPELINE.md` §Fase 6.
> Técnicas: skill `web-motion` y sus referencias.

## Especificación

| # | Efecto | Sección / ruta | Disparador | Duración | Easing | Técnica | KB | Estado inicial sin JS | Con reduced-motion |
|---|---|---|---|---|---|---|---|---|---|

Las dos últimas columnas no son opcionales: un `opacity: 0` esperando un observador
que nunca llega es contenido invisible, y "no lo decidí" no es una respuesta.

## Presupuesto

| | KB |
|---|---|
| Suma de los efectos | |
| Presupuesto (`cliente.yml`) | |
| Margen | |

## Carga diferida

| Recurso | Condición de carga | Fallback estático | ¿Es el LCP? |
|---|---|---|---|

## Qué se apaga en móvil

| Efecto | Por qué | Qué se ve en su lugar |
|---|---|---|

## Verificación (al cerrar la Fase 9)

- [ ] Con `prefers-reduced-motion: reduce`
- [ ] Con JavaScript deshabilitado
- [ ] Con red 3G simulada (el preloader sale por tiempo)
- [ ] Solo con teclado (el foco no se pierde en contenedores animados)
- [ ] En móvil real de gama media
- [ ] KB reales medidos contra el presupuesto
