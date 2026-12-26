# Jafi Painters SEO Action Plan

## Quick Wins: Days 1-7

### 1. Fix `/services` indexing

- **Priority:** Critical
- **Surface:** Codebase/CMS
- **Effort:** Low-Medium
- **Unblocks / Depends On:** Main service hub, internal links, sitemap credibility
- **Verify / Falsify:** GSC URL Inspection for `/services` must show `Submitted and indexed`.
- **Leading Indicator:** `/services` coverage changes from unknown to indexed.

### 2. Fix the broken domestic Footer link

- **Priority:** High
- **Surface:** Codebase/CMS
- **Effort:** Low
- **Action:** Replace `/services?tab=domestic` with `/services?tab=domestic-residential` or a dedicated route.
- **Verify / Falsify:** Clicking the Footer link must open the Domestic & Residential service.

### 3. Align repository with live production

- **Priority:** Critical
- **Surface:** Codebase/CMS
- **Effort:** Medium
- **Action:** Add or backport `/services/epoxy-flooring`, `/services/epoxy-flake-flooring`, and `/services/renovation-painting`; align sitemap and llms.txt with the 9 live URLs.
- **Verify / Falsify:** Repository routes, live sitemap, llms.txt, GSC sitemap, and live HTTP status all match.

### 4. Add Melbourne to homepage/services

- **Priority:** High
- **Surface:** Codebase/CMS
- **Effort:** Low
- **Action:** Add verified Melbourne service-area language to title, H1/supporting intro, and visible service copy.
- **Verify / Falsify:** Confirm Melbourne appears in live metadata and the first visible content block.

## Strategic Investments: Weeks 2-8

### 5. Create dedicated service pages

- **Priority:** High
- **Surface:** Codebase/CMS
- **Effort:** High
- **Pages:**
  - `/services/interior-painting`
  - `/services/exterior-painting`
  - `/services/commercial-painting`
  - `/services/domestic-residential`
  - Existing epoxy and renovation routes
- **Verify / Falsify:** Unique title, H1, description, canonical, internal links, and service-specific copy.

### 6. Add verified schema

- **Priority:** High
- **Surface:** Codebase/CMS
- **Effort:** Medium
- **Action:** Add LocalBusiness/ProfessionalService and Service schema only with verified facts.
- **Do Not Add:** Address, ratings, review count, award, or service-area claims that are not confirmed.
- **Verify / Falsify:** JSON-LD validates and every fact is supported by a verified source.

### 7. Replace illustrative projects

- **Priority:** High
- **Surface:** Codebase/CMS
- **Effort:** High
- **Action:** Publish consented real projects with real location, date, scope, and before/after photos.
- **Verify / Falsify:** Each project has consent and source evidence.

### 8. Create Google Business Profile and local authority

- **Priority:** High
- **Surface:** Off-Site Accounts
- **Effort:** Medium-High
- **Action:** Create or correct GBP if eligible, collect genuine reviews, and build consistent local citations.
- **Verify / Falsify:** GBP eligibility, address/service-area rules, profile consistency, and review authenticity.

## 30-Day Recheck Protocol

Target date: 2027-01-25

1. Re-run GSC URL Inspection for `/services`.
2. Confirm sitemap submitted/indexed counts.
3. Check all dedicated service routes.
4. Compare GSC totals with the baseline: 3 clicks, 177 impressions, 1.69% CTR, 40.99 position.
5. Check homepage/services metadata for Melbourne intent.
6. Test every service Footer/Home link.
7. Validate JSON-LD and live sitemap.
8. Confirm no repository/live route drift.

## Success Thresholds

- `/services` indexed.
- Sitemap reports all live URLs with no errors.
- At least 3 dedicated service routes indexed.
- GSC impressions increase from 177 without a decline in average position.
- Organic clicks increase from 3.
- No broken or unknown service URLs in GSC.
