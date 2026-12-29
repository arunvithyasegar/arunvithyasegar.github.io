# Arun Vithyasegar

I’m a Senior Associate in Incubation at **Anna Incubator (AIC–Anna University Incubation Foundation)** in Chennai, India. I build workflows and dashboards that help incubation teams review startup applications, track follow-ups with founders, and report on programme outcomes.

[Portfolio](https://arunvithyasegar.in/) · [Projects](https://arunvithyasegar.in/projects/) · [Writing](https://arunvithyasegar.in/writing/) · [Résumé](https://arunvithyasegar.in/resume/) · [LinkedIn](https://linkedin.com/in/varun7582)

## Selected case studies

- [Incubation pipeline dashboard](https://arunvithyasegar.in/case-studies/startup-kpi-dashboard/) — Which applications need review, and which founders need a follow-up?
- [Company discovery with Python](https://arunvithyasegar.in/case-studies/mca-startup-intelligence/) — How can company registration data help identify startups?
- [Programme impact reporting](https://arunvithyasegar.in/case-studies/programme-impact-reporting/) — How can incubation teams show what changed for founders?

## Selected writing

- [ARR and KPI dashboards for board reporting](https://arunvithyasegar.in/writing/a-board-ready-arr-and-kpi-dashboard/)
- [Investment and impact assessment: a practical framework](https://arunvithyasegar.in/writing/investment-and-impact-assessment-framework/)
- [A pitch deck is a chain of evidence](https://arunvithyasegar.in/writing/a-pitch-deck-is-a-chain-of-evidence/)

## Development

This repository powers [arunvithyasegar.in](https://arunvithyasegar.in/), a static Next.js site. Use a supported Node version from `.nvmrc` / `package.json`.

```sh
npm ci
npm run dev
npm run lint
npm run type-check
npm test
npm run build
npm run verify-export
```

Content lives in `src/data/`, with articles in `content/writing/`. Update profile, contact details, résumé, and structured data together. See [content and hosting notes](docs/content-and-hosting.md).

## Deployment

The GitHub Actions workflow deploys the static export to GitHub Pages. `public/CNAME`, `package.json` homepage, and `src/lib/utils.ts` must agree on the production domain. Google Tag Manager container `GTM-K8J34B3G` loads site-wide. Manage GA4 tags inside that container. See [analytics notes](docs/analytics-and-substack.md).

### Cloudflare Workers

Cloudflare can serve the same static `out/` export. The tracked `wrangler.jsonc`
prevents Next.js/OpenNext auto-migration. In Workers Builds use `npm run build`
as the build command and `npm run deploy:cloudflare` as the deploy command.
Wrangler is pinned in the lockfile. See [Cloudflare deployment](docs/cloudflare-deployment.md)
for setup, local verification, and troubleshooting.

## Attribution

Built from [Michael D’Angelo’s personal-site](https://github.com/mldangelo/personal-site) under the [MIT license](LICENSE).
