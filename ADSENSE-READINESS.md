# PakTaxCalc release review

23 December 2026. The site owner has already applied for review. This is a local release checklist, not an AdSense approval decision.

## Technical checks

- Run `npm ci`, `npm run build`, then `npm run check:browser` with Chrome installed. The site publishes static files. Commit the generated HTML, search index, fonts, CSS and sitemap with the source changes.
- The build checked 115 full pages, one standalone embed and 4,280 local references. All 58 articles are linked in the guide directory. The sitemap and search index contain 114 canonical URLs. The historical petrol page and the embed remain noindex.
- Each full page has one asynchronous AdSense loader for `ca-pub-2426410046563968` and one GA4 configuration for `G-SQ6C7S157Q`. The standalone widget has no ad or analytics code. There are no manually inserted ad slots next to calculator controls.
- The public [homepage](https://paktaxcalc.com/) had both IDs at inspection. The public [ads.txt](https://paktaxcalc.com/ads.txt) matched the local DIRECT seller line. This does not confirm account status or deployment of the redesign.
- The privacy page describes the Google tags, advertising cookies, user choices and sharing. Contact, About, Privacy, Terms and Disclaimer are accessible in the footer. Calculations run locally. Explicit WhatsApp sharing passes the result to WhatsApp.
- Local mobile Lighthouse, external Google tags blocked. The homepage, pay increase tool and NTN registration guide scored 99/98/99 respectively for performance. All three scored 100 for accessibility, best practices and technical SEO. These are lab checks, not live Core Web Vitals, search positions or confirmation of WCAG compliance.

## Owner checks

1. Review tax and payroll assumptions before publication. Check the [Finance Act](https://www.fbr.gov.pk/Budget2026-27/FinanceAct.html), relevant orders and any provincial rules. In particular, PTA uses legacy bands and agriculture uses example schedules. Promotion and pension estimates depend on official records. Editorial improvements do not constitute independent legal review of all guides.
2. Compare the four carrier calculators against current operator terms. Their tax assumptions are shared. Add material network-specific information when available or consider consolidating pages that prove interchangeable. Check dated articles and remove unsupported claims. See [Google's content readiness guidance](https://support.google.com/adsense/answer/7299563).
3. After deploying, verify the live tools, ad loader and seller file. Inspect Sites, Policy Center and the ads.txt status in the existing AdSense account. Follow Google's review response rather than starting another application.
4. Verify consent and applicable privacy obligations before monetizing. For the EEA, UK and Switzerland check [Google's CMP guidance](https://support.google.com/adsense/answer/16918505) and configure the required certified platform in Privacy & messaging. Test accept, reject and withdrawal. No account configuration was performed. See [publisher privacy disclosures](https://support.google.com/adsense/answer/1348695).
5. Preview Auto ads on small screens before enabling. Exclude input controls, results, menus and sharing controls from placements. Check that no ad obscures the tool or invites accidental clicks. Review low-content or non-content pages for exclusions.
6. Check GA4 Realtime or DebugView after consent. Verify one page view, calculation completion and share events without financial values. Inspect the sitemap in Search Console and request indexing of the four new tools when public.

## Measurement

The supplied Search Console report for 23 Nov to 20 Dec 2026 recorded 517 clicks on 43,244 impressions. Protect pay increase traffic (326 clicks). Compare pension (41 clicks on 2,017 impressions), mobile load (22 on 7,930), NTN, GST and salary example pages after launch. Check discovery at 14 days, compare equivalent 28-day windows by device and query, then review seasonal changes at 90 days. Avoid attributing holiday or budget demand to design alone.

## Maintenance

Use `scripts/publish.mjs` via the build script. Do not rerun the older migration scripts on generated pages. Edit article bodies inside `[data-content]`, guide openings in `scripts/editorial.mjs`, pay scenarios in `scripts/salary-examples.json` and tool introductions in `scripts/catalog.mjs`. The amount pages and recharge examples are regenerated. Shared estimates live in `js/estimates.mjs`. Local screenshot and Lighthouse artifacts stay under ignored `output/playwright/`.
