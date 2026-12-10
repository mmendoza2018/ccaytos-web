# Despliegue: GitHub Pages + dominio propio

## Antes de nada: ¿de quién es la cuenta?

El repo debe vivir en una **organización de GitHub del cliente**, no en una cuenta
personal. Lo mismo para el dominio y para la cuenta de Google del Apps Script. Un
sitio alojado en la cuenta personal de quien lo construyó es un sitio que el cliente
pierde cuando esa persona se va.

Si no hay organización todavía, crearla es parte de la Fase 7 y se registra como
bloqueo si el cliente no puede.

## Workflow

`.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run contraste          # falla si un par de color no cumple AA
      - run: npm run pendientes         # falla si hay un PENDIENTE sin dueño
      - run: npm run lint:css
      - uses: withastro/action@v3

  deploy:
    needs: build
    environment:
      name: github-pages
      url: ${{ steps.deploy.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - id: deploy
        uses: actions/deploy-pages@v4
```

En **Settings → Pages → Source** elegir **GitHub Actions** (no "Deploy from a
branch"). Si está en modo rama, el workflow corre pero no publica nada y no da error
evidente: es el fallo más desconcertante de GitHub Pages.

## Verificación en PR

```yaml
name: Verificar
on: pull_request
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run build
      - run: npm run lint:html
```

`main` es producción. Nada se mergea a `main` sin este workflow en verde.

## Dominio propio

1. `public/CNAME` con el dominio **sin** protocolo ni barra:
   ```
   ejemplo.org
   ```
   Tiene que estar en `public/`, no en la raíz: `public/` se copia a `dist/` en cada
   build. Si se pone en la raíz del repo, el deploy lo borra y el dominio se
   desconfigura sola cada vez.
2. Settings → Pages → Custom domain: escribir el dominio y guardar.
3. DNS en el proveedor del dominio:

   | Tipo | Nombre | Valor |
   |---|---|---|
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | CNAME | `www` | `<usuario-u-org>.github.io` |

   AAAA opcionales para IPv6: `2606:50c0:8000::153`, `...8001::153`,
   `...8002::153`, `...8003::153`.

4. **Verificar el dominio** en GitHub (Settings → Pages → Verified domains): evita
   que otra cuenta reclame el mismo dominio.
5. Esperar la propagación y activar **Enforce HTTPS**. Si la casilla aparece
   deshabilitada, el certificado aún no se emitió: esperar, no tocar el DNS.
6. `astro.config.mjs`: `site: 'https://ejemplo.org'` y **sin `base`**. `base` solo se
   usa cuando el sitio vive en `usuario.github.io/repo/`.

## Errores clásicos

| Síntoma | Causa |
|---|---|
| CSS y JS 404 tras el deploy | `base` mal puesto, o `site` sin el dominio real |
| El dominio se desconfigura en cada deploy | `CNAME` fuera de `public/` |
| Enlaces que funcionan en local y fallan en producción | Falta de consistencia en la barra final; fijar `trailingSlash: 'always'` |
| El workflow pasa pero el sitio no cambia | Source en modo "rama" en vez de GitHub Actions |
| HTTPS no se puede forzar | DNS incompleto o propagación pendiente |
| 404 en rutas internas al recargar | Alguien introdujo un router de cliente. No debe haberlo |

## Correo institucional

GitHub Pages no da correo. Opciones a decidir en la Fase 0 y ejecutar en la 10:
reenvío de correo del registrador del dominio (lo más simple), Zoho Mail (plan
gratuito con dominio propio) o Google Workspace, que tiene programa para ONG.

Registrar en `cliente.yml` → `hosting.correo_institucional` qué se eligió y quién
administra la cuenta.

## Tras el lanzamiento

- [ ] `robots.txt` apuntando al sitemap
- [ ] Sitemap enviado a Google Search Console y Bing Webmaster Tools
- [ ] Propiedad verificada por DNS (no por archivo: sobrevive a los redeploys)
- [ ] Analítica recibiendo datos (comprobar con una visita real)
- [ ] Un redeploy de prueba para confirmar que CNAME y HTTPS sobreviven
