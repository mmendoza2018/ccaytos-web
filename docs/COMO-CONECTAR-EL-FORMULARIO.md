# Cómo conectar los formularios

Los **dos** formularios del sitio —el general y el de voluntariado— están
maquetados, validan y son accesibles, pero **todavía no pueden enviar**: falta
el sitio donde dejar los datos. Mientras tanto, en su lugar se ofrecen el
correo y las redes, así que ninguna página queda sin salida.

Esto se arregla en unos 15 minutos y no hay que saber programar: se copia un
archivo y se pegan dos líneas. Todo queda en una cuenta de Google de Ccaytos —
ni yo ni ningún tercero vemos los envíos.

**Coste: cero.** No hay plan de pago, ni límite de envíos que vayas a alcanzar.

---

## Lo que necesitas antes de empezar

Una **cuenta de Google** que vaya a ser de la organización, no personal. Si no
existe todavía, créala ahora: será la dueña de la hoja de cálculo, del script y
la que reciba los avisos por correo. Cambiar de dueño después es un lío.

---

## 1 · Crea la hoja de cálculo

1. Entra en [sheets.google.com](https://sheets.google.com) con esa cuenta.
2. Crea una hoja en blanco.
3. Ponle de nombre **`Ccaytos · Formularios web`**.

No crees pestañas ni cabeceras: el script crea las dos solo —`contacto` y
`voluntariado`— la primera vez que llega un envío de cada tipo.

Todo lo que no es apuntarse de voluntario entra por `contacto` y se distingue
por la columna **`motivo`**: «Propuesta de alianza», «Quiero donar», «Prensa»…
Para ver solo las alianzas, filtra esa columna.

---

## 2 · Pega el script

1. En la hoja: menú **Extensiones → Apps Script**.
2. Se abre un editor con un archivo `Código.gs` que trae algo como
   `function myFunction() {}`. **Borra todo lo que haya dentro.**
3. Abre el archivo `scripts/apps-script/Codigo.gs` de este repositorio, copia
   **todo** su contenido y pégalo ahí.
4. Guarda con el icono del disquete (o `Ctrl+S`).
5. Arriba a la izquierda, donde pone «Proyecto sin título», ponle
   **`Formularios Ccaytos`**.

---

## 3 · Di a dónde llegan los avisos

El correo no se escribe dentro del script: este archivo está en el repositorio
y el repositorio puede acabar siendo público. Va en una propiedad, que es un
sitio privado del proyecto.

1. En el editor, menú de la izquierda: **⚙ Configuración del proyecto**.
2. Baja hasta **Propiedades del script** → **Añadir propiedad del script**.
3. Rellena:
   - **Propiedad:** `AVISAR_A`
   - **Valor:** el correo donde quieres recibir el aviso de cada envío
4. **Guardar propiedades del script.**

Si te saltas este paso no se rompe nada: los envíos se guardan igual en la
hoja, simplemente no llega el correo.

---

## 4 · Publícalo

1. Arriba a la derecha: **Implementar → Nueva implementación**.
2. Pulsa el engranaje ⚙ junto a «Seleccionar tipo» y elige
   **Aplicación web**.
3. Rellena:
   - **Descripción:** `v1`
   - **Ejecutar como:** `Yo (tu-correo@…)`
   - **Quién tiene acceso:** **`Cualquier usuario`** ← **esto es lo importante**
4. **Implementar.**
5. Google pedirá permisos. Es tu propio script pidiendo acceso a tu propia
   hoja y a tu correo:
   - **Autorizar acceso** → elige tu cuenta
   - Saldrá **«Google no ha verificado esta aplicación»**. Es normal: la
     aplicación eres tú. Pulsa **Configuración avanzada** → **Ir a Formularios
     Ccaytos (no seguro)** → **Permitir**.
6. Copia la **URL de la aplicación web**. Termina en `/exec`.

> ⚠️ Si eliges «Solo yo» en vez de «Cualquier usuario», el formulario del sitio
> recibirá un error de permisos en cada envío. Es el fallo más habitual.

---

## 5 · Comprueba que está vivo

Pega la URL en el navegador y ábrela. Debe responder:

```json
{"ok":true,"servicio":"formularios Ccaytos AQP"}
```

Si ves eso, funciona. Si ves una página de error de Google, vuelve al paso 4 y
revisa «Quién tiene acceso».

---

## 6 · Pásame la URL

La URL va a **dos sitios** del repositorio:

- `cliente.yml` → `formularios.endpoint`
- `src/data/site.json` → `formularios.endpoint`

Son dos porque `site.json` se mantiene a mano; está anotado en su primera
línea. Puedes pegármela por chat y lo hago yo, o cambiarla tú: en cuanto deja
de poner `PENDIENTE`, los campos y el botón de enviar aparecen solos en los dos
formularios. No hay nada más que tocar.

---

## Qué pasa con cada envío

1. El navegador valida y, si falta algo, enfoca el primer campo con error.
2. Manda los datos como JSON. *(Detalle técnico: se envían con
   `Content-Type: text/plain`. Apps Script no deja configurar las cabeceras
   CORS, y mandarlo como texto plano evita la petición de verificación previa
   que lo haría fallar. Ya está así en el código.)*
3. El script descarta los bots por el **honeypot** — un campo invisible que
   solo rellenan ellos — y responde que todo fue bien, para no darles pistas.
4. Vuelve a validar en el servidor. La validación del navegador se salta con
   dos líneas de consola; esta no.
5. Guarda la fila en la pestaña del formulario correspondiente.
6. Te manda el aviso por correo, con **responder-a** puesto en el correo de
   quien escribió: le respondes desde tu bandeja sin copiar nada.

### Una pestaña por formulario

| Pestaña | De dónde llega | Columnas |
|---|---|---|
| `contacto` | `/contacto/`, `/aliados/` y el cierre de la home | nombre · organizacion · correo · telefono · **motivo** · mensaje |
| `voluntariado` | `/voluntariado/` | nombre · correo · telefono · ocupacion · eje · disponibilidad · motivacion |

`/dona/` no manda nada: las donaciones se coordinan escribiendo a
`ccaytosaqp2022@gmail.com`.

---

## Si algún día llega demasiado spam

Hoy solo hay honeypot, que para este volumen sobra. Si deja de bastar, el
siguiente paso es Cloudflare Turnstile: es gratis y no muestra puzles a los
usuarios. Requiere tres cosas —el widget en el marcado, mandar el token en el
envío y comprobarlo en el script—, y **no hay que activar solo una**: si el
script exige un token que el sitio no manda, se rechazan todos los envíos.
Avísame y lo pongo entero.

---

## Cambiar el script más adelante

Si editas `Codigo.gs`, los cambios **no salen hasta que vuelvas a implementar**:
**Implementar → Gestionar implementaciones → ✏️ editar → Versión: Nueva
versión → Implementar**. La URL no cambia.
