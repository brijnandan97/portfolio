# Sitemap Audit — brijsingla.dev
Date: 2026-12-24

## Structure

| Check | Result |
|---|---|
| Valid XML | PASS |
| Encoding declared (UTF-8) | PASS |
| Namespace correct | PASS |
| Single flat urlset (no index) | PASS — appropriate for 13 URLs |
| URL count (13) well under 50,000 | PASS |
| Estimated file size well under 50 MB | PASS |
| Duplicate URLs | PASS — none found |
| Invalid `<loc>` values | PASS — none found |

## Deprecated Tags (Google ignores both)

| Tag | Present | Action |
|---|---|---|
| `<priority>` | YES — all 13 URLs | Remove |
| `<changefreq>` | YES — all 13 URLs | Remove |

Both tags have been ignored by Google since ~2023. Remove them to reduce file size and avoid false expectations.

## lastmod Accuracy

- 6 core pages (/, /about, /services, /projects, /experience, /contact, /blog, /free-guide) all carry `2026-12-24T12:51:18.090Z` — today's build timestamp.
- 5 blog posts carry real publish dates (2024-10-05 to 2024-12-15).

**Finding (Medium):** The 8 non-blog pages all share an identical, server-generated build timestamp rather than the date of their last meaningful content change. Google treats identical lastmod values across a site as a signal that the publisher does not maintain accurate dates, reducing crawl prioritisation. Each page should carry the date its content last changed significantly.

## Coverage vs Crawl

Crawl reached 6 pages (the 6 nav-linked routes). The 7 uncrawled sitemap URLs are confirmed orphans — no internal links point to them.

| URL | In sitemap | Crawled | Note |
|---|---|---|---|
| / | YES | YES | — |
| /about | YES | YES | — |
| /services | YES | YES | — |
| /projects | YES | YES | — |
| /experience | YES | YES | — |
| /contact | YES | YES | — |
| /blog | YES | NO | Orphan — not linked from nav |
| /free-guide | YES | NO | Orphan — not linked from nav |
| /blog/why-nextjs-best-framework-2024 | YES | NO | Orphan |
| /blog/react-performance-optimization-tips | YES | NO | Orphan |
| /blog/hire-freelance-developer-vs-agency | YES | NO | Orphan |
| /blog/web-app-performance-checklist | YES | NO | Orphan |
| /blog/choosing-right-tech-stack-startup | YES | NO | Orphan |

**Finding (High):** 7 URLs are orphaned — reachable only via sitemap, not through any internal link. The crawl confirmed `orphans_verified: true`. Googlebot discovers these via sitemap but PageRank cannot flow to them. Add /blog and /free-guide to the site navigation; ensure each blog post is linked from /blog.

## Missing URLs

No pages found in the crawl are absent from the sitemap. Coverage is complete for all 13 known routes.

## Summary of Actions

| Priority | Action |
|---|---|
| High | Link /blog and /free-guide from navigation; link each blog post from /blog index |
| Medium | Replace build-time lastmod on static pages with real last-changed dates |
| Info | Remove all `<priority>` and `<changefreq>` tags |
