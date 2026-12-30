# Cloudflare static deployment

## What failed

The supplied 14 November 2026 log shows `npm run build` succeeding. The deploy
command, `npx wrangler deploy`, found no Wrangler configuration and detected
Next.js. It auto-migrated the checkout to OpenNext and ran a second build.
OpenNext then failed looking for `.next/standalone/.next/server/pages-manifest.json`.

This repository deliberately uses Next.js `output: 'export'`. Its deployable
output is `out/`, not an OpenNext or standalone server bundle. No SSR adapter,
cache bindings, or Worker application entry point is needed.

## Workers Builds settings for this project

| Setting           | Value                                       |
| ----------------- | ------------------------------------------- |
| Repository        | `arunvithyasegar/arunvithyasegar.github.io` |
| Production branch | `main`                                      |
| Root directory    | `/` (repository root)                       |
| Build command     | `npm run build`                             |
| Deploy command    | `npm run deploy:cloudflare`                 |
| Worker name       | `arunvithyasegar-github-io`                 |
| Node              | Respect `.nvmrc` (26)                       |

`wrangler.jsonc` specifies `assets.directory: './out'`, forces canonical
trailing slashes, and serves the exported `404.html` for unknown paths with
404 status. It contains no server build command, so the site is built once.
`npm run deploy:cloudflare` verifies the export before calling the pinned
Wrangler CLI. The old `npx wrangler deploy` command also reads the tracked
configuration and local pinned Wrangler, but the named npm script adds the
export gate and is the preferred dashboard setting.

Keep the existing Cloudflare build token within Cloudflare. Do not put account
credentials in the repository or chat. No new Cloudflare token is required for
local dry-run validation.

## Local verification

```sh
npm ci
npm run build
npm run verify-export
npm run check:cloudflare
npm run preview:cloudflare
```

The preview is available at `http://localhost:8787` on the machine running it.
Check the homepage, `/stats/`, a nested article, `/sitemap.xml`, `/resume.json`,
and an unknown path. The unknown path must be a genuine 404, not an SPA fallback.
The dry run validates packaging without publishing or changing Cloudflare.
CI runs it on the Linux deployment-candidate build.

## After merging

Let the connected Workers Builds project build the latest `main` commit, or
select Retry build after confirming the commit. Update the dashboard commands
to the values above if necessary. A good log should show a single Next.js
static build and Wrangler deploying assets from `out/`. It should not run
`@opennextjs/cloudflare migrate` or `opennextjs-cloudflare build`.

If an old OpenNext command persists, inspect the project's saved deploy command
and retry without the old build cache. Do not change `output: 'export'` to work
around the missing server manifest.

## Hosting and verification boundaries

This adds a Cloudflare deployment path while retaining GitHub Pages. It does
not change DNS, nameservers, custom-domain routes, or the canonical origin
`https://arunvithyasegar.in/`. Cloudflare account deployment success must be
confirmed from Workers Builds or a deployment URL; a local dry run and a
successful GitHub Pages deployment do not establish Cloudflare success.

If using an actual **Cloudflare Pages** project instead of this **Workers
Builds** project, use build command `npm run build` and output directory `out`.
Pages manages publishing; do not apply the Workers deploy-command setup to it.

References:

- https://developers.cloudflare.com/workers/static-assets/binding/
- https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/

## Search readiness

The production sitemap previously listed 38 URLs but only four dates. A shallow checkout cannot reliably identify the commit that changed each source. The npm prebuild step checks for Cloudflare Workers Builds or Pages and retrieves ancestors of the exact checked-out commit when necessary. If Git history cannot be retrieved, deployment can continue with publication dates for notes and no guessed timestamps. Keep the build command as `npm run build`. Compare the number of loc and lastmod elements in the deployed sitemap after release.

### Restore the www hostname

Both the root and /about/ returned 522 on www during review. In the Cloudflare zone for arunvithyasegar.in, confirm the www record is proxied and the edge certificate covers www. Check existing redirect rules for conflicts. Use a Single Redirect matching only `http.host eq "www.arunvithyasegar.in"` with a dynamic destination of `concat("https://arunvithyasegar.in", http.request.uri.path)`. Preserve the query string and use status 301. Leave the apex and email records unchanged.

Test both HTTP and HTTPS on www, including `https://www.arunvithyasegar.in/about/?source=check`. Expect one redirect to the same path and query on the HTTPS apex followed by a 200. An HTML redirect at the origin cannot handle a timeout before the request arrives.

### Confirm ownership

Open the HTTPS URL-prefix property in [Google Search Console](https://search.google.com/search-console) and check Settings → Ownership verification. The Google verification file was reachable through a redirect. If file verification fails, use the DNS method or build-time tag described in [measurement](seo-measurement.md). In [Bing Webmaster Tools](https://www.bing.com/webmasters/), check site access or import the verified Google property. Record sitemap processing status in each dashboard.
