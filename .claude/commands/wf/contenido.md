---
description: Fase 3 — inventario de contenido, placeholders con dueño y persecución de faltantes
argument-hint: "[sección, ruta o fuente a procesar]"
---

Fase 3 del pipeline. Carga el skill `web-discovery` y trabaja `docs/03-contenido.md`.

Alcance de esta sesión: $ARGUMENTS

Procedimiento:

1. Lee `docs/02-ia-sitemap.md` (la matriz contenido × sección) y `docs/03-contenido.md`.
2. Para cada bloque de contenido de la matriz, determina su estado: `existe`,
   `hay que redactarlo`, `falta del cliente`.
3. Lo que existe: ordénalo en `src/content/` o `content/` según la ruta a la que
   pertenece, con el frontmatter que exige el esquema de la colección.
4. Lo que hay que redactar: redáctalo, respetando el tono definido en el brief, y
   márcalo como borrador pendiente de aprobación del cliente.
5. Lo que falta del cliente: a la tabla de faltantes con **dueño (nombre de persona) y
   fecha comprometida**. Sin esos dos datos, no es un faltante gestionado: pídelos.
6. En el código, todo placeholder se marca con el formato auditable:
   `PENDIENTE(dueño, AAAA-MM-DD): descripción`.

Verificaciones obligatorias de esta fase:

- **Cifras**: cada una necesita valor, período, fuente y si es acumulada o actual.
  Una cifra sin período envejece y se vuelve falsa. Tabla en `docs/03-contenido.md`.
- **Fotos**: autorización de la persona retratada; si hay menores, autorización del
  tutor. Sin eso no se publica, aunque la foto sea buena.
- **Logos de terceros**: permiso de uso por escrito.
- **`alt`**: lo redacta quien conoce la escena. Pídelo junto a la foto.
- **Contenido legal**: si hay formularios, hace falta aviso de privacidad. Es
  contenido de esta fase, con dueño.

Nunca dejes *lorem ipsum* en un archivo que pueda desplegarse. Usa contenido
provisional plausible y marcado.

Al terminar, verifica el DoD de la Fase 3 y lista los faltantes con dueño y fecha.
Esta puerta la aprueba el cliente.
