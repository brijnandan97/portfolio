# Visual Audit — brijsingla.dev
Date: 2026-12-24 | Viewports: desktop 1920px, mobile 375px

## Screenshots captured
| Page | Desktop | Mobile |
|------|---------|--------|
| / | raw/screenshots/homepage_desktop.png | raw/screenshots/homepage_mobile.png |
| /projects | raw/screenshots/projects_desktop.png | raw/screenshots/projects_mobile.png |
| /contact | raw/screenshots/contact_desktop.png | raw/screenshots/contact_mobile.png |

---

## Above-the-Fold

**Homepage** — H1 "Real code. Unreal products." is fully visible ATF on both viewports. Two CTAs ("START A PROJECT" and "VIEW MY WORK") are visible without scrolling on mobile. Hero wireframe illustration loads. Stat row (8+ years, 20+ projects, 10k+ clients) is partially visible at mobile bottom edge — not a blocker. LCP candidate is the H1 text block; no large image in viewport.

**Projects** — H1 "Selected work" and category filter chips are ATF on both. First project card (CORE) renders below the fold on mobile — expected for a filtered list page.

**Contact** — Hero heading "Let's build something" is ATF. Contact form ("Reply within 24 hours.") renders in-view on desktop; on mobile the form begins just below the fold, requiring one scroll. Not critical but worth noting.

---

## Mobile Readability

- Base font renders at ~16px equivalent across all three pages. Text is readable without zooming.
- No horizontal scroll detected on any page.
- Dark background (#0a0a0a) with white text provides strong contrast.
- Hamburger menu icon visible top-right on mobile nav — navigation is accessible.
- Filter chips on /projects wrap onto two rows on mobile 375px; all chips are readable, no overflow.

---

## Tap Target Sizes

- "START A PROJECT" CTA button — visually tall, estimated ~48px height. Passes.
- "VIEW MY WORK" CTA — outline button, same height. Passes.
- Nav hamburger icon — appears ~32-36px. Borderline; padding should bring hit area to 44px minimum (WCAG 2.5.8).
- Theme toggle (sun/moon icon) — small icon (~24px visual). Likely below 44px hit area. Flag for fix.
- Contact channel links (Email, WhatsApp, LinkedIn) on /contact desktop — tall card format, passes.
- Form "SEND MESSAGE" button — full-width on mobile, clearly passes.

**Issues:** 2 small icon controls (hamburger, theme toggle) may fall below the 44px minimum tap target. Confirm with computed padding in code.

---

## LCP Element Visibility

- Homepage LCP: H1 heading text is server-rendered (SSR, Next.js), visible in raw HTML — no JS gap for the heading itself. Schema types (Person, PostalAddress, ProfessionalService) load only after JS, which is normal for structured data.
- No render-blocking above-the-fold images. Hero illustration is a lightweight SVG/graphic.
- Console errors: none on any page.
- Sandbox: browser ran with sandbox enabled (no warning).

---

## Layout Issues

| Issue | Page | Severity |
|-------|------|----------|
| Theme toggle tap target likely < 44px | All | Medium |
| Hamburger menu tap target borderline ~36px | All mobile | Medium |
| Contact form starts below fold on mobile | /contact | Low |
| Large decorative background text ("PORTFOLIO", "GET IN TOUCH") clips at viewport edges | /projects, /contact | Cosmetic |

---

## Summary

The site is visually clean, mobile-responsive, and free of horizontal scroll or overlapping elements across all tested pages. H1 and primary CTAs are above the fold on desktop and mobile. The two icon controls (theme toggle and hamburger) are the only tap-target concerns worth addressing. No JS-caused content gaps affect core headings or CTAs.
