// Banco de pruebas del Apps Script.
//
// `Codigo.gs` solo se puede ejecutar de verdad dentro de Google, y allí cada
// prueba cuesta un despliegue. Esto lo corre en Node con los globales de
// Google simulados —hoja, propiedades, correo, caché— y comprueba de una vez
// que los dos formularios entran, que el bot se descarta en silencio, que un
// tipo inventado se rechaza y que el freno de repetición funciona.
//
// No sustituye a un envío real desde el sitio, pero evita descubrir un fallo
// de lógica después de haber pegado el script y publicado la aplicación web.
//
//   npm run probar-formulario
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const filas = {}, correos = [];
const hojaFalsa = (n) => ({
  _f: (filas[n] = filas[n] || []),
  getLastRow() { return this._f.length; },
  appendRow(r) { this._f.push(r); },
  getRange() { return { setFontWeight() {} }; },
  setFrozenRows() {},
});
const hojas = {};
const cache = {};

const ctx = {
  console,
  SpreadsheetApp: { getActiveSpreadsheet: () => ({
    getSheetByName: (n) => hojas[n] || null,
    insertSheet: (n) => (hojas[n] = hojaFalsa(n)),
  })},
  PropertiesService: { getScriptProperties: () => ({ getProperty: () => 'ccaytosaqp2022@gmail.com' }) },
  MailApp: { sendEmail: (o) => correos.push(o) },
  CacheService: { getScriptCache: () => ({ get: (k) => cache[k], put: (k, v) => (cache[k] = v) }) },
  ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (t) => ({ _t: t, setMimeType() { return this; } }) },
};
vm.createContext(ctx);
vm.runInContext(readFileSync('scripts/apps-script/Codigo.gs', 'utf8'), ctx);

const post = (d) => JSON.parse(vm.runInContext('doPost', ctx)({ postData: { contents: JSON.stringify(d) } })._t);

const casos = [
  ['alianza desde /aliados/', { tipo: 'contacto', nombre: 'Ana Quispe', organizacion: 'Muni de Yanahuara', correo: 'ana@muni.gob.pe', telefono: '959000111', motivo: 'Propuesta de alianza', mensaje: 'Queremos una jornada.', origen: '/aliados/' }, true],
  ['alianza corta desde la home', { tipo: 'contacto', nombre: 'Luis Paz', correo: 'luis@empresa.pe', motivo: 'Propuesta de alianza', mensaje: 'Patrocinio', origen: '/' }, true],
  ['contacto normal',          { tipo: 'contacto', nombre: 'Rosa', correo: 'rosa@mail.com', motivo: 'Prensa', mensaje: 'Nota', origen: '/contacto/' }, true],
  ['voluntariado',             { tipo: 'voluntariado', nombre: 'Jose', correo: 'jose@mail.com', telefono: '9', ocupacion: 'Estudia', eje: 'Social', disponibilidad: 'Fines de semana', motivacion: 'Ayudar', origen: '/voluntariado/' }, true],
  ['BOT (honeypot)',           { tipo: 'contacto', sitioweb: 'http://spam', correo: 'bot@spam.io' }, true],
  ['tipo inventado',           { tipo: 'donacion', correo: 'x@y.com' }, false],
  ['correo malo',              { tipo: 'contacto', nombre: 'X', correo: 'no-es-correo', mensaje: 'a' }, false],
  ['repetido en 60 s',         { tipo: 'contacto', nombre: 'Rosa', correo: 'rosa@mail.com', motivo: 'Prensa', mensaje: 'otra vez' }, true],
];

for (const [nombre, datos, esperado] of casos) {
  const r = post(datos);
  const ok = r.ok === esperado;
  console.log(`${ok ? 'OK ' : 'MAL'}  ${nombre.padEnd(28)} -> ${JSON.stringify(r)}`);
}

console.log('\nPESTAÑAS CREADAS:');
for (const [n, f] of Object.entries(filas)) {
  console.log(`\n  [${n}]  ${f.length} fila(s)`);
  f.forEach((r, i) => console.log(`    ${i === 0 ? 'cabecera' : 'fila ' + i}: ${JSON.stringify(r.map(String))}`));
}
console.log(`\nCORREOS ENVIADOS: ${correos.length}`);
correos.forEach((c) => console.log(`  "${c.subject}"  responder-a: ${c.replyTo}`));
