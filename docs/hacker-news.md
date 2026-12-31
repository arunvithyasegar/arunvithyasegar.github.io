# Hacker News insights

The founder library reads one public JSON snapshot from the existing repository's
`news-data` branch. It does not query Hacker News per visitor or require a
database, a new repository, a runtime Worker, or a paid service.

The scheduled `Refresh Hacker News` workflow runs hourly at minute 17 UTC and
can be dispatched manually from the default branch. A read-only job imports
the first 12 IDs in each of Top, Show and Ask HN, deduplicates IDs, excludes
dead/deleted/non-story records and retains up to 300 records from the previous
14 days, newest first. The oldest non-feed records are pruned first if the
serialized JSON would exceed 500 KB (well below the 100 MB ceiling). The
publisher independently rejects oversized snapshots. Each feed shows six
available entries in source order. A separate
write-scoped job uses a pinned GitHub action to update only
`news-data:data/hacker-news.json`; failed imports preserve the previous
snapshot. Commit history preserves earlier snapshots; the cap applies to the
current news JSON, not total Git history. The Cloudflare preview
build watch path excludes exactly `data/hacker-news.json`, so data-only
commits do not require rebuilding the portfolio.

The website displays the actual retrieval time, reports an unavailable or
delayed snapshot, and provides shareable preview links using `?hn=<id>` on the
existing founder resources route. Older stories outside the bounded archive
retain their Hacker News discussion link. The preview includes public metadata,
the source article link if safe, and a general founder research question. No
article or comment text is scraped, reproduced or generated.

Official API: <https://github.com/HackerNews/API>.
