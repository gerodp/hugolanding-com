+++
title = 'Scripts do the mechanical work, Claude does the judgment calls'
date = '2026-01-01T10:00:00+00:00'
draft = false
description = 'Why the hugo-landing skill splits scaffolding between deterministic shell scripts and an agent doing copywriting, branding, and build fixes.'
tags = ['guides']
translationKey = 'scripts-vs-judgment'
+++

Scaffolding a Hugo landing page is mostly mechanical: copy a theme, substitute
a site name into a dozen files, wire up SEO boilerplate, set up a deploy
pipeline. None of that benefits from a language model's judgment — it
benefits from being deterministic and fast.

The parts that actually need judgment are different: what the hero should
say, which sections belong on this particular site, how the brand color and
font should feel, and — critically — reading Hugo's build warnings closely
enough to fix the root cause instead of ignoring them.

## What's scripted

{{< stat-grid >}}
{
  "items": [
    { "value": "1", "label": "command to scaffold a full site" },
    { "value": "4", "label": "deploy targets (GitHub Pages, Cloudflare, Netlify, Amplify)" },
    { "value": "0", "label": "manual SEO boilerplate to wire up" }
  ],
  "footnote": "Copying, token substitution, deploy config, and git init are all deterministic shell scripts."
}
{{< /stat-grid >}}

## What's judgment

{{< timeline >}}
[
  { "date": "1", "label": "Interview", "description": "Ask about site name, languages, brand, sections, deploy target, analytics, contact CTA." },
  { "date": "2", "label": "Scaffold", "description": "Run the deterministic script — never re-implemented by hand.", "current": true, "tag": "Script" },
  { "date": "3", "label": "Content & branding", "description": "Write copy tailored to the business, translate extra languages, apply color and font." },
  { "date": "4", "label": "Verify", "description": "Run a real Hugo build, treat every WARN as actionable, fix it before handing the site back." }
]
{{< /timeline >}}

## FAQ

{{< faq >}}
[
  {"q": "Why not let the model write the scaffolding scripts too?", "a": "Because deterministic tasks done by a script are faster, cheaper, and can't drift between runs — there's nothing for a model to add there."},
  {"q": "What happens if Hugo prints a warning during the build?", "a": "The skill treats it as actionable: the warning gets fixed before the site is handed back, not left for the next person to trip over."}
]
{{< /faq >}}
