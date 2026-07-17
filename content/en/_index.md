+++
date = '2026-01-01T09:00:00+00:00'
draft = false
title = 'Hugo Landing Skill — A skill for building landing pages with AI'
description = 'A Claude Code skill for building landing pages with Hugo. Markdown content, static HTML ready to serve from a CDN. No WordPress, no server, at a fraction of the cost.'

# NOTE (TOML): all scalar params must stay ABOVE the [[array]] tables below,
# otherwise they get nested inside the last array entry.

# === HERO ===
heroTitle = 'A skill for building landing pages with AI'
heroSubtitle = '''A Claude Code skill for building landing pages with Hugo. Markdown content, static HTML ready to serve from a CDN. No WordPress, no server, at a fraction of the cost. With automated deployment to AWS Amplify, Netlify, Cloudflare, and GitHub Pages.'''
heroButton = 'GitHub'
heroButtonLink = 'https://github.com/gerodp/hugo-landing-skill'

# === HOW IT WORKS ===
stepsTitle = 'How it works'

# === FEATURES ===
featuresTitle = 'What the skill builds'

# === ARRAYS (keep at the end) ===

[[steps]]
title = 'Requirements'
description = '''You need [Claude Code](https://claude.com/product/claude-code) installed, plus Hugo, Node.js/npm, and git on your system.'''

[[steps]]
title = 'Install the plugin'
description = '''
```
/plugin marketplace add gerodp/hugo-landing-skill
```
'''

[[steps]]
title = 'Invoke the skill'
description = '''
```
mkdir my-landing && cd my-landing
claude
/hugo-landing-skill
```

The skill asks about languages (i18n), deploy target, and content, then generates the full project: Hugo structure, basic SEO, responsive layout, and deploy config.
'''

[[steps]]
title = 'Iterate and deploy'
description = '''Ask for changes in plain language ("add a pricing section", "translate it to Spanish") and deploy.'''

[[features]]
title = 'Landing page'
description = 'Built from front-matter params: hero, pain points, features grid, method/steps, stats band, case-study carousel, testimonials, pricing tiers, about, team, blog preview, open-source projects, FAQ (with FAQPage JSON-LD), newsletter signup, final CTA — every section optional.'

[[features]]
title = 'Blog'
description = 'Pagination, tags, RSS, reading time, prev/next navigation.'

[[features]]
title = 'SEO'
description = 'Canonical URLs, OpenGraph, Twitter cards, JSON-LD graph (WebSite/Organization/WebPage/Article, optional Person, FAQPage via shortcode), sitemap, robots.txt, hreflang.'

[[features]]
title = 'Multilingual'
description = 'Any languages, added with one script call + translation.'

[[features]]
title = 'Styling'
description = 'Tailwind CSS via PostCSS; swap the whole brand color with one line in tailwind.config.js.'

[[features]]
title = 'Analytics'
description = 'Umami, Plausible or GA4 (production builds only), plus attribute-driven custom event tracking.'

[[features]]
title = 'CI/CD'
description = 'Pick GitHub Pages (Actions), Cloudflare Pages, Netlify or AWS Amplify at scaffold time; a lint+build CI workflow is always included.'
+++
