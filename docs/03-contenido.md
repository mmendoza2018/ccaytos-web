# 03 · Contenido — Ccaytos AQP

> Fase 3. Aprueba: cliente. DoD en `.claude/PIPELINE.md` §Fase 3.
> **Borrador** sembrado desde `docs/PLAN.md` §10 el 2026-12-09.
> **2026-12-10: llegó el documento guía de la organización** (`docs/fuente/`, 11
> páginas). Texto extraído en `docs/fuente/documento-guia.txt`. Resolvió buena parte
> de lo que estaba en blanco; lo que sigue faltando **también está pendiente en el
> propio documento**, que lo marca como "información por completar".

## Estado por bloque

De los 14 bloques de la matriz de la Fase 2, **7 no existen todavía**.

| Bloque | Ruta canónica | Estado | Archivo | Aprobado por cliente |
|---|---|---|---|---|
| Significado del nombre | `/nosotros/` | ✅ **publicado** | `src/pages/nosotros.astro` | ⬜ |
| Historia (hitos) | `/nosotros/` | ✅ **publicado** (guía §1.2) | `src/pages/nosotros.astro` | ⬜ |
| Misión, visión y propósito | `/nosotros/` | ✅ **publicado** (guía §1.3-1.5) | `src/pages/nosotros.astro` | ⬜ |
| Los 7 valores | `/nosotros/` | ✅ **publicado** (guía §1.6) | `src/pages/nosotros.astro` | ⬜ |
| Descripción de los 3 ejes | `/ejes/<eje>/` | ✅ **disponible** (guía §2) | pendiente de maquetar | ⬜ |
| Fichas de proyecto | `/proyectos/<slug>/` | ✅ **disponible** (guía §2): Tejiendo Sonrisas, Mochilas Solidarias, ECORETO, Ccaytos Yachay, Ccaytos Joven | pendiente de maquetar | ⬜ |
| Modalidades de colaboración | `/aliados/` | ✅ **disponible** (guía §6): 6 modalidades + por qué aliarse + campos del formulario | pendiente de maquetar | ⬜ |
| Noticias | `/noticias/<slug>/` | hay que redactarlas | — | ⬜ |
| Indicadores de impacto | `/impacto/` | **falta del cliente** | — | ⬜ |
| Datos de donación | `/dona/` | **falta del cliente** | — | ⬜ |
| Testimonios | `/impacto/` | **falta del cliente** | — | ⬜ |
| Logos de aliados | `/aliados/` | **falta permiso de uso** | — | ⬜ |
| Documentos de transparencia | `/transparencia/` | **falta aprobación para publicar** | — | ⬜ |
| Datos de contacto y redes | `src/data/site.json` | **falta del cliente** | — | ⬜ |
| Fotos por eje | `/galeria/` | parcial, **sin autorizaciones** | — | ⬜ |
| Aviso de privacidad | `/privacidad/` | hay que redactarlo | — | ⬜ |

La extracción del documento guía hacia esta estructura se hace con el agente
`contenido-extractor` (ver `/wf:contenido`). No se ha ejecutado todavía.

## Faltantes

| # | Qué falta | Para qué ruta | Dueño | Fecha | Estado | Bloquea |
|---|---|---|---|---|---|---|
| 1 | Indicadores de impacto con respaldo: voluntarios activos e históricos, proyectos, campañas, beneficiarios, aliados, donaciones, comunidades | `/impacto/`, `/`, `/ejes/*` | **sin asignar** | — | pedido | Fase 3 |
| 2 | ECORETO: actividades, colegios participantes, duración, resultados | `/ejes/ambiental/`, `/proyectos/ecoreto/` | **sin asignar** | — | pedido | Fase 3 |
| 3 | Sin Límites, Sin Etiquetas (IYF, USD 1 500, ejecución 2027): problemática, objetivos, población, actividades, resultados, instituciones, info del concurso | `/impacto/`, ficha de proyecto | **sin asignar** | — | pedido | Fase 3 |
| 4 | Otros concursos y reconocimientos | `/impacto/` | **sin asignar** | — | pedido | — |
| 5 | Datos de donación: cuenta institucional, transferencia, Yape/Plin, contacto para donaciones en especie, campañas vigentes | `/dona/` | **sin asignar** | — | pedido | Fase 3, ruta `/dona/` |
| 6 | Contacto: correo institucional, WhatsApp, redes oficiales (URL exactas), ubicación/ámbito | footer, `/contacto/` | **sin asignar** | — | pedido | Fases 3 y 8 |
| 7 | Logo en vector (SVG) y manual de marca si existe | todas | **sin asignar** | — | pedido | Fases 4 y 5 |
| 8 | Fotos por eje y actividad, **con autorizaciones** (del tutor si hay menores) | `/galeria/`, fichas, `/ejes/*` | **sin asignar** | — | pedido | Fases 3 y 8 |
| 9 | Testimonios de voluntarios, aliados y beneficiarios, con autorización | `/impacto/`, `/voluntariado/` | **sin asignar** | — | pedido | — |
| 10 | Logos de aliados con permiso de uso por escrito (Municipalidad de Yanahuara, I.E. de Cerro Colorado, Comisaría de Casimiro Cuadros, etc.) | `/aliados/`, `/` | **sin asignar** | — | pedido | Fase 8 |
| 11 | Documentos de transparencia aprobados para publicar | `/transparencia/` | **sin asignar** | — | pedido | ruta `/transparencia/` |
| 12 | Texto del aviso de privacidad (qué datos se recogen, para qué, quién los ve, cuánto se guardan, cómo se piden de vuelta) | `/privacidad/` | **sin asignar** | — | por redactar | Fases 8 y 10 |
| 13 | **Fotos del eje educativo** — solo hay 2 en todo el archivo (Ccaytos UNSA). Sin material propio no se maqueta `/ejes/educativo/` ni las fichas de Ccaytos Yachay y Ccaytos Joven | `/ejes/educativo/`, fichas | **sin asignar** | — | pedido | Fase 8 |
| ~~15~~ | ~~Misión, visión, propósito, valores e hitos~~ | `/nosotros/` | — | 2026-12-10 | ✅ **resuelto**: llegó el documento guía | — |
| 14 | Confirmar si `Bienvenida` (×3) y `Proyecto IYF` (×2) son duplicados o fotos distintas | `/galeria/` | **sin asignar** | — | pedido | Fase 7 |

**Ninguno de los 14 tiene dueño ni fecha.** Hasta que los tengan, el proyecto no puede estimar
cuándo se lanza. Asignarlos es la primera tarea de `/wf:contenido`.

## Cifras publicables

| Cifra | Valor | Período | Fuente / quién la certifica | Acumulada o actual | Aprobada |
|---|---|---|---|---|---|

Vacía a propósito: **no hay ninguna cifra respaldada todavía** (faltante nº 1). El
plan original prevé mostrar contadores en la home y en `/impacto/`; sin respaldo, esos
contadores no se maquetan.

Recordatorio: cada cifra se publica junto a su período ("desde 2021"). Una cifra sin
período envejece y se vuelve falsa sin que nadie la toque.

## Imágenes

| Archivo | Qué muestra | Autorización | ¿Menores? | alt redactado por |
|---|---|---|---|---|

Vacía: las fotos existen pero no están inventariadas ni tienen autorizaciones
verificadas (faltante nº 8).

⚠️ **Riesgo alto:** una organización que trabaja con niños y colegios va a tener fotos
con menores. Sin autorización del tutor no se publican, por buena que sea la foto. Hay
que verificarlo **antes** de maquetar la galería, no después.

El `alt` lo redacta quien conoce la escena, no quien maqueta. Pedirlo en la misma
tanda que la foto.

## Logos de terceros

| Entidad | Permiso por escrito | Formato vector | Versión monocroma |
|---|---|---|---|
| Municipalidad de Yanahuara | ⬜ | ⬜ | ⬜ |
| I.E. de Cerro Colorado | ⬜ | ⬜ | ⬜ |
| Comisaría de Casimiro Cuadros | ⬜ | ⬜ | ⬜ |
| *(resto por inventariar)* | | | |

Sin permiso escrito el logo no se publica, aunque la relación sea buena.

## Contenido legal

| Documento | Necesario porque | Estado | Dueño |
|---|---|---|---|
| Aviso de privacidad | Los tres formularios recogen datos personales | por redactar | **sin asignar** |

## Quién edita qué después del lanzamiento

| Contenido | Frecuencia | Mantenedor | Mecanismo |
|---|---|---|---|
| Noticias | **PENDIENTE** | **PENDIENTE** | depende del nivel técnico (bloqueo nº 9) |
| Indicadores de impacto | trimestral (propuesto) | **PENDIENTE** | `src/data/impacto.json` |
| Campañas vigentes en `/dona/` | por campaña | **PENDIENTE** | `src/data/` o Markdown |
| Logos de aliados | al sumar un aliado | **PENDIENTE** | `src/data/aliados.json` |

Esta tabla no se puede completar sin resolver el bloqueo nº 9 (quién mantiene el sitio
y con qué nivel técnico). Prometer "lo editas tú" a quien no puede editarlo congela el
sitio a los seis meses.

## Inventario de fotos

49 archivos en `assets/img/Fotos/` · 14.3 MB.
Inventario del 2026-12-10. **Los archivos no se han tocado todavía**: el renombrado
y la conversión a AVIF/WebP van en la Fase 7.

| # | Archivo actual | Nombre propuesto | Eje | Dimensiones | KB | Nota |
|---|---|---|---|---|---|---|
| 1 | `690639287_973460372046537_8780037832286704101_n.jpg` | `690639287-973460372046537-8780037832286704101-n.jpg` | sin-clasificar | 1600×720 | 176 |  |
| 2 | `691521091_973459888713252_3163774449717693805_n.jpg` | `691521091-973459888713252-3163774449717693805-n.jpg` | sin-clasificar | 1600×1200 | 187 |  |
| 3 | `692513595_973459928713248_8429653146036461762_n.jpg` | `692513595-973459928713248-8429653146036461762-n.jpg` | sin-clasificar | 1600×1200 | 197 |  |
| 4 | `693402075_973460018713239_4001559825132093088_n.jpg` | `693402075-973460018713239-4001559825132093088-n.jpg` | sin-clasificar | 1600×720 | 141 |  |
| 5 | `Actividades recreativas.jpg` | `actividades-recreativas.jpg` | social | 1152×2048 | 578 |  |
| 6 | `Area de proyects.jpg` | `area-de-proyects.jpg` | institucional | 1600×1200 | 400 |  |
| 7 | `Bandas 2.jpg` | `bandas-2.jpg` | social | 879×958 | 111 |  |
| 8 | `Bandas fan aqp.jpg` | `bandas-fan-aqp.jpg` | social | 1600×1204 | 143 |  |
| 9 | `Bandas fan arequipeñ.jpg` | `bandas-fan-arequipen.jpg` | social | 1600×1204 | 200 |  |
| 10 | `Bandas.jpg` | `bandas.jpg` | social | 1600×1204 | 180 |  |
| 11 | `Bienvenida ...jpg` | `bienvenida-1.jpg` | social | 1280×960 | 192 | **colisión de nombre** |
| 12 | `Bienvenida..jpg` | `bienvenida-2.jpg` | social | 1536×2048 | 363 | **colisión de nombre** |
| 13 | `Bienvenida.jpg` | `bienvenida-3.jpg` | social | 1600×1200 | 308 | **colisión de nombre** |
| 14 | `CORSO CCAYTOS.jpg` | `corso-ccaytos.jpg` | social | 1080×1440 | 200 |  |
| 15 | `Captura de pantalla 2026-12-09 104337.png` | `captura-de-pantalla-2026-12-09-104337.jpg` | sin-clasificar | 822×310 | 537 |  |
| 16 | `Ccaytos PAKA 1.jpg` | `ccaytos-paka-1.jpg` | social | 1200×1600 | 95 |  |
| 17 | `Ccaytos PAKA.jpg` | `ccaytos-paka.jpg` | social | 1920×1080 | 147 |  |
| 18 | `Ccaytos UNSa.jpg` | `ccaytos-unsa.jpg` | educativo | 1448×1086 | 154 |  |
| 19 | `Ccaytoy en la UNSA.jpg` | `ccaytoy-en-la-unsa.jpg` | educativo | 1086×1448 | 121 |  |
| 20 | `Constancia SENAJU.jpg` | `constancia-senaju.jpg` | institucional | 842×1190 | 110 |  |
| 21 | `Corso.jpg` | `corso.jpg` | social | 1600×1200 | 285 |  |
| 22 | `Fan @requipeño.jpg` | `fan-requipeno.jpg` | social | 1600×1204 | 220 |  |
| 23 | `Fan aqp bailes.jpg` | `fan-aqp-bailes.jpg` | social | 1600×1200 | 212 |  |
| 24 | `Fan arequipeño.jpg` | `fan-arequipeno.jpg` | social | 1280×960 | 186 |  |
| 25 | `Financiamiento IYF.jpg` | `financiamiento-iyf.jpg` | institucional | 1599×899 | 167 |  |
| 26 | `Foto grupal 1.jpg` | `foto-grupal-1.jpg` | social | 1600×1200 | 195 |  |
| 27 | `Foto grupal 2.jpg` | `foto-grupal-2.jpg` | social | 2048×1536 | 502 |  |
| 28 | `Foto grupal.jpg` | `foto-grupal.jpg` | social | 1440×1440 | 613 |  |
| 29 | `Fotos.jpg` | `fotos.jpg` | sin-clasificar | 1920×1080 | 322 |  |
| 30 | `Limpieza ISM.jpg` | `limpieza-ism.jpg` | ambiental | 1536×2048 | 359 |  |
| 31 | `Limpieza con ISM.jpg` | `limpieza-con-ism.jpg` | ambiental | 2048×1536 | 544 |  |
| 32 | `Limpieza corso.jpg` | `limpieza-corso.jpg` | ambiental | 1600×1200 | 284 |  |
| 33 | `Limpieza voluntarios.jpg` | `limpieza-voluntarios.jpg` | ambiental | 2048×1536 | 399 |  |
| 34 | `Marketing.jpg` | `marketing.jpg` | institucional | 1600×1200 | 471 |  |
| 35 | `Mas bandas.jpg` | `mas-bandas.jpg` | social | 1600×1204 | 196 |  |
| 36 | `Mas salidas.jpg` | `mas-salidas.jpg` | social | 1536×2048 | 621 |  |
| 37 | `Momentos inolvidables.jpg` | `momentos-inolvidables.jpg` | social | 2048×1536 | 425 |  |
| 38 | `Paseo.jpg` | `paseo.jpg` | social | 1152×2048 | 558 |  |
| 39 | `Paseos.jpg` | `paseos.jpg` | social | 2048×1536 | 731 |  |
| 40 | `Proyecto IYF..jpg` | `proyecto-iyf-1.jpg` | institucional | 900×1600 | 167 | **colisión de nombre** |
| 41 | `Proyecto IYF.jpg` | `proyecto-iyf-2.jpg` | institucional | 1200×1600 | 241 | **colisión de nombre** |
| 42 | `Recolección de botellas Corso.jpg` | `recoleccion-de-botellas-corso.jpg` | ambiental | 2048×1536 | 521 |  |
| 43 | `Recursos humanos.jpg` | `recursos-humanos.jpg` | institucional | 1600×1200 | 437 |  |
| 44 | `Salidas Ccaytos 1.jpg` | `salidas-ccaytos-1.jpg` | social | 1600×1200 | 265 |  |
| 45 | `Salidas Ccaytos.jpg` | `salidas-ccaytos.jpg` | social | 1600×1200 | 489 |  |
| 46 | `Solidaridad estratégica.jpg` | `solidaridad-estrategica.jpg` | institucional | 1600×720 | 158 |  |
| 47 | `Voluntario limpieza.jpg` | `voluntario-limpieza.jpg` | ambiental | 1536×2048 | 367 |  |
| 48 | `Voluntarios fan aqp.jpg` | `voluntarios-fan-aqp.jpg` | social | 1074×720 | 106 |  |
| 49 | `logo.jpg` | `logo.jpg` | sin-clasificar | 2048×2048 | 103 |  |

### Cobertura por eje

| Eje | Fotos | Suficiente para maquetar |
|---|---|---|
| social | 26 | sí |
| ambiental | 6 | sí |
| educativo | 2 | **NO** |
| institucional | 8 | sí |
| sin-clasificar | 7 | sí |

### Lo que el documento guía NO resuelve

El propio PDF marca estos puntos como "información por completar". No son un olvido
nuestro: la organización todavía no los tiene.

| Qué | Lo dice la guía en | Bloquea |
|---|---|---|
| Todos los indicadores de impacto (voluntarios, proyectos, beneficiarios, aliados, donaciones) | §5 — "deberán sustentarse en registros institucionales" | `/impacto/`, contadores de la home |
| ECORETO: actividades, colegios participantes, duración, resultados | §2.2 | ficha del proyecto |
| Sin Límites, Sin Etiquetas: problemática, objetivos, población, actividades, resultados | §4.1 — "una vez que se cuente con la documentación oficial" | `/impacto/` |
| Cuenta institucional y datos de transferencia | §7.3 | `/dona/` |
| Correo, WhatsApp, redes oficiales | §10 | footer, `/contacto/`, `sameAs` del JSON-LD |
| Documentos de transparencia | §8 — "sujeta a aprobación institucional" | `/transparencia/` |
| Testimonios | §5 — "siempre con las autorizaciones correspondientes" | `/impacto/` |

### Hallazgos

1. **El eje educativo tiene 2 fotos.** Frente a 26 del social. `/ejes/educativo/` y las
   fichas de Ccaytos Yachay y Ccaytos Joven no se pueden maquetar con material propio.
   Es un faltante de contenido, no un problema de diseño. → faltante nº 13.
2. **5 archivos colisionan en 2 nombres** al normalizar (`Bienvenida.jpg`,
   `Bienvenida..jpg`, `Bienvenida ....jpg` → `bienvenida`; `Proyecto IYF.jpg` y
   `Proyecto IYF..jpg` → `proyecto-iyf`). Se resuelven con sufijo numérico, pero hay
   que comprobar si son duplicados reales antes de publicar las dos versiones.
3. **36 de 49 nombres** tienen espacios o tildes. Rompen URLs: renombrado obligatorio.
4. **`Captura de pantalla 2026-12-09 104337.png`** (822×310, 537 KB) es una captura,
   no contenido. Probablemente descartable.
5. **`Constancia SENAJU.jpg`** (proporción A4) es un documento, no una foto: material
   de `/transparencia/`, no de galería.
6. **Peso.** 14,3 MB sin optimizar. Objetivo tras AVIF/WebP: por debajo de 3 MB.
7. **Menores identificables** en `Limpieza voluntarios.jpg` (al menos). Pendiente de
   revisar foto por foto. La gestión de autorizaciones la lleva Miguel.

