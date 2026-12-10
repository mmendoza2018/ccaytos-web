# Formularios en un sitio sin backend

## Decisión

| Opción | Cuándo | Contras |
|---|---|---|
| **Google Apps Script → Sheets** | Por defecto en proyectos sin presupuesto; los datos quedan en la cuenta del cliente | Hay que programar y desplegar el endpoint |
| Formspree / Web3Forms | Prisa, pocos envíos | Límite en plan gratuito; datos en un tercero |
| Netlify / Cloudflare Forms | Si el hosting ya es ese | Ata el proyecto a la plataforma |

En hosting estático tipo GitHub Pages, Apps Script es la opción que deja los datos en
manos del cliente sin costo. Es la recomendada salvo motivo registrado en un ADR.

## Endpoint — Apps Script

En la hoja de cálculo del cliente: Extensiones → Apps Script. Pegar, desplegar como
**aplicación web** con acceso "cualquier persona", y guardar la URL en
`formularios.endpoint` de `cliente.yml`.

```js
const HOJA = 'Envios';
const SECRETO_TURNSTILE = PropertiesService.getScriptProperties().getProperty('TURNSTILE_SECRET');
const AVISAR_A = PropertiesService.getScriptProperties().getProperty('AVISAR_A');
const CAMPOS = ['tipo', 'nombre', 'organizacion', 'correo', 'telefono', 'mensaje'];

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);

    // 1. honeypot: si viene relleno, es un bot. Responder 200 para no darle señal.
    if (d.sitioweb) return ok({ ok: true });

    // 2. Turnstile
    if (SECRETO_TURNSTILE) {
      const r = UrlFetchApp.fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'post',
        payload: { secret: SECRETO_TURNSTILE, response: d.token || '' },
        muteHttpExceptions: true,
      });
      if (!JSON.parse(r.getContentText()).success) return ok({ ok: false, error: 'captcha' });
    }

    // 3. validación mínima en servidor (el cliente puede saltarse la del navegador)
    if (!d.nombre || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.correo || '')) {
      return ok({ ok: false, error: 'datos' });
    }
    if ((d.mensaje || '').length > 4000) return ok({ ok: false, error: 'largo' });

    // 4. guardar
    const hoja = SpreadsheetApp.getActive().getSheetByName(HOJA)
      || SpreadsheetApp.getActive().insertSheet(HOJA);
    if (hoja.getLastRow() === 0) hoja.appendRow(['fecha', ...CAMPOS, 'origen']);
    hoja.appendRow([new Date(), ...CAMPOS.map(c => d[c] || ''), d.origen || '']);

    // 5. avisar
    if (AVISAR_A) {
      MailApp.sendEmail({
        to: AVISAR_A,
        subject: `Nuevo envío (${d.tipo || 'contacto'}) — ${d.nombre}`,
        body: CAMPOS.map(c => `${c}: ${d[c] || '—'}`).join('\n'),
        replyTo: d.correo,
      });
    }
    return ok({ ok: true });
  } catch (err) {
    console.error(err);
    return ok({ ok: false, error: 'servidor' });
  }
}

function ok(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
```

El secreto de Turnstile y el correo de aviso van en **propiedades del script**, no en
el código: el código se puede acabar publicando en el repo.

Nota sobre CORS: Apps Script no devuelve cabeceras CORS configurables. Enviar con
`fetch` y `Content-Type: text/plain;charset=utf-8` evita la petición de verificación
previa; el `doPost` igual recibe el JSON en `e.postData.contents`.

## HTML del formulario

```html
<form class="form" data-form action="<endpoint>" method="post" novalidate>
  <input type="hidden" name="tipo" value="alianza" />

  <div class="campo">
    <label for="f-nombre">Nombre y apellido <abbr title="obligatorio">*</abbr></label>
    <input id="f-nombre" name="nombre" type="text" required autocomplete="name"
           aria-describedby="f-nombre-err" />
    <p class="campo__error" id="f-nombre-err" hidden></p>
  </div>

  <div class="campo">
    <label for="f-correo">Correo <abbr title="obligatorio">*</abbr></label>
    <input id="f-correo" name="correo" type="email" required autocomplete="email"
           inputmode="email" aria-describedby="f-correo-err" />
    <p class="campo__error" id="f-correo-err" hidden></p>
  </div>

  <div class="campo">
    <label for="f-mensaje">¿Cómo les gustaría colaborar?</label>
    <textarea id="f-mensaje" name="mensaje" rows="4" maxlength="4000"></textarea>
  </div>

  <!-- honeypot: oculto para la vista y para lectores de pantalla -->
  <div class="honeypot" aria-hidden="true">
    <label for="f-sitioweb">No rellenar</label>
    <input id="f-sitioweb" name="sitioweb" type="text" tabindex="-1" autocomplete="off" />
  </div>

  <div class="cf-turnstile" data-sitekey="<clave-publica>"></div>

  <button type="submit">Enviar</button>

  <p class="form__estado" data-estado role="status" aria-live="polite"></p>

  <p class="form__alt">
    También pueden escribirnos por <a href="<whatsapp>">WhatsApp</a>
    o a <a href="mailto:<correo>"><correo></a>.
  </p>
  <p class="form__legal">
    Al enviar aceptan nuestro <a href="/privacidad/">aviso de privacidad</a>.
  </p>
</form>
```

```css
/* El honeypot no se oculta con display:none: algunos bots lo detectan.
   Se saca del flujo visual sin quitarlo del DOM. */
.honeypot {
  position: absolute;
  width: 1px; height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
```

## JS del cliente (~800 bytes)

```js
// src/scripts/form.js
document.querySelectorAll('[data-form]').forEach((form) => {
  const estado = form.querySelector('[data-estado]');
  const boton = form.querySelector('button[type=submit]');

  const marcarError = (campo, texto) => {
    const err = form.querySelector(`#${campo.id}-err`);
    campo.setAttribute('aria-invalid', 'true');
    if (err) { err.textContent = texto; err.hidden = false; }
  };
  const limpiar = (campo) => {
    const err = form.querySelector(`#${campo.id}-err`);
    campo.removeAttribute('aria-invalid');
    if (err) err.hidden = true;
  };

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();

    let primerFallo = null;
    for (const campo of form.querySelectorAll('input, textarea, select')) {
      if (campo.closest('.honeypot')) continue;
      limpiar(campo);
      if (!campo.checkValidity()) {
        marcarError(campo, campo.validationMessage);
        primerFallo ??= campo;
      }
    }
    if (primerFallo) { primerFallo.focus(); return; }

    boton.disabled = true;
    estado.textContent = 'Enviando…';

    const datos = Object.fromEntries(new FormData(form));
    datos.origen = location.pathname;
    datos.token = form.querySelector('[name="cf-turnstile-response"]')?.value;

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(datos),
      });
      const r = await res.json();
      if (r.ok) {
        form.reset();
        estado.textContent = '¡Gracias! Les responderemos pronto.';
      } else {
        estado.textContent = 'No pudimos enviarlo. Escríbannos por WhatsApp o correo.';
      }
    } catch {
      estado.textContent = 'No pudimos enviarlo. Escríbannos por WhatsApp o correo.';
    } finally {
      boton.disabled = false;
    }
  });
});
```

## Sin JS

Si el JS no carga, el `<form>` con `action` y `method="post"` envía igual: el
navegador hace la petición y muestra la respuesta JSON del endpoint. Es fea pero
funciona. Para que sea decente, el `doPost` puede detectar un envío de formulario
(`e.parameter` relleno en vez de `postData` JSON) y responder con un HTML mínimo de
agradecimiento. Decidir si se implementa y registrarlo: en muchos proyectos la
alternativa de WhatsApp visible es suficiente.

## Pruebas antes de cerrar la Fase 10

- [ ] Envío válido llega a la hoja y genera el correo de aviso
- [ ] Envío con honeypot relleno **no** llega a la hoja
- [ ] Envío sin token de Turnstile se rechaza
- [ ] Correo inválido se rechaza en el servidor, no solo en el navegador
- [ ] Mensaje de error visible y anunciado con lector de pantalla
- [ ] Probado con el JS deshabilitado
- [ ] El dueño de los envíos (de `formularios.destino`) confirma que los recibe
