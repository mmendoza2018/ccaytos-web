# Contenido y faltantes (Fase 3)

## Formato del checklist de faltantes

| # | Qué falta | Para qué ruta | Dueño | Fecha comprometida | Estado | Bloquea |
|---|---|---|---|---|---|---|

- **Dueño** es una persona con nombre, nunca "la organización" ni "el equipo".
- **Bloquea** indica qué puerta no se puede cerrar sin esto. Si no bloquea nada, no es
  faltante: es un deseo, va a una lista aparte.
- **Estado**: `pedido` → `prometido` → `recibido` → `aprobado`.

## Marcado de placeholders en el código

Un formato único y detectable, para poder auditar antes de lanzar:

```html
<!-- PENDIENTE(maria, 2027-01-15): cifra real de voluntarios activos -->
<p class="dato">120<span class="dato__nota">(provisional)</span></p>
```

Auditoría previa al lanzamiento: buscar `PENDIENTE(` en todo el repo. Si devuelve
resultados, la Fase 10 no cierra. Añadir esa búsqueda al CI si el proyecto tiene CI.

Nunca dejar texto *lorem ipsum* en una rama que pueda desplegarse: usar contenido
provisional plausible y marcado. El lorem llega a producción con más frecuencia de la
que nadie admite.

## Cifras y datos sensibles

Toda cifra pública necesita, por escrito del cliente:
- el valor,
- el período que cubre,
- la fuente o quién la certifica,
- si es acumulada o actual.

Registrar en `docs/03-contenido.md` una tabla de cifras con esas cuatro columnas. En
el sitio, mostrar el período junto a la cifra ("desde 2021"): una cifra sin período
envejece mal y se vuelve falsa sin que nadie la toque.

## Imágenes

| Verificación | Por qué |
|---|---|
| Autorización de la persona retratada | Legal |
| Autorización del tutor si hay menores | Legal, no negociable |
| Resolución suficiente para el uso previsto | Calidad |
| Sin datos identificables de fondo (placas, direcciones, uniformes escolares) | Privacidad |
| Texto alternativo redactado por quien conoce la escena | Accesibilidad y SEO |

El `alt` lo escribe quien sabe qué pasa en la foto, no quien maqueta. Pedirlo junto a
la foto, en la misma tanda.

## Logos de terceros

Para cada aliado o patrocinador: permiso de uso por escrito, archivo en vector, y
versión monocroma si el diseño la necesita. Sin permiso escrito, el logo no se
publica aunque la relación sea buena.

## Contenido legal

Si el sitio tiene formularios, necesita aviso de privacidad: qué datos se recogen,
para qué, quién los ve, cuánto se guardan, cómo se piden de vuelta. Es contenido de
la Fase 3 con dueño, no una página que se improvisa el día del lanzamiento.

## Contenido editable por el cliente

Decidir en esta fase, no en la 7: qué partes del contenido va a cambiar el cliente
solo. Para cada una, elegir el mecanismo menos frágil que el mantenedor pueda operar:

| Nivel del mantenedor | Mecanismo |
|---|---|
| No técnico, cambios frecuentes | CMS externo o hoja de cálculo publicada |
| No técnico, cambios raros | Nos lo pide y lo hacemos nosotros (y se dice así) |
| Puede editar texto plano | Markdown en el repo con interfaz web de GitHub |
| Usa Git | Markdown + PR |

Prometer "lo editas tú" a alguien que no puede editarlo es la causa de que los sitios
queden congelados a los seis meses.
