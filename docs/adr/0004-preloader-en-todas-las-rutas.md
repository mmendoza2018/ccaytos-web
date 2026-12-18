# ADR-0004 — El preloader va en todas las rutas públicas, no solo en la home

- **Fecha:** 2026-12-18
- **Estado:** aceptado
- **Fase:** 6+9 (motion)
- **Decide:** Miguel Mendoza (TEC)

## Contexto

`docs/06-motion.md`, efecto 10, especifica el preloader con cinco mitigaciones. Una
de ellas es **«solo en `/`, nunca en rutas internas»**, escrita para contener tres
objeciones: que el preloader tape una página que ya estaba lista, que acabe siendo
el elemento del LCP, y que estorbe al objetivo UX nº 1 (llegar al formulario de
alianzas en un clic).

Al revisar el sitio completo apareció que esa mitigación **produce justo lo que
quería evitar**.

El preloader se limita a una vez por sesión con `sessionStorage`, y la bandera
`ccaytos:preloader` **solo se escribe cuando el componente llega a renderizarse**.
Como solo estaba en la home, la secuencia real de alguien que llega desde
Instagram a `/voluntariado/` era:

| | Página | Qué pasaba |
|---|---|---|
| 1 | `/voluntariado/` | sin preloader, sin bandera |
| 2 | `/nosotros/` | nada |
| 3 | `/ejes/` | nada |
| 4 | **`/`** (pulsa el logo) | **el preloader aparece aquí** |

Una pantalla de carga de 4 s en la cuarta página vista, después de un minuto
leyendo. Eso no es una presentación de marca: es una interrupción. Y el visitante
que más probablemente entra por una ruta interna —el que viene de redes, que es
el canal principal de Ccaytos— **no veía nunca** la animación que el cliente eligió
como sello.

Las tres objeciones originales, revisadas con el sitio ya construido:

1. **«Tapa una página que ya estaba lista.»** Cierto, y sigue siéndolo. Pero es el
   coste que el cliente aceptó explícitamente el 2026-12-10 («será nuestro sello,
   no importa sacrificar segundos»), y no cambia según la ruta.
2. **«Riesgo de ser el LCP.»** Medido tras implementarlo: el LCP es el `<h1>`, no el
   preloader — el contenido se renderiza debajo desde el principio y el preloader
   solo lo cubre. La objeción está resuelta empíricamente, y la medición no depende
   de qué ruta sea.
3. **«Fricción contra el objetivo nº 1.»** Es la única que sigue viva, y en una
   ruta interna pesa más. Se compensa con que **solo ocurre una vez por sesión**:
   quien llega buscando el formulario de alianzas lo espera una vez, no en cada
   página. Hoy, en cambio, lo esperaría igual —solo que más tarde y por sorpresa.

## Decisión

El preloader se activa **por defecto en todas las rutas**, y las internas lo apagan.

- `BaseLayout.astro`: `preloader = true` en lugar de `false`.
- Lo apagan `preloader={false}`: `/estilos/`, `/preloader/` y `/404`. Un preloader
  encima del banco de preloaders es absurdo, y en un 404 retrasa la única
  información útil de la página.
- **El resto del efecto 10 no cambia**: una vez por sesión, 4 s fijos, inyectado por
  JS, nada con `prefers-reduced-motion`, contenido renderizado debajo.

## Alternativas descartadas

- **Dejarlo solo en la home.** Es lo que había. Regala el sello a quien no lo
  necesita —el que ya escribió el dominio— y se lo impone por sorpresa a mitad de
  sesión al que viene de redes.
- **Escribir la bandera de `sessionStorage` en todas las rutas pero mostrar el
  preloader solo en la home.** Arregla la interrupción a mitad de sesión, pero
  entonces quien entra por una ruta interna no ve la animación nunca. Se descarta:
  el cliente la quiere como primera impresión, y la primera impresión es la página
  por la que se entra, no la home.
- **Acortar la duración en rutas internas.** Dos ritmos distintos para la misma
  animación, y la de 4 s está calculada para que el saludo del cuy no se corte a
  media mano. Se descarta por complejidad sin beneficio claro.

## Consecuencias

- Quien entra por cualquier página ve la marca una vez. Quien navega no la ve más.
- La espera de 4 s se traslada de la cuarta página vista a la primera, que es donde
  un visitante tolera una presentación y no la lee como un fallo.
- `docs/06-motion.md` §efecto 10 y §«El preloader: la decisión discutible» quedan
  corregidos: la mitigación «solo en `/`» se sustituye por «todas las públicas, una
  vez por sesión».
- Verificado en el build de producción sobre una sesión simulada: el preloader sale
  en `/voluntariado/` (llegada) y no vuelve a salir en `/nosotros/`, `/` ni
  `/aliados/`.
