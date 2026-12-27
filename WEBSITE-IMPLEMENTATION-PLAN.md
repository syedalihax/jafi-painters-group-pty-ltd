# Jafi Painters Website Implementation Plan

## Purpose

This file is the master working plan for future website changes. It covers custom UI/content changes, image generation, mobile/responsive testing, production verification, and Google Search Console work.

## Current State

- Branch: `main`
- Latest verified commit: `82b729c`
- Production build: passing
- Main branch: clean
- Google Analytics 4: installed with `G-JZ1N75J03R`
- Custom favicon: installed
- Dedicated service pages:
  - `/services/interior-painting`
  - `/services/exterior-painting`
  - `/services/commercial-painting`
- Services colour studio: uses real project images and button-based switching
- Projects page: existing project cards and before/after images
- Referenced source images: present in `public/images/`

## Rules

- Do one task at a time.
- Run `npm run build` after each implementation task.
- Do not invent business facts, reviews, ratings, addresses, licences, warranties, years of experience, suburbs, project outcomes, or client consent.
- Keep current design and components unless the user explicitly asks for a redesign.
- Never place `TODO(client)` text on the visible website. Keep missing facts in code comments and the final TODO list.
- Before GSC write actions, show the exact action and wait for explicit approval.
- Do not submit URLs or sitemap entries automatically.

---

## Phase 1: Custom Change Intake

### Goal

Turn a requested website change into a small, testable task without affecting unrelated sections.

### Steps

1. Record the requested change in plain language.
2. Identify the affected page/component/file.
3. Check current file contents before editing.
4. Define the expected desktop and mobile result.
5. Define a verification check that proves the change works.
6. Make the smallest scoped edit.
7. Run `npm run build`.
8. Review the diff and commit/push only after validation.

### Change Request Template

- Requested change:
- Page/section:
- Desired result:
- Existing behavior:
- Mobile expectation:
- Desktop expectation:
- Assets needed:
- Data/facts that must be confirmed:
- Verification check:

---

## Phase 2: Mobile and Responsive Testing

### Goal

Confirm every changed page works across common mobile, tablet, and desktop widths.

### Test Viewports

- Mobile narrow: 320px
- Mobile standard: 375px
- Mobile large: 430px
- Tablet: 768px
- Laptop: 1024px
- Desktop: 1440px
- Wide desktop: 1920px

### Checks

- No horizontal scrolling.
- No clipped text or overlapping elements.
- Text fits inside buttons/cards.
- Navigation opens/closes correctly.
- Images maintain the correct aspect ratio.
- No layout shift during image loading.
- Buttons and links remain tap-friendly.
- Forms remain usable with the mobile keyboard.
- Sticky header does not cover content.
- Service tabs and colour studio buttons work by touch.
- Quote form validation works.
- Phone and WhatsApp links open correctly.
- No console errors or failed asset requests.

### Required Evidence

- Screenshots for 375px, 768px, and 1440px.
- Short notes for any issue found.
- A pass/fail result for each page changed.

### Pages to Test

- `/`
- `/services`
- `/services/interior-painting`
- `/services/exterior-painting`
- `/services/commercial-painting`
- `/projects`
- One `/projects/[slug]` detail page per project; test all nine generated URLs and their entry links.
- `/about`
- `/contact`
- `/faqs`

---

## Phase 3: Image Generation and Replacement

### Goal

Create new visuals only when a specific page/section needs them, with consistent filenames and no fake project claims.

### Current Image State

All referenced website images currently exist. No source image is missing.

The project before/after image set is:

- `public/images/projects/open-plan-living-kitchen-refresh/open-plan-living-kitchen-before.jpg`
- `public/images/projects/open-plan-living-kitchen-refresh/open-plan-living-kitchen-after.jpg`
- `public/images/projects/classic-weatherboard-exterior-restoration/classic-weatherboard-exterior-before.jpg`
- `public/images/projects/classic-weatherboard-exterior-restoration/classic-weatherboard-exterior-after.jpg`
- `public/images/projects/period-bedroom-interior-restoration/period-bedroom-interior-before.jpg`
- `public/images/projects/period-bedroom-interior-restoration/period-bedroom-interior-after.jpg`
- `public/images/projects/modern-exterior-facade-roof-transformation/modern-exterior-facade-roof-before.jpg`
- `public/images/projects/modern-exterior-facade-roof-transformation/modern-exterior-facade-roof-after.jpg`
- `public/images/projects/modern-kitchen-adjoining-living-interior-refresh/modern-kitchen-interior-before.jpg`
- `public/images/projects/modern-kitchen-adjoining-living-interior-refresh/modern-kitchen-interior-after.jpg`
- `public/images/projects/double-storey-render-weatherboard-exterior-restoration/double-storey-exterior-before.jpg`
- `public/images/projects/double-storey-render-weatherboard-exterior-restoration/double-storey-exterior-after.jpg`
- `public/images/projects/metallic-epoxy-flooring-transformation/metallic-epoxy-flooring-before.jpeg`
- `public/images/projects/metallic-epoxy-flooring-transformation/metallic-epoxy-flooring-after.jpeg`
- `public/images/projects/residential-garage-epoxy-flake-flooring/residential-garage-epoxy-flake-before.jpeg`
- `public/images/projects/residential-garage-epoxy-flake-flooring/residential-garage-epoxy-flake-after.jpeg`
- `public/images/projects/boutique-hair-salon-commercial-interior-refresh/boutique-hair-salon-before.jpeg`
- `public/images/projects/boutique-hair-salon-commercial-interior-refresh/boutique-hair-salon-after.jpeg`

### Image Requirements

- Use `1376x768` or a 16:9 aspect ratio.
- Use the existing exact filenames.
- Avoid logos, text, watermarks, people, and brand marks unless specifically requested.
- Keep the same room/property viewpoint between before and after images.
- Keep the same camera angle, lens, light direction, furniture, and room layout.
- Change only the paint surfaces and related finish details.
- Do not imply real completed client work unless verified facts and consent are available.

### Prompt Briefs

#### Project 01: Living & Dining

- Before: scuffed warm-white walls, worn window frames/skirting, tired ceiling.
- After: clean warm-white walls, crisp ceiling, freshly painted trim.

#### Project 02: Weatherboard Exterior

- Before: faded weatherboards, worn veranda posts, tired fascia and trim.
- After: soft-grey weatherboards, crisp white veranda posts, clean fascia and trim.

#### Project 03: Bedroom & Hallway

- Before: uneven neutral walls, worn skirting boards and door trim.
- After: calm neutral walls, crisp white ceiling, clean trim and doors.

#### Project 04: Rendered Exterior

- Before: dull patchy render, faded exterior trim and surface wear.
- After: warm-off-white render, clean fascia/eaves, freshly painted garage door and trims.

#### Project 05: Kitchen & Trim

- Before: worn warm-white kitchen walls, ceiling and dated trim.
- After: clean warm-white walls/ceiling, crisp door frames, skirting boards and timber trim.

#### Project 06: Double-Storey Exterior

- Before: faded exterior walls, tired gutters, fascia and window trim.
- After: light-grey walls, off-white trim, clean fascia/eaves, gutters and window frames.

### Image Generation Workflow

1. Choose the exact target filename.
2. Generate the before and after pair with the same scene and camera angle.
3. Check 16:9 framing and 1376x768 output.
4. Check for text, logos, people, watermarks, or unnatural artifacts.
5. Compare before/after consistency.
6. Place the file in the exact existing path.
7. Run `npm run build`.
8. Test the projects page and services colour studio on desktop/mobile.
9. Commit/push the changed images.

### User Decision Needed

Before generating a new image, confirm:

- Which exact filename should be replaced.
- Whether the image is a generated example or a verified real project image.
- Whether project details and client consent are available.

---

## Phase 4: Production and Repository Verification

### Goal

Verify the production build and repository after each implementation block.

### Checks

- `npm run build` passes.
- `git status` is clean after commit/push.
- No broken internal links.
- No missing source image references.
- Sitemap contains canonical URLs only.
- Robots points to the sitemap.
- Metadata/canonicals are correct.
- JSON-LD validates.
- GA4 pageviews and events are present in Realtime.
- Mobile screenshots have no layout issues.

### Required Commands

```powershell
npm run build
git status --short --branch
git diff --check
```

---

## Phase 5: Google Search Console

### Goal

Submit the sitemap, inspect important URLs, and request indexing only after the live production URLs are confirmed healthy.

### Preconditions

- Production deployment is live.
- Canonical domain is confirmed.
- `https://www.jafipainters.com.au/sitemap.xml` is reachable.
- `robots.txt` allows crawling.
- Important URLs return HTTP 200.
- The correct GSC property is selected.
- The user explicitly approves each write action.

### GSC Read-Only Checks

1. List accessible GSC properties.
2. Confirm `sc-domain:jafipainters.com.au` is available.
3. Check sitemap status and submitted URL count.
4. Inspect the homepage.
5. Inspect `/services`.
6. Inspect each dedicated service page.
7. Inspect `/projects`, `/about`, `/contact`, and `/faqs`.
8. Review clicks, impressions, CTR, and average position.

### Sitemap Submission

- User approval required before submission.
- Sitemap URL: `https://www.jafipainters.com.au/sitemap.xml`
- Verify no query-parameter URLs are included.
- Verify all canonical pages are present.
- Confirm submitted and indexed counts after processing.

### Index Request Workflow

- User approval required before each URL request.
- Start with `/services` if it is still unknown to Google.
- Then inspect dedicated service pages.
- Request indexing only for healthy, canonical, indexable URLs.
- Do not request indexing for redirects, query URLs, or duplicate URLs.

### GSC Verification Checklist

- `/services` is indexed.
- Dedicated service pages are indexed.
- Sitemap has no errors.
- Canonical URLs match production URLs.
- No accidental `?tab=` URLs appear in sitemap.
- Search performance baseline is recorded.

### GSC Baseline

Current recorded baseline from the earlier audit:

- Clicks: 3
- Impressions: 177
- CTR: 1.69%
- Average position: 40.99
- Date range: 2026-09-25 to 2026-12-23

Use this only as a historical baseline. Re-query GSC after deployment for current values.

---

## Phase 6: TODO(client) Questions

These facts are not available and must not be invented.

1. Which projects are real completed jobs?
2. Which project details can be published?
3. What is the verified suburb/location for each real project?
4. What is the verified project date and duration?
5. What was the actual scope and surface list?
6. Does the client consent to publishing the project photos?
7. Are original before/after photos available?
8. Is verified commercial project evidence available?
9. Is there a verified business address or exact Melbourne service-area boundary?
10. Are licences, accreditations, warranties, awards, or years of experience available?

---

## Suggested Execution Order

1. Confirm the exact custom change request.
2. Make and build one scoped change.
3. Run desktop/mobile QA.
4. Generate/replace only the requested images.
5. Re-run build and responsive QA.
6. Deploy production.
7. Run GSC read-only checks.
8. Ask for approval before sitemap submission.
9. Ask for approval before index requests.
10. Re-check GSC after processing.

## Completion Definition

The website work is complete when:

- Requested custom changes are implemented.
- Build passes.
- Mobile and desktop QA passes.
- Generated/replaced images are verified.
- No missing image references remain.
- Production deployment is live.
- GSC read-only checks are complete.
- Sitemap submission and index requests are completed only with explicit approval.
- Final changed-file list and TODO(client) questions are reported.
