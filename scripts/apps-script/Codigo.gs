/**
 * Ccaytos AQP — receptor de los formularios del sitio.
 *
 * Qué hace: recibe un envío, lo valida, lo escribe en una pestaña de esta hoja
 * de cálculo y avisa por correo.
 *
 * Cómo se instala: ver `docs/COMO-CONECTAR-EL-FORMULARIO.md`.
 *
 * ---------------------------------------------------------------------------
 * Tres cosas que NO hay que tocar sin entender por qué están:
 *
 * 1. El correo de aviso vive en una PROPIEDAD DEL SCRIPT, no aquí. Este archivo
 *    está en el repositorio y el repositorio puede acabar siendo público.
 *
 * 2. La validación se repite aquí aunque el navegador ya valide. La del
 *    navegador se salta con dos líneas en la consola; esta no.
 *
 * 3. Se responde 200 incluso a los bots y a los datos malos. Un 400 le dice al
 *    bot qué cambiar para colarse; un 200 no le dice nada.
 * ---------------------------------------------------------------------------
 */

// Un envío por tipo de formulario → una pestaña. Las cabeceras se escriben
// solas la primera vez, en este orden.
var FORMULARIOS = {
  'alianza': ['institucion', 'contacto', 'cargo', 'correo', 'telefono', 'modalidad', 'propuesta'],
  'alianza-corta': ['institucion', 'correo', 'mensaje'],
  'voluntariado': ['nombre', 'correo', 'telefono', 'ocupacion', 'eje', 'disponibilidad', 'motivacion'],
  'contacto': ['nombre', 'correo', 'motivo', 'mensaje'],
  'donacion': ['aporte', 'nombre', 'correo', 'cuando'],
};

// Cómo se llama la persona que envía, según el formulario. Se usa en el asunto
// del aviso: el formulario de alianzas NO tiene campo `nombre`.
var QUIEN = ['nombre', 'contacto', 'institucion'];

var LIMITE_TEXTO = 4000;

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) return responder({ ok: false, error: 'vacio' });

    var d = JSON.parse(e.postData.contents);
    var tipo = String(d.tipo || '').trim();

    // 1. Honeypot. Un humano nunca ve este campo, así que si viene relleno es
    //    un bot. Se responde ok para que no sepa que lo descartamos.
    if (d.sitioweb) return responder({ ok: true });

    // 2. ¿Conocemos este formulario? Si no, alguien está probando el endpoint.
    var campos = FORMULARIOS[tipo];
    if (!campos) return responder({ ok: false, error: 'tipo' });

    // 3. Validación de servidor.
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(d.correo || ''))) {
      return responder({ ok: false, error: 'correo' });
    }
    for (var i = 0; i < campos.length; i++) {
      if (String(d[campos[i]] || '').length > LIMITE_TEXTO) {
        return responder({ ok: false, error: 'largo' });
      }
    }

    // 4. Freno de repetición: mismo correo, mismo formulario, menos de un
    //    minuto. Evita el doble clic y el bot que insiste.
    var cache = CacheService.getScriptCache();
    var llave = 'e_' + tipo + '_' + String(d.correo).toLowerCase();
    if (cache.get(llave)) return responder({ ok: true, repetido: true });
    cache.put(llave, '1', 60);

    // 5. Guardar.
    var hoja = pestania(tipo, campos);
    var fila = [new Date()];
    for (var j = 0; j < campos.length; j++) fila.push(d[campos[j]] || '');
    fila.push(d.origen || '');
    hoja.appendRow(fila);

    // 6. Avisar.
    avisar(tipo, campos, d);

    return responder({ ok: true });
  } catch (err) {
    console.error(err);
    return responder({ ok: false, error: 'servidor' });
  }
}

/** Para comprobar desde el navegador que el despliegue está vivo. */
function doGet() {
  return responder({ ok: true, servicio: 'formularios Ccaytos AQP' });
}

function pestania(tipo, campos) {
  var libro = SpreadsheetApp.getActiveSpreadsheet();
  var hoja = libro.getSheetByName(tipo);
  if (!hoja) hoja = libro.insertSheet(tipo);
  if (hoja.getLastRow() === 0) {
    hoja.appendRow(['fecha'].concat(campos).concat(['origen']));
    hoja.getRange(1, 1, 1, campos.length + 2).setFontWeight('bold');
    hoja.setFrozenRows(1);
  }
  return hoja;
}

function avisar(tipo, campos, d) {
  var para = PropertiesService.getScriptProperties().getProperty('AVISAR_A');
  if (!para) return;

  var quien = '';
  for (var i = 0; i < QUIEN.length && !quien; i++) quien = d[QUIEN[i]] || '';

  var cuerpo = campos
    .map(function (c) { return c + ': ' + (d[c] || '—'); })
    .join('\n');

  MailApp.sendEmail({
    to: para,
    subject: 'Ccaytos · ' + tipo + ' — ' + (quien || 'sin nombre'),
    body: cuerpo + '\n\nPágina: ' + (d.origen || '—'),
    replyTo: d.correo,
  });
}

function responder(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
