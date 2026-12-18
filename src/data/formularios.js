/**
 * ¿Se pueden enviar los formularios?
 *
 * Un solo interruptor, derivado de `site.json`. Lo consultan el componente
 * `Formulario` y las páginas que anuncian el formulario antes de enseñarlo
 * («cuatro campos», «déjanos tus datos»): sin endpoint esos campos no se
 * dibujan, y un título que promete algo que no está es tan malo como el
 * botón muerto que había antes.
 *
 * Al pegar la URL en `site.json` se encienden los cinco formularios y los
 * textos vuelven solos a su versión larga. No hay nada más que tocar.
 */
import site from './site.json';

const endpoint = site.formularios?.endpoint ?? '';

export const hayEndpoint = Boolean(endpoint) && !String(endpoint).startsWith('PENDIENTE');
