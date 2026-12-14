# Final website audit | 14 December 2026

**Release decision: hold for owner approval and live integration checks.** No merge or production deployment was performed. This report supersedes the earlier performance figures in release.md. Follow [the owner runbook](predeployment.md) for access, verification, release and rollback.

## What was verified

The production configuration rendered 29 distinct canonical URLs and 42 working fragment references. All pages had a single H1, unique titles and descriptions, the expected JSON LD types, shared navigation, footer and access to contact. The unknown service route returned 404. Slash handling and the www redirect returned 308. Both build modes were checked locally on the same source. All 29 production responses allowed indexing and all 29 preview responses had noindex in HTML and the HTTP header. The preview sitemap was empty. A simulated vercel.app production alias returned noindex. Production robots allows crawling and advertises the sitemap. Index eligibility does not guarantee indexing. Verify the real edge responses when the Git integration works.

All 29 pages were inspected in Chromium at 360, 768, 1280 and 1600 pixels. No page overflow was detected. Mobile and desktop screenshot grids were reviewed. Automated axe checks at desktop width reported zero violations. The changed secondary pages were checked again after label and date refinements. Browser testing is a sample, not a WCAG certification or a replacement for physical devices.

The homepage retains its five main sections and sticky audit prompt. In the original and updated local builds the H1 measured 36 px on mobile and 54.4 px on desktop. The hero button stayed 48 px tall and blue (#2563eb). The logo artwork, fonts, hero treatment, workflow animation and calculator remain. Copy, service destinations, example labels and contrast differ deliberately. Navigation, the workflow anchor, prompt dismissal, all three sliders and form validation were exercised. At maximum settings 30 × 20 × $120 × 48 returned $3,456,000. One staff member at 5 hours and $40 returned $9,600.

The copy review checked visible text, labels, input prompts and metadata. Four CSS capitalised brand labels were replaced with descriptive headings. The brand reads Systemaura. No unnecessary prose dashes or commas before “and” remained in the scan. Keep technical URL slugs, sample job identifiers and ISO dates in structured data. Repeated descriptions are primarily directory summaries and shared calls to action. Eight commercial pages and four guides now have individual audit prompts. The pages use distinct decisions and examples. No keyword stuffing was identified. Public illustrations remain hypothetical. An independent business owner must confirm service scope, legal wording and contact details.

## Performance and enquiry status

|Mobile Lighthouse 13.8 local homepage|Run 1|Run 2|Run 3|
|---|---:|---:|---:|
|Performance|90|94|96|
|Accessibility, best practices and SEO, each|100|100|100|
|LCP|0.9 s|0.9 s|1.0 s|
|Total blocking time|410 ms|300 ms|240 ms|
|CLS|0|0|0|

Median performance reached 94 against the previous upgrade run of 92 and reference UI run of 93. One run fell below target. The same font family now uses a variable weight file. Header and CTA links defer speculative requests. Both versions preloaded two fonts and first load JS remained about 112 kB. The scores do not isolate the effect of any individual change. Lighthouse ran before the final secondary page label and article date changes. The homepage was unchanged by those refinements. Field INP and real mobile rankings remain unknown.

No real customer data or outbound test enquiry was used. Mocked rejection, success, the no key fallback and required field validation were tested. The test analytics queue contained a confirmation event without the test name or email. Neither delivery to the business inbox nor live GA collection has been proved. Confirm the production Web3Forms key and controlled inbox delivery before release. The Cloud preview intentionally lacks a delivery key.

## Page review ledger

Each row also received the shared checks above.

|Route|Content and journey reviewed|
|---|---|
|/|Original visual comparison, service destinations, workflow and calculator|
|/services|Removed the unnecessary hyphen and replaced generic promises with examples|
|/industries|Overview now covers service businesses as well as workshops|
|/about|Melbourne team, drawing revision example and consistent brand casing|
|/case-studies|Illustrative status prominent, unsupported monthly time claim removed|
|/contact|Removed unverified reply deadline and checked validation plus fallback|
|/resources|Four article paths and guide descriptions|
|/solutions|Four distinct workflow choices and related paths|
|/privacy|Web3Forms notice, analytics choice and calculator limitations. Owner review required|
|/industries/manufacturing|Batch release example reconciles 17 accepted and 3 held units|
|/industries/glass-manufacturers|Broken panel example and revised collection timing|
|/industries/cabinet-makers|Supplier delay and staged room installation|
|/industries/construction|Doorway variation, labour and invoice evidence|
|/industries/trades|Parts used on a call and review of the invoice draft|
|/industries/professional-services|Document checklist and appointment readiness|
|/industries/retail|Display stock separated from sellable stock|
|/industries/hospitality-and-tourism|Group capacity, deposit and booking confirmation|
|/services/business-automation|Duplicate acceptance and manual review rules|
|/services/custom-software-development|Split orders, permission boundaries and migration trial|
|/services/website-development|Booking request versus confirmed availability|
|/services/software-integration|Billing address ownership and handling failed updates|
|/solutions/crm-and-sales|Duplicate enquiry checks and next call ownership|
|/solutions/quoting-and-job-management|Version history, approved scope and invoice checks|
|/solutions/invoicing-and-financial-management|Dispute handling and stale payment feed safeguards|
|/solutions/business-operations|Machine constraints and shift availability|
|/resources/reduce-admin-costs|Recalculated 54 minutes daily, $180 weekly capacity and ten week illustrative recovery|
|/resources/outgrown-excel|Version, handover and permissions checks before replacement|
|/resources/construction-quoting|Recalculated 12 × $45 = $540 and reviewed unit assumptions|
|/resources/connect-business-software|Leading zeros, duplicate prevention and reconciliation|
