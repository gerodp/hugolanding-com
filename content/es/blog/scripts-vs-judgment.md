+++
title = 'Los scripts hacen el trabajo mecánico, Claude toma las decisiones de criterio'
date = '2026-01-01T10:00:00+00:00'
draft = false
description = 'Por qué la skill hugo-landing divide el scaffolding entre scripts de shell deterministas y un agente que se encarga del copywriting, la marca y las correcciones de build.'
tags = ['guides']
translationKey = 'scripts-vs-judgment'
+++

Montar una landing page en Hugo es sobre todo trabajo mecánico: copiar un
theme, sustituir el nombre del sitio en una decena de archivos, montar el
boilerplate de SEO, configurar un pipeline de despliegue. Nada de eso se
beneficia del criterio de un modelo de lenguaje — se beneficia de ser
determinista y rápido.

Las partes que sí requieren criterio son otras: qué debe decir el hero, qué
secciones tienen sentido para este sitio en concreto, qué sensación deben
transmitir el color y la tipografía de marca y, sobre todo, leer los avisos
de compilación de Hugo con el detalle suficiente para corregir la causa raíz
en vez de ignorarlos.

## Lo que está scripteado

{{< stat-grid >}}
{
  "items": [
    { "value": "1", "label": "comando para montar un sitio completo" },
    { "value": "4", "label": "destinos de despliegue (GitHub Pages, Cloudflare, Netlify, Amplify)" },
    { "value": "0", "label": "boilerplate de SEO que montar a mano" }
  ],
  "footnote": "Copiar, sustituir tokens, configurar el despliegue y ejecutar git init son todo scripts de shell deterministas."
}
{{< /stat-grid >}}

## Lo que es criterio

{{< timeline >}}
[
  { "date": "1", "label": "Entrevista", "description": "Preguntar por nombre del sitio, idiomas, marca, secciones, destino de despliegue, analíticas, CTA de contacto." },
  { "date": "2", "label": "Scaffold", "description": "Ejecutar el script determinista — nunca reimplementado a mano.", "current": true, "tag": "Script" },
  { "date": "3", "label": "Contenido y marca", "description": "Escribir el contenido a medida del negocio, añadir los idiomas extra, aplicar color y tipografía." },
  { "date": "4", "label": "Verificación", "description": "Ejecutar una compilación real de Hugo, tratar cada WARN como accionable y corregirlo antes de entregar el sitio." }
]
{{< /timeline >}}

## Preguntas frecuentes

{{< faq >}}
[
  {"q": "¿Por qué no dejar que el modelo escriba también los scripts de scaffolding?", "a": "Porque las tareas deterministas hechas por un script son más rápidas, más baratas y no pueden variar entre ejecuciones — ahí un modelo no aporta nada."},
  {"q": "¿Qué pasa si Hugo muestra un aviso durante la compilación?", "a": "La skill lo trata como accionable: el aviso se corrige antes de entregar el sitio, no se deja para que lo tropiece la siguiente persona."}
]
{{< /faq >}}
