---
description: Registrar una decisión técnica o de diseño como ADR
argument-hint: "<la decisión en una frase>"
---

Registra la decisión como ADR en `docs/adr/`.

Decisión: $ARGUMENTS

1. Mira `docs/adr/` para saber el siguiente número (`NNNN`, 4 dígitos) y para
   comprobar si ya existe un ADR que esta decisión **supersede**. Si lo supersede,
   actualiza el antiguo con un encabezado `> Superado por ADR-NNNN` en lugar de
   borrarlo: el histórico es el valor del registro.
2. Escribe `docs/adr/NNNN-<slug>.md` con esta estructura:

```markdown
# ADR-NNNN — <título corto en forma de decisión>

- **Fecha:** AAAA-MM-DD
- **Estado:** aceptado | propuesto | superado por ADR-NNNN
- **Fase:** <número del pipeline>
- **Decide:** <quién>

## Contexto

Qué problema obliga a decidir. Qué restricciones hay (presupuesto, plazo, quién
mantendrá el sitio, plan de las herramientas). Sin adjetivos: hechos.

## Decisión

Qué hacemos, en una frase afirmativa.

## Alternativas consideradas

| Alternativa | Por qué no |
|---|---|

Una alternativa descartada sin motivo escrito volverá a discutirse en tres semanas.

## Consecuencias

**A favor:** …

**En contra / lo que perdemos:** …   ← obligatorio; si no hay coste, no era una decisión

**Qué habría que rehacer si esto cambia:** …

## Referencias

Enlaces, mediciones, el artefacto de fase que lo respalda.
```

3. Si la decisión afecta a `cliente.yml` (una librería autorizada, un cambio de
   stack, de hosting o de presupuesto), actualiza también ese archivo.
4. Añade una línea al historial de `docs/ESTADO.md` apuntando al ADR.
5. Si la decisión contradice un artefacto de fase ya aprobado, dilo explícitamente y
   propón qué artefacto hay que actualizar y qué trabajo habría que rehacer. Cambiar
   el código sin actualizar el artefacto es lo que hace divergir el diseño del sitio.
