# Design Goals

These principles guide changes to the site.

## Easy to fork

A new contributor should be able to clone the repository, start the site, and
find the main content without learning the internals of Next.js. Fork-specific
settings should be documented, searchable, and kept in as few places as
practical.

## Fast by default

The production site is a static export, so routes must remain statically
renderable. Keep client-side JavaScript and third-party code modest. Measure
performance before adding complexity intended to improve it.

## Easy to change

- Keep components and data files focused.
- Put similar features in similar places.
- Prefer readable code over clever abstractions.
- Automate formatting and routine checks.
- Remove dead code and stale documentation.
- Add a dependency when it is maintained and clearly cheaper than owning the
  equivalent code.

## Stable for forks

Prefer mature tools, explicit types, and repeatable builds. Test published
content, metadata, accessibility-sensitive behavior, and static deployment.
When a change affects fork configuration or public routes, document the
migration.

## Visual design

The portfolio uses warm paper, ink and cobalt accents in light mode, with
charcoal surfaces and copper accents in dark mode. Respect the visitor’s theme
choice and system preference. Shared tokens align typography, navigation,
social cards, browser chrome and controls.

The homepage is an editorial introduction rather than a landing-page effects
demo. A concise identity statement and real portrait introduce the author;
resume and work actions remain immediately visible. A short jump-link row
leads to professional case studies, public data projects, writing and startup
resources. The primary case study has an explanatory workflow and clearly
labelled scope, while two supporting studies offer quick ways to explore.
Homepage research cards lead with the decision, evidence and limitations,
not chart screenshots. Saved notebook figures, methodology, dashboard and
source links remain available on the work index and project detail pages. Writing previews lead directly to full
articles and models. A compact personal background and contact panel end the
page without a second decorative hero.

The work index uses progressive disclosure: summaries and public evidence links
are visible, while methodology, workflow details and limitations are available
in native expandable sections. Case-study and project detail pages have clear
return routes and links to another relevant example. No content or public URL
is removed. Navigation retains Work, Writing, About, Resume and Contact;
Expertise remains accessible from the homepage, mobile menu and footer.

Use the same accessible reading surfaces in either theme, preserve responsive
navigation, keep controls keyboard reachable, and avoid gratuitous motion.
The live age clock remains on Stats, not the homepage. No engagement metrics
or client outcomes are invented; evaluate actual traffic and exploration
through the existing analytics integration after deployment.

The implementation lives in `src/components/Home/`, `src/components/Template/Hero.tsx`,
and `app/styles/pages/home.css` with shared theme tokens.

## References

- [Thinking in React](https://react.dev/learn/thinking-in-react)
- [Rules of React](https://react.dev/reference/rules)

## Stats and freshness

The Stats page separates live age from deployment snapshots and profile facts.
Its age starts live, with a local pause/resume button that freezes the reading
until resumed. Work counts derive from shared projects and writing and link to
the evidence. Current role and start date come from the same career data used
by the résumé and Person markup. Recent activity uses actual publication dates.

GitHub counts are fetched at build time and marked with a snapshot timestamp.
Unavailable values are labelled explicitly; a genuine zero remains zero. The
source-code count stays under the hood. No traffic, subscribers, revenue, or
unverified impact metrics are invented. Text facts use a responsive definition
list; numeric tables have bounded columns and wrap at every viewport width.
