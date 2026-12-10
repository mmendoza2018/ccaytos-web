# Figma MCP: instalación, permisos y orden de trabajo

## Instalación en Claude Code

```bash
# Opción recomendada: plugin oficial (MCP + skills de Figma)
claude plugin install figma@claude-plugins-official

# Opción manual: servidor remoto
claude mcp add --scope user --transport http figma https://mcp.figma.com/mcp
```

Luego autenticar y comprobar con `/mcp` que el servidor aparece conectado.

## Verificar permisos ANTES de planificar la Fase 5

| Capacidad | Requisito |
|---|---|
| **Leer** diseño (frames, variables, auto layout) → código | Cualquier plan, con acceso al archivo |
| **Escribir en canvas** (crear/editar frames, componentes, variables) | Plan Professional, Education, Organization o Enterprise **y** permiso de edición del archivo |
| **Code to canvas** (capturar el sitio y mandarlo a Figma como capas) | Igual que escribir |

Education es gratuito para estudiantes y docentes verificados: si aplica, tramitarlo
antes de la Fase 4, porque tarda.

**Plan B con cuenta gratuita** (registrarlo en `docs/05-figma.md` si es el caso):
el diseño se construye a mano en Figma y el MCP se usa **solo para leer**. El flujo
sigue funcionando; lo que se pierde es generar el archivo desde el código. En ese
escenario, los tokens se escriben primero en `tokens/tokens.json` y se replican a mano
como variables de Figma, con una revisión de equivalencia al cerrar la Fase 4.

## Orden de trabajo en el archivo de Figma

No saltarse el orden: cada paso consume el anterior.

1. **Variables / tokens.** Con los nombres exactos de `tokens.json` (ver SKILL.md
   §Convención). Primero los primitivos, luego los roles como alias de primitivos.
2. **Estilos de texto** derivados de las variables tipográficas, uno por nivel
   semántico.
3. **Componentes base** con auto layout y todas las variantes de estado. Un componente
   sin auto layout genera código con posiciones absolutas: inservible.
4. **Wireframes** de baja fidelidad de cada plantilla de la Fase 2 → validar con el
   cliente *antes* de pintar nada.
5. **UI final** en 1440 (escritorio) y 390 (móvil) para cada plantilla. Si una
   plantilla tiene estados vacíos (listado sin resultados, formulario enviado), se
   diseñan aquí o se improvisarán en la Fase 8.
6. **Prototipo** de las interacciones clave con Smart Animate, para explicárselas al
   cliente sin necesidad de código.
7. **Guía de motion**: frames que documenten cada animación (estado inicial, final,
   duración, easing, disparador). Es el insumo de la Fase 6.

## Convención de nombres de páginas y frames

```
00 · Tokens
01 · Componentes
02 · Wireframes
10 · Home            →  frame "Home / Desktop 1440", "Home / Mobile 390"
11 · <plantilla>     →  frame "<plantilla> / Desktop 1440", …
90 · Motion
99 · Descartes
```

El nombre del frame debe permitir encontrarlo desde el nombre de la ruta en
`docs/02-ia-sitemap.md`. Registrar la correspondencia ruta ↔ frame en
`docs/05-figma.md`: es lo que hace que la Fase 8 sea mecánica.

## Leer un frame antes de maquetar (Fase 8)

Procedimiento por componente o sección:

1. Pedir al MCP el frame concreto (por nombre o enlace con `node-id`).
2. Extraer: estructura de auto layout, variables usadas, espaciados, tipografía.
3. **Traducir, no copiar.** El código que genera el MCP es un punto de partida:
   - reemplazar valores literales por `var(--token)`,
   - reemplazar `div` anidados por HTML semántico (`section`, `article`, `nav`, `h2`),
   - reemplazar posiciones absolutas por grid/flex,
   - añadir los atributos de accesibilidad que Figma no conoce.
4. Comparar el resultado con el frame en los dos anchos antes de dar por hecha la
   sección.

Si el frame usa un valor que no corresponde a ningún token, **no inventar el token**:
es una divergencia del diseño. Anotarla y resolverla en la Fase 4 (añadir el token o
corregir el frame). Esta es la vía por la que un design system se degrada en silencio.

## Qué registrar en `docs/05-figma.md`

- URL del archivo y plan de la cuenta.
- Tabla ruta ↔ frame (escritorio y móvil) con su estado: `wireframe` / `UI` /
  `aprobado`.
- Divergencias pendientes entre Figma y `tokens.json`.
- Fecha y persona que aprobó cada plantilla.
