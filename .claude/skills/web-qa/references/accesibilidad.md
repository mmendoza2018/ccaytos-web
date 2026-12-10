# Auditoría de accesibilidad (WCAG 2.2 AA)

## Lo automatizable

```bash
# por ruta, sobre el sitio desplegado
npx @axe-core/cli https://<dominio>/ --exit
npx pa11y https://<dominio>/ --standard WCAG2AA
```

Las herramientas automáticas detectan alrededor de un tercio de los problemas reales.
Son el punto de partida, no la auditoría.

## Lo que hay que probar a mano

### Teclado

Recorrer cada plantilla con `Tab` desde el primer elemento:

- [ ] El primer elemento enfocable es "Saltar al contenido" y funciona
- [ ] El foco es **visible siempre**, con contraste 3:1 contra el fondo
- [ ] El orden del foco sigue el orden visual
- [ ] Nada enfocable está oculto (`Tab` no debe llevar a elementos invisibles)
- [ ] Nada interactivo es inalcanzable
- [ ] El menú móvil se abre, se recorre y se cierra con `Esc`
- [ ] Un carril de scroll horizontal es alcanzable (`tabindex="0"`) y tiene flechas
- [ ] No hay trampas de foco (entrar en un componente y no poder salir)
- [ ] Al navegar a otra página, el foco va al contenido principal, no se pierde

El foco visible es la verificación que más fallos descubre, y la que más se omite
porque `outline: none` suele estar en un reset.

```css
/* Lo correcto: nunca quitar el outline sin reemplazarlo */
:focus-visible {
  outline: 3px solid var(--color-foco);
  outline-offset: 2px;
}
```

### Lector de pantalla

Con NVDA (Windows) o VoiceOver (macOS), por plantilla:

- [ ] Los encabezados forman un índice coherente (navegación por encabezados)
- [ ] Hay landmarks: `banner`, `navigation`, `main`, `contentinfo`
- [ ] Las imágenes decorativas se omiten (`alt=""` o `aria-hidden`)
- [ ] Las imágenes informativas se describen de forma útil
- [ ] Los enlaces se entienden fuera de contexto ("leer más" no sirve: "leer más
      sobre el eje ambiental" sí, o un `aria-label` que lo complete)
- [ ] Los botones anuncian lo que hacen
- [ ] Los errores de formulario se anuncian al producirse
- [ ] El estado de envío se anuncia (`aria-live="polite"`)
- [ ] Ningún texto importante vive solo dentro de un `canvas` o un SVG decorativo

### Contraste

Verificado en la Fase 4 con `npm run contraste` para los tokens. En QA se verifican
los casos que los tokens no cubren:

- [ ] Texto sobre imagen o sobre vídeo (medir contra la zona más clara, no el promedio)
- [ ] Marcadores de posición de los campos de formulario
- [ ] Estados `hover`, `visited`, `deshabilitado`
- [ ] El anillo de foco contra cada fondo donde aparezca
- [ ] Iconos que transmiten información (3:1)
- [ ] Bordes de campos de formulario (3:1)

### Movimiento

- [ ] Con `prefers-reduced-motion: reduce` nada se mueve de forma significativa
- [ ] Ninguna animación se repite indefinidamente sin forma de pararla
- [ ] Nada parpadea más de 3 veces por segundo
- [ ] El contenido en movimiento automático (carrusel) tiene botón de pausa
- [ ] El efecto de parallax no provoca mareo: desplazamientos pequeños

### Zoom y adaptación

- [ ] A 200% de zoom no hay scroll horizontal ni texto cortado
- [ ] A 400% (equivalente a 320px de ancho) el contenido sigue usable
- [ ] Con el tamaño de fuente del sistema aumentado, el layout no se rompe
- [ ] En orientación horizontal en móvil nada queda inaccesible

Esto exige `rem` en tipografía y en espaciados verticales, y evitar alturas fijas en
`px` en contenedores de texto.

### Formularios

- [ ] Cada campo tiene `<label>` **visible** y asociado por `for`/`id`
- [ ] El marcador de posición no se usa como etiqueta
- [ ] Los campos obligatorios se indican de forma visible y programática (`required`)
- [ ] Los errores se describen en texto, junto al campo, no solo con color
- [ ] `autocomplete` correcto en nombre, correo, teléfono
- [ ] `inputmode` adecuado para que el teclado móvil sea el correcto
- [ ] El objetivo táctil mínimo es 24×24 px (AA) y preferiblemente 44×44

### Contenido

- [ ] `lang` correcto en `<html>`; `lang` en fragmentos en otro idioma
- [ ] Un solo `<h1>` por página, sin saltos de nivel (h2 → h4)
- [ ] Las tablas de datos tienen `<th>` con `scope`
- [ ] Los PDFs enlazados: indicar formato y peso en el texto del enlace
- [ ] Nada se comunica solo por color (un eje "verde" también necesita su nombre)

## Registrar en docs/07-qa.md

| # | Problema | Plantilla | Criterio WCAG | Gravedad | Estado |
|---|---|---|---|---|---|

Gravedad: `bloqueante` (impide usar el sitio), `grave`, `menor`. Los bloqueantes
impiden lanzar; no se negocian.
