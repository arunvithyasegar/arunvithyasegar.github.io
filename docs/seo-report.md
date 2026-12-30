# Search improvements for arunvithyasegar.in

The seo-improvements branch preserves every public URL and adds seven directories under Writing. No redirect changes, new dependencies, navigation menu edits, contact changes or PDF changes. The comparison below uses the original audit baseline. The subsequent integration includes the live AI skill tree on Founder Resources.

## What changed

1. [Baseline audit](seo-audit.md) records the export at a1bf771, including page outlines and link counts.
2. Search snippets now use route-specific titles and descriptions. The home title retains the branded name first. Shared cards still use the existing social artwork. The Indian English locale now applies to the document, Open Graph and page graphs. There is one language version, so no alternate-language links were added.
3. The sitemap reads Git timestamps for page files, notes and shared datasets. The CI build fetches full history. The existing robots file already points at the sitemap. Person and WebSite data remain shared across routes. Article markup covers all four cases and BlogPosting dates track Markdown history. All inner content pages have visible and structured breadcrumbs.
4. [Writing](https://arunvithyasegar.in/writing/) serves as the directory. Each new page links to notes, cases, an existing resource and Contact. Each Markdown note links to three related notes ordered by shared topics. Case and project detail pages link back to notes. The standalone calculator also links to three notes and idea validation.
5. [Ten editorial briefs](content-briefs.md) stay unpublished. [Measurement instructions](seo-measurement.md) cover search verification, organic landing pages, existing Tag Manager events and the export check.

## Integration review

The Founder Resources search title and description now mention the interactive AI skill tree. The sitemap considers changes to its exercise content. GitHub builds run the SEO checker on each export, including checks for duplicate snippets, language, breadcrumbs and article types.

The apex served the Google ownership file with the expected content. No Google or Bing verification meta tag appeared on the live homepage during review. Only the account dashboards can confirm current access. Cloudflare hosts the authoritative DNS. The www hostname still returned 522.

## New routes

- `/writing/topics/board-dashboards/`
- `/writing/topics/founder-resources/`
- `/writing/topics/idea-validation/`
- `/writing/topics/impact-assessment/`
- `/writing/topics/investment-assessment/`
- `/writing/topics/startup-incubation-india/`
- `/writing/topics/tamil-nadu/`

## Export comparison

Counts apply to indexable HTML documents. Image counts are occurrences. The one eager image is the home portrait. A short page is a review signal, not a quality score. Seven short directories entered the inventory and four older pages crossed 200 words.

| Check                                | Before | After |
| ------------------------------------ | -----: | ----: |
| Content pages                        |     31 |    38 |
| Sitemap entries without dates        |     27 |     0 |
| Case studies without Article         |      4 |     0 |
| Content pages without en-IN language |     30 |     0 |
| Home font preloads                   |      3 |     2 |
| Images over 200 KiB in public/images |      0 |     0 |
| Broken local fragments               |      0 |     0 |
| Ambiguous Read more or Explore links |      0 |     0 |
| Missing title                        |      0 |     0 |
| Missing description                  |      0 |     0 |
| Title outside 50–60                  |     21 |     0 |
| Description outside 140–160          |     27 |     0 |
| Missing canonical                    |      0 |     0 |
| H1 count other than one              |      0 |     0 |
| Skipped heading level                |      0 |     0 |
| Under 200 words                      |      8 |    11 |
| No other content page links in       |      0 |     0 |
| Beyond three clicks                  |      0 |     0 |
| Missing JSON-LD                      |      1 |     0 |
| Missing inner breadcrumb             |      8 |     0 |
| Missing social image                 |      0 |     0 |
| Missing alt                          |      0 |     0 |
| Missing dimensions                   |      0 |     0 |
| Non-lazy images                      |      1 |     1 |
| Broken local paths                   |      0 |     0 |
| Duplicate title                      |      0 |     0 |
| Duplicate description                |      0 |     0 |

## Validation and remaining risks

- The full run passed 751 tests and flagged the old no-dates sitemap expectation. After updating that expectation, all four focused sitemap and event tests passed. A deliberately malformed fixture confirmed the checker rejects missing metadata, duplicate H1s and invalid JSON-LD.

- Production build, lint, TypeScript, SEO checker, export verification, offline smoke tests and all six byte budgets passed. Offline checks covered 38 pages, seven legacy redirects, 13 file routes and 404 handling. Exported HTML confirmed all hub links, three related notes per article, breadcrumbs and the en-IN language. The optional GitHub counts request failed in this environment. The existing stats fallback handled it.
- The largest route bootstrap totals 1,007,202 uncompressed bytes. Framework bundles load asynchronously. Two critical variable fonts preload. The theme initializer and initial styles still block paint. Run mobile Lighthouse on home, a topic and a note after deployment. No field metrics or ranking gains were measured.
- Git timestamps reflect source commits. Records sharing a data file may move together. Shallow builds omit uncertain dates or use the note publication date. Confirm full history in the production builder. Keep topic mappings up to date when publishing notes.
- Review the short commodity research summary, case index, Contact, Stats and seven hubs against visitor tasks. Preserve concise answers. Add evidence only when available.
- The www hostname returned HTTP 522. DNS and hosting settings were left unchanged.

## Owner checklist

1. Review the branch and default /og.png and writing cards. Approve imagery before release. Merge through a pull request when ready.
2. Check the active host, DNS records and TLS for www and apex. Configure a permanent www redirect to the HTTPS apex preserving path and query. Confirm the apex, slash variants and a real missing route after deployment.
3. Verify Google Search Console and Bing ownership, submit the sitemap and inspect sample URLs. Test structured data with external validators. Follow [measurement setup](seo-measurement.md) to review consent and map the four events in GTM Preview before publishing tags.
4. Compare the next 28 days with the baseline. Review enquiries alongside click signals.

## Files changed

- `.github/workflows/node.js.yml`
- `app/__tests__/page-metadata.test.ts`
- `app/__tests__/sitemap.test.ts`
- `app/about/page.tsx`
- `app/agents/page.tsx`
- `app/case-studies/[slug]/page.tsx`
- `app/case-studies/page.tsx`
- `app/contact/page.tsx`
- `app/fonts.ts`
- `app/hire/page.tsx`
- `app/layout.tsx`
- `app/projects/[slug]/page.tsx`
- `app/projects/page.tsx`
- `app/resume/page.tsx`
- `app/services/[slug]/page.tsx`
- `app/services/page.tsx`
- `app/sitemap.ts`
- `app/speaking/page.tsx`
- `app/startup-ecosystem/founder-resources/page.tsx`
- `app/startup-ecosystem/india-incubator-checklist/page.tsx`
- `app/startup-ecosystem/page.tsx`
- `app/startup-ecosystem/pilot-to-purchase/page.tsx`
- `app/stats/page.tsx`
- `app/writing/[slug]/page.tsx`
- `app/writing/page.tsx`
- `app/writing/topics/[slug]/page.tsx`
- `docs/content-briefs.md`
- `docs/seo-audit.md`
- `docs/seo-measurement.md`
- `docs/seo-report.md`
- `public/perspectives/creator-economics/index.html`
- `scripts/seo-check.js`
- `src/components/Home/ProjectPreview.tsx`
- `src/components/Projects/ResearchProjects.tsx`
- `src/components/Schema/index.tsx`
- `src/components/Template/PageWrapper.tsx`
- `src/components/Template/SiteAnalytics.tsx`
- `src/components/Writing/TopicLinks.tsx`
- `src/components/__tests__/Template/SiteAnalytics.test.tsx`
- `src/data/search.ts`
- `src/data/topics.ts`
- `src/lib/metadata.ts`
- `src/lib/modified.ts`
- `src/lib/schema.ts`
- `src/lib/utils.ts`
