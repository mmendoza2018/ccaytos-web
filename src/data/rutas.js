/**
 * SEO por ruta — espejo de la tabla de docs/02-ia-sitemap.md.
 *
 * Fuente única: ninguna página escribe su propio title o description. Si hay que
 * cambiar uno, se cambia aquí y en el artefacto de la Fase 2, nunca solo en el código.
 *
 * `tipo` indica qué JSON-LD emite la página (ver src/data/jsonld.js).
 */

export const rutas = {
  '/': {
    plantilla: 'home',
    h1: 'Un hilo es frágil. Muchos hilos son fuerza.',
    title: 'Ccaytos AQP · Voluntariado juvenil en Arequipa',
    description:
      'Somos un voluntariado juvenil de Arequipa. Tejemos proyectos sociales, educativos y ambientales. Súmate como voluntario o aliémonos.',
    tipo: 'organizacion',
  },
  '/nosotros/': {
    plantilla: 'pagina-contenido',
    h1: 'Quiénes somos',
    title: 'Quiénes somos · Ccaytos AQP',
    description:
      'Desde 2021 tejemos oportunidades en Arequipa. Conoce nuestra historia, el significado de nuestro nombre, nuestra misión y nuestros 7 valores.',
    tipo: 'pagina',
  },
  '/ejes/': {
    plantilla: 'indice-seccion',
    h1: 'Nuestros tres ejes',
    title: 'Nuestros tres ejes de acción · Ccaytos AQP',
    description:
      'Trabajamos en tres frentes: social, educativo y ambiental. Conoce los proyectos de cada eje y cómo puedes sumarte a ellos.',
    tipo: 'coleccion',
  },
  '/ejes/social/': {
    plantilla: 'indice-seccion',
    h1: 'Eje social',
    title: 'Eje social: campañas solidarias · Ccaytos AQP',
    description:
      'Tejiendo Sonrisas, Mochilas Solidarias y campañas navideñas: así acompañamos a las comunidades de Arequipa.',
    tipo: 'coleccion',
    eje: 'social',
  },
  '/ejes/educativo/': {
    plantilla: 'indice-seccion',
    h1: 'Eje educativo',
    title: 'Eje educativo: Ccaytos Yachay y Joven · Ccaytos',
    description:
      'Talleres y acompañamiento educativo para niños y jóvenes de Arequipa a través de Ccaytos Yachay y Ccaytos Joven.',
    tipo: 'coleccion',
    eje: 'educativo',
  },
  '/ejes/ambiental/': {
    plantilla: 'indice-seccion',
    h1: 'Eje ambiental',
    title: 'Eje ambiental: limpieza del río Chilina · Ccaytos',
    description:
      'Jornadas de limpieza en el río Chilina y Salinas, y educación ambiental en colegios con ECORETO.',
    tipo: 'coleccion',
    eje: 'ambiental',
  },
  '/impacto/': {
    plantilla: 'pagina-contenido',
    h1: 'Nuestro impacto',
    title: 'Nuestro impacto en cifras · Ccaytos AQP',
    description:
      'Voluntarios, beneficiarios, campañas y comunidades alcanzadas desde 2021, con testimonios de quienes lo hicieron posible.',
    tipo: 'pagina',
  },
  '/aliados/': {
    plantilla: 'formulario',
    h1: 'Aliémonos',
    title: 'Aliémonos: alianzas con empresas · Ccaytos AQP',
    description:
      'Alianza institucional, patrocinio, donación en especie, voluntariado corporativo o apoyo profesional. Escríbenos y armamos la propuesta.',
    tipo: 'pagina',
  },
  '/dona/': {
    plantilla: 'pagina-contenido',
    h1: 'Dona',
    title: 'Dona y apoya nuestros proyectos · Ccaytos AQP',
    description:
      'Transferencia, Yape, Plin o donación en especie: cada aporte sostiene las campañas que hacemos en Arequipa.',
    tipo: 'pagina',
  },
  '/voluntariado/': {
    plantilla: 'formulario',
    h1: 'Únete como voluntario',
    title: 'Únete como voluntario en Arequipa · Ccaytos AQP',
    description:
      'Súmate a un voluntariado juvenil con tres ejes de acción. Te contamos qué hacemos, cuánto tiempo toma y cómo postular.',
    tipo: 'pagina',
  },
  '/transparencia/': {
    plantilla: 'pagina-contenido',
    h1: 'Transparencia',
    title: 'Transparencia e informes · Ccaytos AQP',
    description:
      'Memorias anuales, informes de proyectos y rendición de cuentas de Ccaytos AQP, disponibles para descarga.',
    tipo: 'pagina',
  },
  '/noticias/': {
    plantilla: 'listado',
    h1: 'Noticias y convocatorias',
    title: 'Noticias y convocatorias · Ccaytos AQP',
    description:
      'Lo último de nuestras campañas, convocatorias de voluntariado y logros del equipo.',
    tipo: 'coleccion',
  },
  '/galeria/': {
    plantilla: 'listado',
    h1: 'Galería',
    title: 'Galería de actividades · Ccaytos AQP',
    description:
      'Fotos de nuestras campañas, jornadas y talleres, organizadas por eje de acción.',
    tipo: 'coleccion',
  },
  '/contacto/': {
    plantilla: 'formulario',
    h1: 'Contacto',
    title: 'Contacto · Ccaytos AQP',
    description:
      'Escríbenos por WhatsApp, correo o este formulario. Respondemos en días hábiles.',
    tipo: 'pagina',
  },
  '/privacidad/': {
    plantilla: 'legal',
    h1: 'Aviso de privacidad',
    title: 'Aviso de privacidad · Ccaytos AQP',
    description:
      'Qué datos recogemos en nuestros formularios, para qué los usamos y cómo pedir su eliminación.',
    tipo: 'pagina',
  },
  '/404': {
    plantilla: '404',
    h1: 'Se soltó el hilo',
    title: 'Página no encontrada · Ccaytos AQP',
    description: 'La página que buscas no existe o cambió de dirección.',
    tipo: 'pagina',
    noindex: true,
  },
};

/** Migas de pan derivadas de la propia ruta. */
export const migasDe = (ruta) => {
  if (ruta === '/') return [];
  const partes = ruta.split('/').filter(Boolean);
  const items = [{ nombre: 'Inicio', ruta: '/' }];
  let acumulada = '';
  for (const parte of partes) {
    acumulada += `/${parte}`;
    const r = `${acumulada}/`;
    items.push({ nombre: rutas[r]?.h1 ?? parte, ruta: r });
  }
  return items;
};
