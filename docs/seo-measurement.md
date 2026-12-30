# Measuring discovery and enquiries

## Verify the production host

1. Add the Domain property arunvithyasegar.in in Google Search Console. Copy its TXT record to the DNS provider and verify after propagation. Keep the record. For the URL-prefix property https://arunvithyasegar.in/ check whether Google offers the existing HTML verification file for your account. For tag verification set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION to the supplied content value in the production build environment. The existing Google verification file does not confirm current access.
2. In Bing Webmaster Tools, import the verified Search Console property or add the HTTPS site, then verify the supplied DNS CNAME or msvalidate.01 meta value. The layout reads NEXT_PUBLIC_BING_SITE_VERIFICATION for the Bing tag. Set these values in the builder that serves the live domain. The GitHub workflow reads repository variables and Cloudflare Workers Builds uses its own build settings.
3. Submit https://arunvithyasegar.in/sitemap.xml to both after release. Inspect home, a hub, a note and a case. Compare rendered HTML, selected canonical, HTTP status and index coverage. Inspect both mobile and desktop.

## Weekly review

Save a pre-release 28-day baseline and annotate the deployment date. Compare equivalent periods by India, device and landing page. Monitor impressions, clicks, CTR and average position separately for brand and topic searches. Check crawl and indexing issues before changing snippets.

| Query group                                            | Landing pages                                                                                                          |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| Arun Vithyasegar, Arun Vithyasegar Chennai             | /, /about/, /resume/, /hire/                                                                                           |
| startup incubation India, Tamil Nadu startup ecosystem | /writing/topics/startup-incubation-india/, /writing/topics/tamil-nadu/, /startup-ecosystem/india-incubator-checklist/  |
| ARR dashboard for boards, startup KPI dashboard        | /writing/topics/board-dashboards/, /writing/a-board-ready-arr-and-kpi-dashboard/, /case-studies/startup-kpi-dashboard/ |
| investment assessment, programme impact assessment     | /writing/topics/investment-assessment/, /writing/topics/impact-assessment/, /case-studies/programme-impact-reporting/  |
| idea validation checklist, founder resources India     | /writing/topics/idea-validation/, /writing/topics/founder-resources/, /startup-ecosystem/founder-resources/            |

## Existing Google Tag Manager container

SiteAnalytics sends only the event name to the data layer. In GTM Preview check one event per action, including client navigation and back navigation. Use a Custom Event trigger matching the four names below and a GA4 Event tag using the built-in Event variable and existing Google tag. Check consent settings, automatic outbound and file tracking, and duplicate tags before publishing. Confirm in DebugView. Exclude query strings and message text from custom parameters.

| Event             | Interpretation                                               |
| ----------------- | ------------------------------------------------------------ |
| email_click       | A mail link was activated. Delivery is unknown.              |
| resume_download   | The résumé PDF link was clicked. Completion is unknown.      |
| linkedin_click    | A LinkedIn link was activated.                               |
| contact_page_view | A visit entered /contact/ directly or via client navigation. |

Segment by organic landing page. Compare sessions with an email click against organic sessions. Record confirmed enquiries separately by founder, incubator or recruiter when known. Avoid counting page views as enquiries.

## Release check

Run `npm ci`, `npm run build`, `node scripts/seo-check.js` and `node scripts/verify-export.mjs` with full Git history. The SEO check parses static HTML including the standalone article and compares it with the sitemap. Error pages have no canonical, legacy noindex redirects require only a title and canonical, and the Google token file is outside the content inventory. Validate representative graphs with Schema.org Validator and Article markup with Google Rich Results Test.
