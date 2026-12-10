// Envío de formularios — docs/06-motion.md, efecto 12. ~0,9 KB.
//
// Sin este script el <form> nativo sigue enviando por POST. Lo que aporta:
// validación con mensajes junto al campo, foco en el primer error, y estados
// anunciados por aria-live sin recargar.
document.querySelectorAll('[data-form]').forEach((form) => {
  // Sin endpoint no se envía: el botón ya está deshabilitado en el marcado.
  if (!form.hasAttribute('data-listo')) return;

  const estado = form.querySelector('[data-estado]');
  const boton = form.querySelector('button[type=submit]');

  const limpiar = (campo) => {
    campo.removeAttribute('aria-invalid');
    const err = form.querySelector(`#${campo.id}-error`);
    if (err) err.hidden = true;
  };

  const marcar = (campo, texto) => {
    campo.setAttribute('aria-invalid', 'true');
    const err = form.querySelector(`#${campo.id}-error`);
    if (err) {
      err.textContent = texto;
      err.hidden = false;
    }
  };

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();

    let primerFallo = null;
    for (const campo of form.querySelectorAll('input, textarea, select')) {
      if (campo.closest('.honeypot')) continue;
      limpiar(campo);
      if (!campo.checkValidity()) {
        marcar(campo, campo.validationMessage);
        primerFallo ??= campo;
      }
    }
    if (primerFallo) {
      primerFallo.focus();
      estado.textContent = 'Revisa los campos marcados.';
      return;
    }

    boton.disabled = true;
    boton.dataset.cargando = '';
    estado.textContent = 'Enviando…';

    const datos = Object.fromEntries(new FormData(form));
    datos.origen = location.pathname;

    try {
      // text/plain evita la petición de verificación previa: Apps Script no
      // devuelve cabeceras CORS configurables.
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(datos),
      });
      const r = await res.json();
      if (r.ok) {
        form.reset();
        estado.textContent = '¡Gracias! Te responderemos pronto.';
      } else {
        estado.textContent = 'No pudimos enviarlo. Vuelve a intentarlo o escríbenos.';
      }
    } catch {
      estado.textContent = 'No pudimos enviarlo. Vuelve a intentarlo o escríbenos.';
    } finally {
      boton.disabled = false;
      delete boton.dataset.cargando;
    }
  });
});
