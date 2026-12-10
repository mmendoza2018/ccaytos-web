---
description: Fase 10 — checklist de puesta en producción y traspaso al cliente
---

Fase 10 del pipeline, tras `/wf:qa`. Carga el skill `web-qa`.

## 1. Verificación previa

Recorre el checklist de lanzamiento del skill `web-qa` ítem por ítem, abriendo los
archivos y comprobando de verdad. Lo que no puedas verificar tú (que el destinatario
recibe los formularios, que la junta aprobó las cifras), márcalo como pendiente de
confirmación humana y pídelo. No lo marques como hecho.

Ejecuta lo automatizable:

```
npm run pendientes
npm run contraste
npm run build
```

Busca en todo el repo texto provisional: `PENDIENTE(`, `lorem`, `TODO`, `xxx`,
`ejemplo.com`, teléfonos y correos de prueba.

## 2. Infraestructura

- Dominio apuntando correctamente (A/AAAA + CNAME de `www`)
- Dominio verificado en el hosting
- HTTPS forzado y certificado válido
- Un redeploy de prueba para confirmar que el `CNAME` y el HTTPS sobreviven
- `robots.txt` y `sitemap.xml` correctos
- Sitemap enviado a Search Console y Bing Webmaster Tools, propiedad verificada por
  **DNS** (sobrevive a los redeploys; el archivo no siempre)
- Analítica recibiendo datos, comprobado con una visita real
- Correo institucional funcionando, si estaba en el alcance

## 3. Traspaso — el documento que mantiene vivo el sitio

Escribe `docs/traspaso.md` con:

1. **Quién tiene acceso a qué**: repo, dominio, DNS, analítica, hoja de formularios,
   Figma, Search Console. Nombres y correos de personas.
2. **Cómo publicar contenido**: pasos concretos para la tarea más frecuente, escritos
   para el nivel técnico que se declaró en la Fase 0. Si el mantenedor no sabe editar
   texto plano, no le expliques Markdown: explica a quién pedirlo.
3. **Qué no tocar** y a quién llamar si algo se rompe.
4. **Qué caduca y cuándo**: renovación del dominio con fecha, cuotas de servicios
   gratuitos, certificados.
5. **Las cifras del sitio** con su período, para que sepan cuándo actualizarlas.

## 4. Cierre

- Actualiza `docs/ESTADO.md`: puerta 10, fecha, aprobador.
- Agenda la revisión a 30 días: Search Console, analítica y envíos de formulario.
  Es lo que convierte el objetivo medible de la Fase 0 en un dato y lo que revela si
  el sitio funciona o solo se ve bien.
- Reporta el estado final y lo que quede pendiente de confirmación humana.
