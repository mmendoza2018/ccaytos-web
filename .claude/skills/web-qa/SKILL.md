---
name: web-qa
description: QA y lanzamiento de un sitio web — auditoría de rendimiento y Core Web Vitals, accesibilidad WCAG AA, SEO técnico, pruebas en dispositivos reales, verificación de formularios, y el checklist de puesta en producción (dominio, HTTPS, Search Console, analítica, traspaso al cliente). Úsalo en la Fase 10, antes de lanzar, o cuando haya que auditar una ruta ya construida.
---

# QA y lanzamiento

Cubre la Fase 10. La Fase 8 ya exige Lighthouse ≥ 95 por ruta; esta fase audita el
**sitio entero**, en condiciones reales, y prepara el traspaso.

## Principio

QA no es "mirar si se ve bien". Es ejecutar una lista cerrada en condiciones
desfavorables: móvil de gama media, red lenta, sin JS, con teclado, con lector de
pantalla, con reduced-motion. Si solo se prueba en el equipo de quien lo construyó,
no se ha probado.

## Las cuatro auditorías

| Auditoría | Alcance | Referencia |
|---|---|---|
| Rendimiento | Las 4 rutas más importantes, móvil y escritorio | `references/rendimiento.md` |
| Accesibilidad | Todas las plantillas, con teclado y lector | `references/accesibilidad.md` |
| SEO técnico | Todas las rutas | `references/seo-tecnico.md` |
| Funcional | Formularios, enlaces, descargas, 404 | este archivo, abajo |

Correrlas sobre el **sitio desplegado**, no en local. El local no tiene la latencia
real, ni el CDN, ni las cabeceras del hosting.

## Auditoría funcional

- [ ] Todo formulario de `formularios.requeridos` probado end-to-end; el destinatario
      confirma que recibe
- [ ] Honeypot y captcha verificados (envío de bot rechazado)
- [ ] Todos los enlaces internos resuelven (ningún 404)
- [ ] Todos los enlaces externos abren y siguen vivos
- [ ] Descargas (PDFs) abren y pesan lo razonable
- [ ] Enlaces de WhatsApp abren con el mensaje prellenado correcto
- [ ] `mailto:` con la dirección correcta
- [ ] La página 404 es útil y enlaza a las rutas principales
- [ ] Compartir una URL en WhatsApp y Facebook muestra la tarjeta OG correcta
- [ ] Buscar el sitio en el navegador en modo incógnito: el `title` es el esperado

La prueba de compartir en WhatsApp se olvida siempre y es, en muchos países, el
primer contacto real con el sitio.

## Condiciones de prueba obligatorias

| Condición | Cómo | Qué se verifica |
|---|---|---|
| Móvil real de gama media | Dispositivo físico, no emulador | Fluidez real, calor, consumo |
| Red 4G lenta | DevTools throttling | LCP, preloader que sale por tiempo |
| Sin JavaScript | DevTools → deshabilitar JS | Contenido legible, formularios con alternativa |
| Solo teclado | Tab desde el inicio | Foco visible siempre, nada inalcanzable, sin trampas |
| reduced-motion | Activarlo en el sistema operativo | Nada se mueve de forma significativa |
| Zoom 200% | Navegador | Sin scroll horizontal, sin texto cortado |
| Modo oscuro del sistema | Si el sitio lo soporta | Contraste y legibilidad |

## Traspaso al cliente (lo que hace que el sitio siga vivo)

Entregar, por escrito:

1. **Quién tiene acceso a qué**: repo, dominio, DNS, analítica, hoja de formularios,
   Figma, Search Console. Con nombres de personas y correos.
2. **Cómo publicar contenido**: pasos concretos para la tarea más frecuente (publicar
   una noticia), con capturas. Escrito para el nivel técnico declarado en la Fase 0.
3. **Qué no tocar** y a quién llamar si algo se rompe.
4. **Cuándo caducan las cosas**: renovación del dominio (fecha), certificados, cuotas
   de servicios gratuitos.
5. **Las cifras del sitio** con su período, para que sepan cuándo actualizarlas.

Un sitio sin este documento se congela: nadie se atreve a tocarlo.

## Checklist de lanzamiento

- [ ] Las cuatro auditorías pasadas y registradas en `docs/07-qa.md`
- [ ] `npm run pendientes` sin pendientes sin dueño
- [ ] Ningún texto provisional ni *lorem* en producción
- [ ] Datos de contacto, cuentas bancarias y cifras verificados por el cliente
- [ ] Dominio con HTTPS forzado y certificado válido
- [ ] Dominio verificado en el hosting
- [ ] `robots.txt` y sitemap correctos; sitemap enviado a Search Console
- [ ] Analítica recibiendo datos (comprobado con una visita real)
- [ ] Aviso de privacidad publicado y enlazado desde los formularios
- [ ] Redes del cliente actualizadas con el enlace
- [ ] Documento de traspaso entregado y leído
- [ ] Fecha de la primera revisión posterior acordada (30 días)

## Después del lanzamiento

Agendar a los 30 días: revisar Search Console (errores de indexación, consultas
reales), analítica (¿llega el público esperado?, ¿se usa el CTA?) y los envíos de
formulario (¿se están respondiendo?). Es lo que convierte el objetivo medible de la
Fase 0 en un dato, y lo que descubre si el sitio funciona o solo se ve bien.
