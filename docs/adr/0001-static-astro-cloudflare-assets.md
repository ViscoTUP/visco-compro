---
status: accepted
---

# Static Astro 6 on Cloudflare Workers Static Assets Without Runtime CMS

`visco-compro` is deployed as a 100% static Astro 6 site on Cloudflare Workers Static Assets without any server-rendered Worker routes or runtime Keystatic CMS. Content lives in `src/content/` using Astro 6's Content Layer (`src/content.config.ts`) and is updated through GitHub Pull Requests.

## Considered Options

- **Option 1 (Chosen): 100% static Astro 6 + `src/content/` via GitHub PRs.** Zero Worker invocations for public traffic, no GitHub OAuth app/secrets or KV session store in production, no React runtime risk inside the `<= 30 KB` gzip client JS budget, and simpler Astro 6 compatibility.
- **Option 2 (Rejected): Astro SSR + `@astrojs/cloudflare` + Keystatic GitHub mode at `/keystatic`.** Adds Worker runtime complexity, OAuth callback secrets, session storage constraints, and React admin dependencies for content that changes infrequently.

## Consequences

- `astro.config.mjs` stays `output: 'static'` with zero server adapter until an actual dynamic need arises.
- If non-technical **Pengurus** later need a visual editor, adopt a zero-backend GitHub CMS (such as Sveltia CMS or PagesCMS) rather than introducing an SSR Worker.
- Removed Keystatic runtime requirements from `PRD-compro.md` and `.env.example` should remain clean of OAuth secrets.
