// Un hilo suelto que sigue al cursor en el hero. ~0,4 KB.
//
// Reglas que cumple:
//   · Solo con ratón fino y pantalla grande: en táctil no existe el cursor.
//   · No se activa con `prefers-reduced-motion`.
//   · Solo anima `translate`, nunca propiedades que provoquen reflujo.
//   · Si no se ejecuta, no falta nada: es puro adorno.
(() => {
  const zona = document.querySelector('[data-hilo-cursor]');
  if (!zona) return;
  if (!matchMedia('(pointer: fine) and (min-width: 64rem)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const punta = document.createElement('span');
  punta.className = 'hilo-cursor';
  punta.setAttribute('aria-hidden', 'true');
  zona.appendChild(punta);

  let objX = 0, objY = 0, x = 0, y = 0, activo = false, raf = 0;

  const bucle = () => {
    // seguimiento con retardo: el hilo va detrás, no pegado
    x += (objX - x) * 0.12;
    y += (objY - y) * 0.12;
    punta.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    raf = Math.abs(objX - x) + Math.abs(objY - y) > 0.4 ? requestAnimationFrame(bucle) : 0;
  };

  zona.addEventListener('pointermove', (e) => {
    const r = zona.getBoundingClientRect();
    objX = e.clientX - r.left;
    objY = e.clientY - r.top;
    if (!activo) { activo = true; x = objX; y = objY; zona.dataset.hiloActivo = ''; }
    if (!raf) raf = requestAnimationFrame(bucle);
  });

  zona.addEventListener('pointerleave', () => {
    activo = false;
    delete zona.dataset.hiloActivo;
  });
})();
