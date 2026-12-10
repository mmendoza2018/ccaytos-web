---
description: Fase 7 — crear la base técnica: proyecto, tokens.css, layout SEO, rutas vacías, CI y deploy
---

Fase 7 del pipeline. Carga el skill `web-build`.

Comprueba antes de empezar, y detente si algo falta:

- [ ] Fases 2 y 4 aprobadas en `docs/ESTADO.md` (hacen falta las rutas y los tokens)
- [ ] `cliente.yml` sin `TODO` en `stack`, `hosting.plataforma` y `hosting.repo`
- [ ] `tokens/tokens.json` existe y pasa la verificación de contraste

Si falta algo, dilo y propón el comando de la fase que corresponde. No improvises
valores que deberían venir de una fase anterior.

Procedimiento:

1. **Scaffold** del proyecto según `stack.generador` de `cliente.yml`, con la
   configuración de `.claude/skills/web-build/references/astro.md` (`site`,
   `trailingSlash`, sitemap, imágenes).
2. **Scripts**: `tokens.mjs` (genera `tokens.css`, falla si un alias no existe),
   `contraste.mjs`, `pendientes.mjs`. Engancha `tokens` en `dev` y `build`.
3. **CSS por capas**: `@layer reset, base, layout, componentes, utilidades, motion;`
   con `tokens.css` generado e importado primero.
4. **BaseLayout** con `<head>` completo, enlace "Saltar al contenido", landmarks, y el
   componente `<Seo>` que **falla el build** si falta `title` o `description`.
5. **JSON-LD** de la organización leyendo de `src/data/site.json`, que a su vez
   refleja `cliente.yml`. Nada hardcodeado.
6. **Rutas vacías** de todas las que estén en `docs/02-ia-sitemap.md`, cada una con su
   `<Seo>` ya relleno según esa tabla. Vacías de contenido, no de SEO.
7. **Colecciones** de contenido con esquema validado, según la Fase 3.
8. **`public/`**: `CNAME` (dentro de `public/`, nunca en la raíz), `robots.txt`,
   favicon, carpeta `og/`.
9. **CI**: workflow de deploy y workflow de verificación en PR, con `contraste`,
   `pendientes` y los linters, según `.claude/skills/web-build/references/deploy.md`.
10. **Deploy**: dejarlo funcionando y accesible por HTTPS.

Al terminar:

- Registra en `docs/adr/` el ADR del stack si no existe.
- Verifica el DoD de la Fase 7 y reporta la URL pública.
- Si el dominio aún no está disponible, deja el sitio en la URL por defecto del
  hosting y anota el dominio como bloqueo con dueño y fecha.
