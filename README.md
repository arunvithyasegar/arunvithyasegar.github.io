# Arun Vithyasegar | Portfolio & Founder Resource Library

[![CI](https://github.com/arunvithyasegar/arunvithyasegar.github.io/actions/workflows/node.js.yml/badge.svg?branch=main)](https://github.com/arunvithyasegar/arunvithyasegar.github.io/actions/workflows/node.js.yml)
[![CodeQL](https://github.com/arunvithyasegar/arunvithyasegar.github.io/actions/workflows/codeql.yml/badge.svg?branch=main)](https://github.com/arunvithyasegar/arunvithyasegar.github.io/actions/workflows/codeql.yml)
[![News refresh](https://github.com/arunvithyasegar/arunvithyasegar.github.io/actions/workflows/news-refresh.yml/badge.svg?branch=main)](https://github.com/arunvithyasegar/arunvithyasegar.github.io/actions/workflows/news-refresh.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

[**Live website**](https://arunvithyasegar.in/) · [Founder resources](https://arunvithyasegar.in/startup-ecosystem/founder-resources/) · [Case studies](https://arunvithyasegar.in/case-studies/) · [Résumé](https://arunvithyasegar.in/resume/) · [LinkedIn](https://linkedin.com/in/varun7582)

[![Arun Vithyasegar — startup incubation and analytics](public/og.png)](https://arunvithyasegar.in/)

## Overview

From agriculture to startup ecosystems: I am Arun Vithyasegar, a Senior Associate in Incubation at **AIC–Anna University Incubation Foundation** in Chennai, India. My work connects business analysis, portfolio operations, sector research and data-driven decision-making.

This repository is both my professional portfolio and a public learning library for early-stage founders. It brings together case studies, analytical projects, articles, templates and curated startup resources in an editorial, responsive experience. It is a personal project rather than an official Anna Incubator application portal.

The site is built as a static Next.js export, designed to be fast, indexable and inexpensive to maintain. GitHub stores the source and a bounded public news snapshot. GitHub Actions validates the project and automates updates; Cloudflare Workers serves the static export alongside the GitHub Pages deployment path. No separate application database or server-side Next.js runtime is required.

## Explore the website

- [Home](https://arunvithyasegar.in/) — portfolio 2.0 introduction, featured work, research, writing and the optional pull-cord appearance panel.
- [About](https://arunvithyasegar.in/about/) — professional background and experience across sectors.
- [Work and projects](https://arunvithyasegar.in/projects/) — public notebooks, research methods and analytical outputs.
- [Case studies](https://arunvithyasegar.in/case-studies/) — incubation operations, company discovery and programme evidence.
- [Founder resources](https://arunvithyasegar.in/startup-ecosystem/founder-resources/) — searchable strategic learning materials, practical exercises, AI skill tree and news insights.
- [Startup ecosystem](https://arunvithyasegar.in/startup-ecosystem/) — India and Tamil Nadu ecosystem resources, incubator comparison and founder guides.
- [Writing](https://arunvithyasegar.in/writing/) — published articles, topic hubs and learning collections.
- [Expertise](https://arunvithyasegar.in/services/) — working frameworks for strategy, funding preparation, measurement and operations.
- [Résumé](https://arunvithyasegar.in/resume/) — education, experience and technical skills.
- [Public sources and AI agents](https://arunvithyasegar.in/agents/) — structured, read-only portfolio information and citation guidance.
- [Contact](https://arunvithyasegar.in/contact/) — professional enquiries.

### Selected case studies

- [Incubation application tracking](https://arunvithyasegar.in/case-studies/startup-kpi-dashboard/) — reporting workflows with owners, next actions and a 30-day application SLA target.
- [Company intelligence](https://arunvithyasegar.in/case-studies/mca-startup-intelligence/) — Python-supported discovery, prioritisation fields and records organised across 309 sector folders.
- [Programme impact reporting](https://arunvithyasegar.in/case-studies/programme-impact-reporting/) — ETM 2026 reporting and structured NIRF information collection, separating evidence from potential opportunities.

### Public research projects

- [India's electrical machinery exports](https://arunvithyasegar.in/projects/un-trade/) — UN Comtrade HS 85 data as a starting point for country-level export analysis.
- [News sentiment analysis](https://arunvithyasegar.in/projects/news-sentiment/) — exploratory headline sentiment and limitations of automated classification.

Case studies document the actual scope and status of work. Private employer records, confidential applications and committee materials are not published. A target or proposed improvement is not a measured outcome; historical notebook examples are not live forecasts.

## Founder learning library

The resource library is organised around decisions founders need to make, rather than a long undifferentiated list of links.

- **Idea and customer validation:** identify a specific problem, interview potential customers and define evidence for a useful experiment.
- **Co-founders and product:** clarify responsibilities, discover customer needs, and test a minimum viable product.
- **Go-to-market and growth:** choose customer segments, test distribution and understand retention.
- **Capital and pitch preparation:** frame a fundraising ask, evaluate assumptions and build an evidence-led pitch.
- **Operations and measurement:** design startup KPIs, ARR reporting and board-ready dashboards.
- **Incubation:** compare programmes, prepare an application and connect a pilot to a purchase decision.
- **Technology and AI:** follow curated original learning sources and the interactive AI skill tree.

The [interactive YC Startup School course](https://arunvithyasegar.in/writing/yc-startup-school-notes/) includes lecture navigation and progress tracking. The library also links to Stanford CS183F and other original sources; it does not claim ownership of third-party learning materials.

The site's seven writing topic hubs connect relevant articles, case studies and practical guides. Explore [startup incubation in India](https://arunvithyasegar.in/writing/topics/startup-incubation-india/), [Tamil Nadu startup networks](https://arunvithyasegar.in/writing/topics/tamil-nadu/) and [founder templates](https://arunvithyasegar.in/writing/topics/founder-resources/).

## Technology stack

- **Next.js 16 App Router and React 19:** statically generated pages and focused client-side interactions.
- **TypeScript:** typed data models, components and shared utilities.
- **Tailwind CSS 4 and modular CSS:** responsive layouts with semantic design tokens, themes and accessible navigation.
- **Three.js:** build-time generation of the landing orbital artwork as an SVG; no Three.js runtime is shipped to readers.
- **Markdown and YAML frontmatter:** locally authored writing, with external published articles represented in structured data.
- **Vitest, Testing Library and Biome:** tests, linting and formatting; Prettier also checks Markdown and CSS.
- **GitHub Actions, GitHub Pages and Cloudflare Workers:** build, security and static deployment automation.

The exact supported runtime and dependency versions are maintained in [package.json](package.json), [package-lock.json](package-lock.json) and [.nvmrc](.nvmrc).

## Architecture

```text
  Profile data / Markdown articles / Public assets
                         |
                         v
      Next.js App Router + React + TypeScript
                         |
                npm run build
                         |
                         v
                  out/ static export
                  /                \
       GitHub Pages           Cloudflare Workers
                  \                /
                  arunvithyasegar.in

   Hacker News API -> scheduled GitHub Action
                         |
                 validate and dedupe
                         |
                         v
      news-data branch: data/hacker-news.json
                         |
             browser reads public snapshot
                         |
                         v
                  Founder resources
```

The two paths are independent. Content or code changes go through the main branch and deployment process; news-only updates go to the dedicated data branch. A news refresh does not need to rebuild the entire site. The browser receives a public snapshot, not GitHub write credentials.

## Repository structure

```text
.
├── app/                         # Next.js routes, layouts and metadata
│   └── styles/                  # Modular CSS and design tokens
├── src/
│   ├── components/              # Home, founder, writing and reusable UI
│   ├── data/                    # Profile, projects, routes and resources
│   ├── hooks/                   # React interaction helpers
│   └── lib/                     # Metadata, schema, content and utilities
├── content/writing/             # Markdown articles and frontmatter
├── public/                      # Images, generated share cards and files
├── scripts/                     # Build verification, asset and data tools
│   ├── refresh-hacker-news.mjs  # Public news collector
│   ├── verify-export.mjs        # Static HTML and routing checks
│   ├── verify-agent-export.mjs  # Machine-readable portfolio checks
│   └── budget.json              # Static export performance budgets
├── docs/                        # Deployment and maintenance references
├── .github/workflows/           # CI, security scanning and news refresh
├── next.config.mjs              # Static export configuration
├── wrangler.jsonc               # Cloudflare static asset configuration
├── AGENTS.md                    # Repository engineering conventions
└── README.md
```

The build output, `out/`, is generated rather than maintained by hand. The news file lives on `news-data`, not as an evolving database on `main`.

## Get started

### Prerequisites

- Git and npm.
- Node.js 26, as selected in `.nvmrc`. Other supported versions are listed in the package engines field.
- Internet access for npm installation and public data used during some build and asset-generation tasks.

```bash
git clone https://github.com/arunvithyasegar/arunvithyasegar.github.io.git
cd arunvithyasegar.github.io

# If nvm is installed:
nvm install
nvm use

npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Development uses Turbopack; production uses webpack for the verified static export.

### Build and validate

```bash
npm run lint
npm run format:check
npm run type-check
npm test
npm run build
npm run verify-export
node scripts/seo-check.js
node scripts/verify-live.mjs --export-only
npm run measure-export
npm run check:cloudflare
```

The production build writes static assets, HTML and metadata to `out/`. Do not deploy `.next/` or run a server-only Next.js feature against the static host.

### Useful commands

- `npm run format` — format source, Markdown and CSS.
- `npm run test:watch` — watch unit tests while editing.
- `npm run test:coverage` — generate test coverage.
- `npm run analyze` — inspect the production JavaScript bundles.
- `npm run og` and `npm run og:check` — regenerate and validate social cards.
- `npm run icons` — regenerate site icons.
- `npm run landing:orbit` — regenerate the landing artwork.
- `npm run preview:cloudflare` — serve the built export locally at [http://localhost:8787](http://localhost:8787).

## Content maintenance

| Area                                        | Source                                                                                                   |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Identity, role, location and public contact | [src/data/profile.json](src/data/profile.json)                                                           |
| Navigation and route inventory              | [src/data/routes.ts](src/data/routes.ts)                                                                 |
| Case studies and project data               | [src/data/caseStudies.ts](src/data/caseStudies.ts), [src/data/projects.ts](src/data/projects.ts)         |
| Career and education                        | [src/data/resume/](src/data/resume/)                                                                     |
| Editorial articles                          | [content/writing/](content/writing/)                                                                     |
| Topic hubs and founder library              | [src/data/topics.ts](src/data/topics.ts), [src/data/founder-resources.ts](src/data/founder-resources.ts) |
| Metadata and canonical origin               | [src/lib/utils.ts](src/lib/utils.ts), [src/lib/metadata.ts](src/lib/metadata.ts)                         |
| JSON-LD entity relationships                | [src/lib/schema.ts](src/lib/schema.ts)                                                                   |
| Design and responsive layout                | [app/styles/](app/styles/)                                                                               |

When publishing an article, follow existing frontmatter, use descriptive alt text, retain a stable slug, and confirm the resulting page appears in the writing archive, RSS and sitemap. Production excludes unpublished drafts. External article links can be added in `src/data/writing.ts`.

Update public experience and identity in the shared data sources, not in isolated copies that can diverge. Preserve the evidence and status of each case study.

## Automated Hacker News insights

[Open the live news section](https://arunvithyasegar.in/startup-ecosystem/founder-resources/#hacker-news-insights) · [View current JSON](https://github.com/arunvithyasegar/arunvithyasegar.github.io/blob/news-data/data/hacker-news.json)

The news feature uses the [official Hacker News API](https://github.com/HackerNews/API) to discover relevant public discussions without scraping full articles or comments.

1. The [Refresh Hacker News workflow](.github/workflows/news-refresh.yml) is scheduled at minute 17 of each UTC hour. GitHub may delay cron execution.
2. A read-only job collects up to 12 IDs per Top, Show and Ask feed, validates story metadata and deduplicates IDs.
3. The rolling archive retains up to 300 records within the previous 14 days. The collector and publisher also impose bounded payload limits, well below the 100 MB storage ceiling intended for the current snapshot.
4. A separate write-scoped job commits a successful snapshot to `news-data:data/hacker-news.json`. A failed refresh leaves the previous successful file intact.
5. The founder library reads the public JSON and displays six available stories per feed, a recent archive and the actual retrieval timestamp. Shareable previews use the existing founder-resources route with `?hn=<story-id>`.

Only public metadata, such as an ID, title, score, discussion count, source URL and dates, is stored. Engagement is a signal for further research, not an investment recommendation. The snapshot is deliberately small; Git history may grow separately as successful snapshots accumulate. It must not be treated as an unlimited database.

No new repository, SQL instance, paid database or API key is required. Hosting and scheduled execution remain subject to provider quotas and changes.

### Manual maintenance

- Run `node scripts/refresh-hacker-news.mjs` locally to inspect generated JSON; this alone does not publish it.
- To refresh the live data, open the workflow in GitHub Actions and use **Run workflow** on `main`.
- Verify that both collection and publication succeed, check the snapshot byte size and timestamp, and confirm the live library reflects it.
- If a run fails, inspect its logs and preserve the last valid snapshot. Do not force-push the data branch to compensate.

See [Hacker News maintenance notes](docs/hacker-news.md) for the detailed pipeline.

## Search, discoverability and public data

The site uses one canonical origin, `https://arunvithyasegar.in`, consistent across page metadata, sitemap, RSS and structured data. HTML is statically rendered for crawlers and readers. The shared schema builders describe the same Person and WebSite entities across pages; a page-specific graph supplies additional context.

SEO work focuses on accurate identity, genuine experience, India and Tamil Nadu startup incubation, founders' resources, and strong internal links. The goal is improved discoverability, not a promise of a particular Google or Bing rank.

Public outputs:

- [Sitemap](https://arunvithyasegar.in/sitemap.xml) and [robots.txt](https://arunvithyasegar.in/robots.txt).
- [RSS feed](https://arunvithyasegar.in/feed.xml).
- [Structured portfolio](https://arunvithyasegar.in/portfolio.json) and [JSON résumé](https://arunvithyasegar.in/resume.json).
- [LLM index](https://arunvithyasegar.in/llms.txt) and [full portfolio text](https://arunvithyasegar.in/llms-full.txt).

These are public read-only files, not an AI agent execution service or private data API. Cite the original page and preserve its stated limitations.

Search Console and Bing verification variables, when needed, are configured in the appropriate build environment. Submit the sitemap, monitor search impressions and indexing, and compare equivalent time periods before making further changes. See [SEO measurement](docs/seo-measurement.md).

## Deployment

### GitHub Pages

The [CI workflow](.github/workflows/node.js.yml) installs locked dependencies, validates code and builds across operating systems. The tested Linux deployment candidate is uploaded as a uniquely identified artifact and published through GitHub Pages on `main`. Configure Pages to use GitHub Actions and the intended custom domain.

### Cloudflare Workers

The same export is served as static assets using [wrangler.jsonc](wrangler.jsonc):

- Production branch: `main`.
- Build command: `npm run build`.
- Deploy command: `npm run deploy:cloudflare`.
- Asset directory: `./out`.
- Canonical directory URLs have trailing slashes; unknown routes serve a true 404.
- Preview deployment uses the tracked preview configuration.

```bash
npm run build
npm run verify-export
npm run check:cloudflare
npm run preview:cloudflare
```

The dry run and local preview do not publish anything. Use the connected Workers Builds project for production publishing. Keep the verified static export configuration; do not auto-migrate to OpenNext or an SSR server. The data-only file is excluded from Cloudflare's build watch path.

A successful GitHub Pages job is not proof that Cloudflare or DNS is healthy. After a merge, verify the actual public hostname, representative nested pages, file routes, genuine 404 behaviour and sitemap. See [Cloudflare deployment](docs/cloudflare-deployment.md).

## Optional build configuration

The site works without application API secrets. These optional public build variables are read by the deployment workflow:

- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — Search Console meta verification.
- `NEXT_PUBLIC_BING_SITE_VERIFICATION` — Bing meta verification.
- `NEXT_PUBLIC_SUBSTACK_URL` — newsletter publication URL.
- `NEXT_PUBLIC_NEWSLETTER_ACTION_URL` and `NEXT_PUBLIC_NEWSLETTER_EMAIL_FIELD` — newsletter form integration when configured.

Google Tag Manager is mounted through the root layout. Configure GA4 and consent-aware tracking within the owner's container, and verify page views and action events in the actual Analytics account. Do not duplicate the Google tag. The site does not establish that an analytics account is receiving data merely by loading the container.

See [Analytics and Substack](docs/analytics-and-substack.md). Never store authentication tokens, private API keys or account credentials in the public repository or `NEXT_PUBLIC_*` variables.

## Quality, performance and security

- **CI:** type checking, linting, formatting, unit tests, coverage and four build matrix legs. The deployment candidate must pass the entire pipeline.
- **Export integrity:** canonical URLs, internal links, fragments, images, metadata, sitemap, RSS, structured public outputs and draft isolation are checked against the generated export.
- **Performance:** budgets in [scripts/budget.json](scripts/budget.json) bound JavaScript, CSS, fonts, individual assets, route bootstrap files and distinct inline SVG. These are maintained constraints with documented headroom, not claimed visitor speed measurements.
- **Accessibility:** semantic HTML, responsive layouts, keyboard navigation, skip links, theme controls and descriptive image text should remain intact when changing the UI.
- **Code scanning:** [CodeQL](.github/workflows/codeql.yml) scans Actions and JavaScript/TypeScript, and enables Python analysis when tracked Python sources exist.
- **Workflow permissions:** pinned Actions, read-only checkout/build jobs, isolated deployment permissions and a dedicated bounded news publication job.

Do not weaken a failing check to ship a cosmetic or content change. Investigate the underlying cause. For legitimate security concerns about this fork, contact [hi@arunvithyasegar.in](mailto:hi@arunvithyasegar.in) privately, without posting exploit details or credentials in public issues.

## Contributing and maintenance workflow

1. Read [AGENTS.md](AGENTS.md) and the relevant documentation.
2. Create a topic branch from the current `main`.
3. Make focused, reviewable changes, keeping private data and secrets out.
4. Run the relevant checks, then the full validation suite before merging.
5. Open a pull request with a clear description and evidence of validation.
6. Wait for CI, CodeQL and required reviews. Preview the change before publishing.
7. Verify the live deployment after merge; keep documentation aligned with the actual implementation.

### Adapt it with a coding agent

If you fork this repository for your own portfolio, start with the following request:

```text
Read AGENTS.md and docs/adapting-guide.md. On a topic branch, update the
portfolio with my verified identity, projects, writing, portrait and public
contact details. Set the intended canonical domain and remove account-specific
integrations that I do not own. Preserve accessibility, static export, routes,
draft isolation, validation checks and original license attribution. Run the
full checks and report anything requiring account-side setup or approval.
```

Use the [adaptation guide](docs/adapting-guide.md) for a detailed reference map and deployment instructions.

## Further documentation

- [Content and hosting notes](docs/content-and-hosting.md)
- [Cloudflare deployment and troubleshooting](docs/cloudflare-deployment.md)
- [Hacker News data workflow](docs/hacker-news.md)
- [SEO measurement and release checks](docs/seo-measurement.md)
- [Analytics and newsletter integration](docs/analytics-and-substack.md)
- [Adapting the site](docs/adapting-guide.md)

## License and attribution

Built from [Michael D’Angelo’s personal-site](https://github.com/mldangelo/personal-site), retaining the original [MIT License](LICENSE) and attribution. Third-party resources and datasets remain subject to their respective source terms. The open-source code license does not imply permission to publish confidential employer material or third-party copyrighted content.

## Contact

**Arun Vithyasegar** · Chennai, India

[Website](https://arunvithyasegar.in/) · [LinkedIn](https://linkedin.com/in/varun7582) · [GitHub](https://github.com/arunvithyasegar) · [Email](mailto:hi@arunvithyasegar.in)
