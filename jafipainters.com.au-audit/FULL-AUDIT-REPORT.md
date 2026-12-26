# Jafi Painters Full SEO Audit

Audit date: 2026-12-26  
Property: `sc-domain:jafipainters.com.au`  
Live URL: https://www.jafipainters.com.au/

## Executive Verdict

Jafi Painters ki website technical base theek hai, lekin Google search se customer enquiries generate karne ke liye abhi strong commercial/local relevance nahi hai. **SEO Health Score: 52/100.** Biggest blocker `/services` ka Google par unknown hona aur local Melbourne intent ka missing hona hai.

The current repository and live production site are not aligned. The live sitemap and llms.txt include three service routes that the repository does not contain. This creates a deployment drift risk and makes the current source tree an unreliable copy of production.

## Coverage & Data Limitations

| Area | Result |
|---|---|
| GSC property | `sc-domain:jafipainters.com.au` |
| GSC date range | 2026-09-25 to 2026-12-23 |
| Live pages checked | Homepage, /services, /projects, /about, /contact, /faqs |
| Live sitemap | 9 URLs |
| GSC sitemap | 1 submitted sitemap, 9 submitted, 0 indexed reported |
| CrUX/PageSpeed | Not available in this pass |
| GA4 | Not available in this pass |
| Production build | Not run because dependencies are not installed |

## GSC Performance

| Metric | Result |
|---|---:|
| Clicks | 3 |
| Impressions | 177 |
| CTR | 1.69% |
| Average position | 40.99 |

The data confirms the Claude report: traffic is extremely low and the site is mostly appearing on page 4-5. Australia supplied 166 impressions and 2 clicks; Pakistan supplied 8 impressions and 1 click.

### Top Query Rows

| Query | Clicks | Impressions | Position |
|---|---:|---:|---:|
| interior painting before and after | 0 | 54 | 48.87 |
| house painting before and after | 0 | 51 | 42.80 |
| exterior house painting before and after | 0 | 49 | 42.53 |
| commercial painters bondi junction | 0 | 1 | 80.00 |
| commercial painting moffat beach | 0 | 1 | 70.00 |
| epoxy flake floors | 0 | 1 | 42.00 |

These are mostly informational before/after queries. They do not prove demand for a Melbourne commercial painting service. The GSC data does not provide search volume or keyword difficulty.

### Top Pages

| Page | Clicks | Impressions | Position |
|---|---:|---:|---:|
| /projects | 1 | 162 | 42.91 |
| / | 2 | 13 | 1.62 |
| /about | 0 | 12 | 4.67 |
| /contact | 0 | 12 | 11.67 |
| /faqs | 0 | 6 | 8.33 |
| /services?tab=commercial | 0 | 5 | 34.60 |
| /services/renovation-painting | 0 | 4 | 8.25 |
| /services?tab=exterior | 0 | 3 | 7.33 |
| /services/epoxy-flake-flooring | 0 | 2 | 25.50 |
| /services/epoxy-flooring | 0 | 1 | 10.00 |

The homepage's strong position is likely brand/name-driven because impressions are only 13. `/projects` receives the most impressions but is explicitly illustrative sample content, not verified customer work.

## Critical Findings

### 1. `/services` is unknown to Google

GSC URL Inspection reports:

- Verdict: `NEUTRAL`
- Coverage: `URL is unknown to Google`
- The live sitemap includes `/services`, but GSC sitemap contents report 9 submitted and 0 indexed.

This is the biggest technical blocker because `/services` is the main service hub and is also the destination for many internal links.

### 2. Live and repository source are out of sync

Live sitemap and llms.txt include:

- `/services/epoxy-flooring`
- `/services/epoxy-flake-flooring`
- `/services/renovation-painting`

The current repository has no route files for these URLs and its sitemap/llms.txt list only 6 pages. This means the repository cannot reproduce the live production sitemap.

### 3. Query-parameter tabs are unreliable for SEO

GSC URL Inspection found:

- `?tab=interior` -> alternate page, Google canonical points to `?tab=exterior`
- `?tab=interior-painting` -> unknown
- `?tab=domestic` -> unknown
- `?tab=domestic-residential` -> indexed
- `?tab=exterior` -> indexed
- `?tab=commercial` -> indexed

The current repository Footer link `/services?tab=domestic` is broken. The services page does not accept `domestic` as an id or category; it falls back to the default service.

### 4. Melbourne intent is missing from key pages

The live homepage says "across Australia" and its H1 is generic. The live services page does not mention Melbourne in its title, H1, or intro. The current project data contains Melbourne suburbs, but the main commercial pages do not target Melbourne.

This finding is valid. The earlier Claude report's Melbourne point is confirmed for homepage/services.

### 5. Projects are illustrative, not customer proof

The repository and live project page clearly state that locations, timelines, specifications, and AI-generated images are examples, not verified client work.

Do not use these projects as proof of completed work in metadata, conversion copy, local citations, GBP posts, or schema. Replace them with consented real projects only after facts and photos are verified.

## What Works

- Robots.txt allows crawling and points to the sitemap.
- Homepage, services, projects, about, contact, and FAQs return HTTP 200.
- Live titles, descriptions, canonicals, and H1s exist on checked pages.
- Homepage JSON-LD has Organization and WebSite entities.
- Live llms.txt exists and correctly labels the projects as illustrative.
- Dedicated live routes for epoxy flooring, epoxy flake flooring, and renovation painting are indexed.

## Recommended Priority

### Priority 1: Fix Indexing and Routing

1. Confirm `/services` returns a healthy 200 response and has a self-canonical.
2. Fix the live/repository route mismatch.
3. Align sitemap and llms.txt with the real 9-page live inventory.
4. Replace query-param service links with dedicated routes.
5. Change `/services?tab=domestic` to `/services?tab=domestic-residential` or a dedicated domestic route.

### Priority 2: Add Location and Commercial Intent

1. Add verified Melbourne service-area language to homepage title, intro, H1/supporting copy, and services page.
2. Create dedicated service pages for interior, exterior, commercial, epoxy, and renovation painting.
3. Add a visible service-area section only with confirmed suburbs/areas.

### Priority 3: Build Trust and Local Authority

1. Add verified LocalBusiness/ProfessionalService and Service schema only with confirmed facts.
2. Create Google Business Profile if eligible and collect genuine reviews.
3. Replace illustrative projects with consented real case studies.
4. Build local citations and high-quality local backlinks.

## 30-Day Recheck

Target: 2027-01-25

- Re-run URL Inspection for `/services`.
- Confirm sitemap submitted/indexed counts.
- Confirm dedicated service routes are indexed.
- Compare GSC clicks, impressions, CTR, and position against 2026-09-25 to 2026-12-23.
- Recheck homepage/services for Melbourne intent.
- Recheck Footer service links and query-param behavior.

## Final Assessment of Claude's Report

The Claude analysis was largely correct on GSC totals, queries, page data, `/services` unknown status, and the lack of Melbourne targeting. The `?tab=interior` vs `?tab=interior-painting` point was only partly correct: both variants can be accepted by current code, but GSC behavior is inconsistent and `/services?tab=interior` currently has a Google-selected canonical to `?tab=exterior`. The repository also exposes a separate broken `?tab=domestic` link that Claude did not mention.
