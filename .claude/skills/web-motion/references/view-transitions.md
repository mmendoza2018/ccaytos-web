# View Transitions entre documentos

Permiten que un sitio **multipágina** se sienta continuo: el navegador anima de un
documento al siguiente. Esto es lo que hace innecesario un router en el cliente.

Soporte: Chrome/Edge y Safari sí; Firefox parcial. Se usa como **mejora progresiva**:
donde no hay soporte, la navegación es la normal de siempre.

## Activación

```css
/* en el CSS global, cargado en todas las páginas */
@view-transition { navigation: auto; }

@media (prefers-reduced-motion: reduce) {
  @view-transition { navigation: none; }
}
```

Requisitos para que funcione:
- Misma **origen** (mismo dominio y esquema).
- Navegación iniciada por el usuario (clic en enlace, no `location.replace`).
- Ambas páginas deben declarar `@view-transition`. Si la de destino no lo hace, no hay
  transición.

## Elemento persistente entre rutas

Un elemento con el mismo `view-transition-name` en origen y destino se anima de una
posición a la otra en vez de desaparecer y reaparecer.

```css
.marca       { view-transition-name: marca; }
.linea-guia  { view-transition-name: guia; }

/* El nombre debe ser ÚNICO por documento: dos elementos con el mismo nombre
   cancelan la transición entera y la consola avisa. */
```

Caso típico: una línea o forma que recorre el sitio y debe mantenerse al navegar. Se
le da el mismo nombre en todas las plantillas y el navegador interpola su geometría.

## Personalizar la animación

```css
/* La raíz: cruce suave por defecto */
::view-transition-old(root) { animation: salir 200ms ease both; }
::view-transition-new(root) { animation: entrar 320ms var(--motion-easing-salida) both; }

@keyframes salir  { to   { opacity: 0; } }
@keyframes entrar { from { opacity: 0; transform: translateY(1rem); } }

/* Un elemento concreto */
::view-transition-group(guia)     { animation-duration: 480ms; }
::view-transition-image-pair(guia){ isolation: auto; }
```

Para transiciones distintas según el tipo de navegación, marcar el documento:

```html
<meta name="view-transition" content="same-origin" />
```

```css
/* tipos de transición desde CSS (soporte reciente, comprobar) */
@view-transition { navigation: auto; types: seccion; }
:root:active-view-transition-type(seccion) ::view-transition-new(root) { /* … */ }
```

Si el soporte de `types` no está garantizado, la alternativa sin JS es diferenciar por
clase en `<html>` según la plantilla de la página.

## Reglas de uso

1. **Duraciones cortas.** Entre 200 y 400 ms. Una transición de 800 ms entre páginas
   se siente como latencia, no como diseño.
2. **No animar el contenido principal entero.** Animar la raíz con un cruce y, como
   mucho, 1-3 elementos con nombre. Cada nombre es un grupo más que el navegador
   captura y compone.
3. **No usarlas para tapar lentitud.** Si el documento de destino tarda, la transición
   espera y el usuario ve la página congelada. Primero rendimiento, luego transición.
4. **Cuidado con el foco.** Tras navegar, el foco debe ir al `<h1>` o al contenido
   principal. La transición no lo mueve sola.
5. **Verificar en Firefox**: debe verse una navegación normal, sin saltos ni
   elementos invisibles.

## Depurar

- Un nombre duplicado en el mismo documento → la transición se cancela entera. Buscar
  avisos en consola.
- Un elemento con `view-transition-name` dentro de un contenedor con `filter`,
  `backdrop-filter` u `opacity` menor que 1 se captura mal: subirlo de nivel.
- `content-visibility: auto` en el elemento nombrado puede hacer que no se capture.
- Un elemento `display: none` en el destino sí anima la salida, pero no la entrada:
  es el comportamiento correcto, no un bug.
