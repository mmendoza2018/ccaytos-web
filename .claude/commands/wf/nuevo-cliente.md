---
description: Clonar el método a una carpeta nueva para un cliente nuevo
argument-hint: "<nombre-del-cliente> [ruta destino]"
---

Crea un proyecto nuevo con este mismo método, sin arrastrar los artefactos de este
cliente.

Cliente nuevo: $ARGUMENTS

## Qué se copia y qué no

| Se copia (el método) | No se copia (artefactos de este cliente) |
|---|---|
| `.claude/PIPELINE.md` | `docs/00..07-*.md` |
| `.claude/skills/` completo | `docs/adr/` |
| `.claude/commands/` completo | `docs/ESTADO.md` (se crea en blanco) |
| `.claude/agents/` completo | `docs/PLAN.md` |
| `.claude/templates/` completo | `cliente.yml` (se genera de la plantilla) |
| `.claude/settings.json` | `src/`, `tokens/`, `public/`, `package.json` |

## Procedimiento

1. Determina la ruta destino. Si el usuario no la dio, propón la carpeta hermana de
   este proyecto con el nombre del cliente en kebab-case, y **confirma antes de
   crear**. Si la carpeta ya existe y no está vacía, detente y pregunta.
2. Copia el método según la tabla de arriba.
3. Crea en el destino:
   - `cliente.yml` desde `.claude/templates/cliente.yml.tpl`, con los `TODO` intactos
   - `CLAUDE.md` desde `.claude/templates/CLAUDE.md.tpl`, sustituyendo `{{CLIENTE}}` y
     `{{COMANDOS}}` (la tabla de comandos de este `CLAUDE.md`)
   - `docs/ESTADO.md` desde `.claude/templates/docs/ESTADO.md`, en Fase 0 sin arrancar
   - `docs/` con las plantillas de `.claude/templates/docs/` copiadas vacías
   - `docs/adr/.gitkeep`
4. Verifica que en el destino no quedó **ningún** dato del cliente anterior: busca su
   nombre, su dominio y sus endpoints en todos los archivos copiados. Esta
   verificación no es opcional: filtrar los datos de un cliente al proyecto de otro es
   el peor fallo posible de este flujo.
5. Reporta el árbol creado y di que el siguiente paso es abrir Claude Code en esa
   carpeta y ejecutar `/wf:brief`.

## Mejoras del método

Si durante este proyecto el método mejoró (un skill más claro, un error que se
repitió, una verificación que faltaba), ese cambio pertenece a `.claude/`, no a
`docs/`. Antes de copiar, pregunta si hay aprendizajes que convenga incorporar al
método para que el cliente nuevo los herede.
