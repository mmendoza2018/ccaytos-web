# Parametrización del cliente — ÚNICO punto de verdad de los datos del proyecto.
# Todo lo que cambia entre un cliente y otro vive aquí. El método (.claude/) no.
# Regla: ningún campo queda como TODO al cerrar la Fase 0.

cliente:
  nombre: TODO                    # nombre público
  nombre_corto: TODO              # para títulos y marca
  tipo: TODO                      # ong | empresa | institucion | personal
  sector: TODO
  ubicacion: TODO                 # ciudad, país
  idioma: TODO                    # ej. es-PE
  fundacion: TODO                 # AAAA-MM-DD (para JSON-LD)

proyecto:
  concepto: TODO                  # la idea rectora en una frase
  cta_primario: TODO              # la acción que mide el éxito del sitio
  cta_secundario: TODO
  mvp: []                         # rutas del MVP, si aplica

stack:
  arquitectura: TODO              # mpa-estatico | spa | cms
  generador: TODO                 # astro | vite-mpa | eleventy | ninguno
  css: TODO                       # css-puro | tailwind | ...
  js_permitido: TODO              # minimo | moderado
  librerias_aprobadas: []         # solo las justificadas en docs/01-referencias.md

hosting:
  plataforma: TODO                # github-pages | netlify | vercel | hosting-propio
  repo: TODO
  dominio: TODO
  dueno_dominio: TODO             # quién administra y paga
  correo_institucional: TODO
  analitica: TODO

formularios:
  backend: TODO                   # apps-script | formspree | web3forms | propio
  endpoint: TODO
  antispam: TODO
  destino: TODO                   # dónde caen los envíos y quién los revisa
  requeridos: []                  # ej. [alianzas, voluntariado, contacto]

presupuesto_rendimiento:
  lcp_movil_s: 2.5
  cls: 0.1
  inp_ms: 200
  js_inicial_kb: 100
  peso_total_home_kb: 1500

diseno:
  figma_url: TODO
  figma_plan: TODO                # free | education | professional | organization
  marca_entregada: TODO           # si | no | parcial
  paleta: TODO                    # se define en Fase 4
  tipografia: TODO

contacto:
  responsable_cliente: TODO
  responsable_tecnico: TODO
  canal: TODO
  redes: {}
