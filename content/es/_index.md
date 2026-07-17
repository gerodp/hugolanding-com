+++
date = '2026-01-01T09:00:00+00:00'
draft = false
title = 'Hugo Landing Skill — Skill para crear landings con IA'
description = 'Skill de Claude Code para crear landing pages con Hugo. Contenido en markdown, html estático listo para ser servido desde un CDN. Sin WordPress y sin servidor, a una fracción del coste.'

# NOTE (TOML): all scalar params must stay ABOVE the [[array]] tables below,
# otherwise they get nested inside the last array entry.

# === HERO ===
heroTitle = 'Skill para crear landings con IA'
heroSubtitle = '''Skill de Claude Code para crear landing pages con Hugo. Contenido en markdown, html estático listo para ser servido desde un CDN. Sin WordPress y sin servidor, a una fracción del coste. Con automatización del despliegue en AWS Amplify, Netlify, Cloudflare y GitHub Pages.'''
heroButton = 'GitHub'
heroButtonLink = 'https://github.com/gerodp/hugo-landing-skill'

# === CÓMO FUNCIONA ===
stepsTitle = 'Cómo funciona'

# === FUNCIONALIDADES ===
featuresTitle = 'Qué construye el skill'

# === ARRAYS (keep at the end) ===

[[steps]]
title = 'Requisitos'
description = '''Necesitas [Claude Code](https://claude.com/product/claude-code) instalado, y en tu sistema: Hugo, Node.js/npm y git.'''

[[steps]]
title = 'Instala el plugin'
description = '''
```
/plugin marketplace add gerodp/hugo-landing-skill
```
'''

[[steps]]
title = 'Invoca el skill'
description = '''
```
mkdir mi-landing && cd mi-landing
claude
/hugo-landing-skill
```

El skill pregunta por idiomas (i18n), plataforma de despliegue y contenido, y genera el proyecto completo: estructura Hugo, SEO básico, responsive y config de deploy.
'''

[[steps]]
title = 'Itera y despliega'
description = '''Pide cambios en lenguaje natural ("añade una sección de precios", "tradúcelo al inglés") y despliega.'''

[[features]]
title = 'Landing page'
description = 'Construida a partir de parámetros del front-matter: hero, puntos de dolor, grid de funcionalidades, método/pasos, banda de estadísticas, carrusel de casos de éxito, testimonios, planes de precios, sobre nosotros, equipo, preview del blog, proyectos open source, FAQ (con JSON-LD FAQPage), suscripción a newsletter, CTA final — cada sección es opcional.'

[[features]]
title = 'Blog'
description = 'Paginación, etiquetas, RSS, tiempo de lectura, navegación anterior/siguiente.'

[[features]]
title = 'SEO'
description = 'URLs canónicas, OpenGraph, Twitter cards, grafo JSON-LD (WebSite/Organization/WebPage/Article, Person opcional, FAQPage vía shortcode), sitemap, robots.txt, hreflang.'

[[features]]
title = 'Multilingüe'
description = 'Cualquier idioma, añadido con una sola llamada a script + traducción.'

[[features]]
title = 'Estilos'
description = 'Tailwind CSS vía PostCSS; cambia todo el color de marca con una línea en tailwind.config.js.'

[[features]]
title = 'Analíticas'
description = 'Umami, Plausible o GA4 (solo en producción), más seguimiento de eventos personalizados basado en atributos.'

[[features]]
title = 'CI/CD'
description = 'Elige GitHub Pages (Actions), Cloudflare Pages, Netlify o AWS Amplify al generar el sitio; siempre se incluye un workflow de CI de lint + build.'
+++
