# Schema.org Audit — brijsingla.dev
Date: 2026-12-24

---

## 1. Detection

The site uses Next.js. The JSON-LD is injected via `self.__next_s` push (client-side), so the static crawler reported `schema_types: []` on every page. The block is present post-render. Only the homepage carries any structured data.

**Existing block — homepage only**

| Property | Value |
|---|---|
| @type | ProfessionalService |
| @context | https://schema.org (correct) |
| name | Brij Singla · Web Development Consultancy |
| url | https://brijsingla.dev |
| telephone | +91-7018289620 |
| email | brijnandan9711@gmail.com |
| address.addressLocality | Dubai |
| address.addressCountry | AE |
| sameAs | LinkedIn, Instagram, GitHub |
| founder | nested Person (name, jobTitle, knowsAbout) |
| serviceType | 6 entries |
| areaServed | Worldwide |
| priceRange | $$ |

---

## 2. Validation

| Check | Result | Notes |
|---|---|---|
| @context is https:// | PASS | |
| @type valid | PASS | ProfessionalService is a LocalBusiness subtype, Google-eligible |
| Required props present | PASS | name, url, address present |
| Absolute URLs | PASS | |
| Placeholder text | PASS | None found |
| ISO 8601 dates | N/A | No dates in this block |
| openingHours | MISSING | Recommended for LocalBusiness rich result |
| image | MISSING | Recommended by Google for LocalBusiness |
| geo | MISSING | Recommended for map pin eligibility |
| No AggregateRating added | INFO | UAE jurisdiction: flag for legal review before adding ratings — not legal advice |

**Delivery note:** Because the block is emitted inside `__next_s` push rather than a plain `<script type="application/ld+json">` tag, Google's Rich Results Test must be used to confirm Googlebot sees it. Verify with https://search.google.com/test/rich-results.

---

## 3. Missing Opportunities

| Priority | Type | Pages | Benefit |
|---|---|---|---|
| High | Person | /about, homepage | Named-entity disambiguation; AI/GEO signal for "Brij Singla" |
| High | WebSite + SearchAction | homepage | Sitelinks Searchbox eligibility |
| Medium | BreadcrumbList | all inner pages | Breadcrumb rich result in SERP |
| Medium | Article / BlogPosting | /blog/* (5 posts) | Article rich result; date and author in SERP snippet |
| Low | WebPage | /services, /contact, /about | Reinforces page-level metadata |

**Not recommended:**
- FAQPage: Google retired FAQ rich results on 2026-05-07. No SERP benefit.
- HowTo: Retired September 2023.
- AggregateRating / Review: See UAE jurisdiction note above.

---

## 4. TO CONFIRM (unverified facts omitted from fix files)

- Blog post authors: assumed "Brij Singla" — confirm all 5 posts are authored by Brij.
- Blog post `datePublished` / `dateModified`: taken from sitemap `<lastmod>`. Confirm these match the actual publication dates shown on-page.
- `openingHours` for ProfessionalService: not on page — confirm before adding.
- `geo` coordinates for Dubai office: not on page — confirm before adding.
- `image` for Person / Organization: confirm the preferred public headshot URL.

---

## 5. Fix Files

| File | Applies to |
|---|---|
| `fixes/01-homepage-schema.jsonld` | Replaces existing homepage block; adds Person + WebSite |
| `fixes/02-breadcrumb-about.jsonld` | /about |
| `fixes/02-breadcrumb-services.jsonld` | /services |
| `fixes/02-breadcrumb-blog.jsonld` | /blog index |
| `fixes/03-article-nextjs.jsonld` | /blog/why-nextjs-best-framework-2024 |
| `fixes/03-article-react-perf.jsonld` | /blog/react-performance-optimization-tips |
| `fixes/03-article-freelance.jsonld` | /blog/hire-freelance-developer-vs-agency |
| `fixes/03-article-perf-checklist.jsonld` | /blog/web-app-performance-checklist |
| `fixes/03-article-tech-stack.jsonld` | /blog/choosing-right-tech-stack-startup |
