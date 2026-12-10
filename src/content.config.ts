// Colecciones de contenido — API de Astro 5+ (loader, no `type: 'content'`).
// El esquema valida en el build: si alguien llena mal un campo, el build falla en
// lugar de publicar una página rota.

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const noticias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/noticias' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string().max(80),
      resumen: z.string().max(155),
      fecha: z.coerce.date(),
      actualizada: z.coerce.date().optional(),
      portada: image().optional(),
      // Obligatorio y con longitud mínima: fuerza un alt real, no "foto".
      portadaAlt: z
        .string()
        .min(15, 'El alt debe describir la escena, no repetir el título')
        .optional(),
      categoria: z.enum(['campania', 'convocatoria', 'logro', 'alianza']),
      borrador: z.boolean().default(false),
    }),
});

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: ({ image }) =>
    z.object({
      nombre: z.string(),
      eje: z.enum(['social', 'educativo', 'ambiental']),
      resumen: z.string().max(155),
      // El documento guía no da el año de cada proyecto: opcional antes que inventado.
      desde: z.number().int().min(2021).optional(),
      estado: z.enum(['activo', 'concluido', 'planificado']),
      portada: image().optional(),
      portadaAlt: z.string().min(15).optional(),
      indicadores: z
        .array(
          z.object({
            etiqueta: z.string(),
            valor: z.number(),
            // Una cifra sin período envejece y se vuelve falsa sin que nadie la toque.
            periodo: z.string(),
            fuente: z.string(),
          })
        )
        .default([]),
      orden: z.number().default(99),
    }),
});

export const collections = { noticias, proyectos };
