/**
 * Instituciones y organizaciones con las que Ccaytos trabaja.
 *
 * Una sola lista, no dos. Los logos llegaron en dos carpetas —«aliados» y
 * «instituciones que nos acreditan»— pero esa distinción es interna: a quien
 * visita la web le dice lo mismo ver un escudo en una fila o en otra, y dos
 * franjas de logos seguidas se leen como relleno. Si algún día hace falta
 * separarlas, el campo `tipo` ya está aquí.
 *
 * Los archivos salen de `npm run logos`, que los deja todos a 480×300 con el
 * mismo margen. No se sustituye un logo a mano: se añade al mapa del script.
 */
import coreju from '../assets/logos/coreju-arequipa.png';
import cpj from '../assets/logos/cpj-arequipa.png';
import educa from '../assets/logos/educa-impacta-crece.png';
import gore from '../assets/logos/gobierno-regional-arequipa.png';
import muni from '../assets/logos/muni-arequipa-juventud.png';
import senaju from '../assets/logos/senaju.png';
import sinavol from '../assets/logos/sinavol.png';

export const aliados = [
  {
    nombre: 'Municipalidad Provincial de Arequipa · Subgerencia de Juventud, Recreación y Deporte',
    corto: 'Municipalidad Provincial de Arequipa',
    logo: muni,
    tipo: 'aliado',
  },
  {
    nombre: 'Gobierno Regional de Arequipa',
    corto: 'Gobierno Regional de Arequipa',
    logo: gore,
    tipo: 'aliado',
  },
  {
    nombre: 'Educa · Impacta · Crece',
    corto: 'Educa Impacta Crece',
    logo: educa,
    tipo: 'aliado',
  },
  {
    nombre: 'SENAJU · Secretaría Nacional de la Juventud',
    corto: 'SENAJU',
    logo: senaju,
    tipo: 'acredita',
  },
  {
    nombre: 'SINAVOL · Sistema Nacional de Voluntariado',
    corto: 'Sistema Nacional de Voluntariado',
    logo: sinavol,
    tipo: 'acredita',
  },
  {
    nombre: 'CPJ · Consejo Provincial de la Juventud de Arequipa',
    corto: 'Consejo Provincial de la Juventud',
    logo: cpj,
    tipo: 'acredita',
  },
  {
    nombre: 'COREJU Arequipa · Consejo Regional de la Juventud',
    corto: 'COREJU Arequipa',
    logo: coreju,
    tipo: 'acredita',
  },
];
