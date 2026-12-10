# Checklist de teardown de un sitio de referencia

## 1. Sonda de detección

Ejecutar con `javascript_tool` y leer el resultado por consola. Devuelve casi todo lo
que hace falta en una sola pasada:

```js
(() => {
  const g = k => typeof window[k] !== 'undefined';
  const out = {
    url: location.href,
    titulo: document.title,
    lang: document.documentElement.lang,
    clasesHtml: document.documentElement.className,
    clasesBody: document.body.className,
    globales: {
      gsap: g('gsap'), ScrollTrigger: g('ScrollTrigger'), ScrollSmoother: g('ScrollSmoother'),
      Lenis: g('Lenis'), LocomotiveScroll: g('LocomotiveScroll'),
      THREE: g('THREE'), OGL: g('OGL'), PIXI: g('PIXI'), p5: g('p5'),
      lottie: g('lottie'), Webflow: g('Webflow'), barba: g('barba'), Swup: g('Swup'),
      Splide: g('Splide'), Swiper: g('Swiper'), matter: g('Matter'),
      motion: g('Motion') || g('framerMotion'),
    },
    scripts: [...document.scripts].map(s => s.src || '[inline ' + (s.textContent.length) + ' car.]'),
    hojas: [...document.styleSheets].map(s => s.href).filter(Boolean),
    canvas: [...document.querySelectorAll('canvas')].map(c => ({
      w: c.width, h: c.height, clase: c.className, padre: c.parentElement?.tagName,
    })),
    splineViewer: !!document.querySelector('spline-viewer'),
    video: [...document.querySelectorAll('video')].map(v => v.currentSrc || v.src),
    // ¿animación por CSS?
    // OJO: filtrar elementos no renderizados (source, track, meta, script…): devuelven
    // estilos computados VACÍOS, y '' !== 'auto' los cuela como falsos positivos.
    // Verificado el 2026-12-09: 12 <source> de vídeo aparecieron como scroll-driven.
    cssScrollDriven: [...document.querySelectorAll('*')].slice(0, 4000)
      .filter(el => el.checkVisibility?.({contentVisibilityAuto:true, visibilityProperty:false}) ?? el.isConnected)
      .map(el => [el, getComputedStyle(el).animationTimeline])
      .filter(([, t]) => t && t !== 'auto').length,
    viewTransitionNames: [...document.querySelectorAll('*')].slice(0, 4000)
      .map(el => getComputedStyle(el).viewTransitionName)
      .filter(v => v && v !== 'none').length,
    atViewTransition: [...document.styleSheets].some(ss => {
      try { return [...ss.cssRules].some(r => r.constructor.name.includes('ViewTransition')); }
      catch { return false; }
    }),
    // SEO
    h1: [...document.querySelectorAll('h1')].map(h => h.textContent.trim()),
    desc: document.querySelector('meta[name=description]')?.content,
    canonical: document.querySelector('link[rel=canonical]')?.href,
    og: [...document.querySelectorAll('meta[property^="og:"]')].map(m => m.getAttribute('property')),
    jsonLd: [...document.querySelectorAll('script[type="application/ld+json"]')]
      .map(s => { try { return JSON.parse(s.textContent)['@type']; } catch { return 'ilegible'; } }),
    // peso
    // OJO: transferSize es 0 en dos casos distintos, y hay que distinguirlos:
    //   a) recurso servido desde caché  → recargar con la pestaña visible
    //   b) recurso de otro origen SIN cabecera Timing-Allow-Origin → OPACO, nunca
    //      se podrá medir desde la página. Pasa con la mayoría de CDN (Webflow,
    //      cloudfront). jsDelivr y unpkg sí la envían.
    // Si sale 0 con recursos cargados, es (b): decláralo "no determinado" y mide con
    // DevTools o WebPageTest. No lo estimes.
    recursos: performance.getEntriesByType('resource').length,
    opacos: performance.getEntriesByType('resource')
      .filter(r => !r.transferSize && !r.encodedBodySize).length,
    pesoKB: Math.round(performance.getEntriesByType('resource')
      .reduce((a, r) => a + (r.transferSize || 0), 0) / 1024),
    jsKB: Math.round(performance.getEntriesByType('resource')
      .filter(r => r.initiatorType === 'script')
      .reduce((a, r) => a + (r.transferSize || 0), 0) / 1024),
    reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
  };
  console.log('[TEARDOWN]', JSON.stringify(out, null, 2));
  return out;
})();
```

Filtrar la consola con el patrón `[TEARDOWN]` al leerla.

## 2. Clases y atributos delatores

| Señal | Significa |
|---|---|
| `html.lenis`, `.lenis-smooth` | Lenis (scroll suave) |
| `[data-scroll-container]`, `.has-scroll-smooth` | Locomotive Scroll |
| `html.w-mod-js`, `.w-mod-ix`, `data-w-id` | Webflow + su motor de interacciones IX2 |
| `.gsap-marker-*`, `[data-gsap]` | GSAP con ScrollTrigger |
| `spline-viewer`, `prod.spline.design` en la red | Spline (3D sin código) |
| `data-barba`, `[data-swup]` | Transiciones entre páginas por JS |
| `[data-framer-*]` | Framer |
| `__NEXT_DATA__`, `/_next/` | Next.js |
| `astro-island`, `data-astro-cid-*` | Astro |
| `#__nuxt` | Nuxt |

## 3. ¿CSS o JS? La prueba decisiva

Elegir un elemento animado y observar su `style` inline mientras se hace scroll:

```js
const el = document.querySelector('<selector>');
let n = 0;
const obs = new MutationObserver(() => { if (++n < 6) console.log('[ESTILO]', el.getAttribute('style')); });
obs.observe(el, { attributes: true, attributeFilter: ['style'] });
// hacer scroll y luego:  obs.disconnect()
```

- **`style` inline cambiando en cada frame** → JS (GSAP, Motion, código propio).
- **`style` inmóvil pero el elemento se mueve** → CSS (`animation-timeline`,
  `transition`, `@keyframes`) o Web Animations API.

Comprobar también `getComputedStyle(el).animationTimeline` y
`getComputedStyle(el).animationName`.

## 4. Red

Con `read_network_requests`:
- Nombre y **tamaño transferido** de cada script de terceros. Es la cifra que va a la
  columna "Costo KB", no la del CDN sin comprimir.
- Terceros no evidentes: analítica, fuentes, mapas, chat, A/B testing.
- Fuentes: ¿auto-hospedadas o Google Fonts? ¿Cuántos pesos y archivos?
- Imágenes: formato (AVIF/WebP/JPG), tamaño del LCP candidate.

## 4 bis. Trampas de medición (verificadas en campo)

| Síntoma | Causa | Qué hacer |
|---|---|---|
| FCP absurdo (10-20 s) con `load` normal | La pestaña se cargó en **segundo plano**; Chrome difiere el primer pintado | Recargar con la pestaña visible y usar esa cifra. No reportar la primera |
| Todos los pesos a 0 con recursos cargados | Recursos de otro origen **sin `Timing-Allow-Origin`** (Webflow, cloudfront) | "No determinado"; medir con DevTools. No estimar |
| `cssRules` lanza excepción | Hoja de estilos de otro origen: CORS | No se puede auditar su CSS desde la página |
| Las animaciones no reaccionan a `window.scrollTo()` | El sitio usa **Lenis o Locomotive**: secuestran el scroll y las animaciones escuchan su evento, no el nativo | Hacer scroll real con la rueda (`computer` → `scroll`) |
| Elementos "con `animation-timeline`" que no existen visualmente | `<source>`, `<track>`, `<meta>`… devuelven estilos computados vacíos | Filtrar por visibilidad antes de comparar |

Si una medición falla **dos veces** por la misma causa, no insistas: anótala como *no
determinada* con el motivo y sigue. Una ficha honesta con tres huecos vale más que una
completa con tres cifras inventadas.

## 5. Rendimiento

```js
(() => {
  const nav = performance.getEntriesByType('navigation')[0];
  new PerformanceObserver(l => {
    const e = l.getEntries().at(-1);
    console.log('[PERF] LCP', Math.round(e.startTime), 'ms ·', e.element?.tagName, e.url || '');
  }).observe({ type: 'largest-contentful-paint', buffered: true });
  new PerformanceObserver(l => {
    let cls = 0; for (const e of l.getEntries()) if (!e.hadRecentInput) cls += e.value;
    console.log('[PERF] CLS', cls.toFixed(3));
  }).observe({ type: 'layout-shift', buffered: true });
  console.log('[PERF] DOMContentLoaded', Math.round(nav.domContentLoadedEventEnd), 'ms');
})();
```

Probar también en viewport móvil (`resize_window` a 390×844): muchos sitios apagan los
efectos pesados en móvil, y ese *es* el dato que nos interesa copiar.

## 6. Accesibilidad del efecto

```js
// ¿respetan prefers-reduced-motion?
[...document.styleSheets].flatMap(ss => { try { return [...ss.cssRules]; } catch { return []; } })
  .filter(r => r.conditionText?.includes('reduced-motion')).length;
```

Si la referencia no lo respeta, no es excusa para que nosotros tampoco.

## 7. Ficha por sitio — plantilla

```markdown
### <nombre> — <url>

| | |
|---|---|
| Hecho con | <plataforma / framework> |
| Librerías de animación | <lista con KB> |
| 3D | <no / Spline / Three.js propio> |
| Scroll | <nativo / Lenis / Locomotive> |
| Transición entre páginas | <no / View Transitions / Barba> |
| Peso total | <KB> · <n> peticiones |
| JS | <KB> |
| LCP / CLS | <ms> / <valor> |
| Móvil | <qué apagan o cambian> |
| SEO | <h1, meta, JSON-LD, texto real en HTML> |
| respeta reduced-motion | <sí / no> |

**Efectos de interés**
1. <efecto> — <cómo está hecho> — GIF: `docs/media/<archivo>.gif`

**Qué nos llevamos / qué no**
- …
```
