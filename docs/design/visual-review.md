# Systemaura Solutions commercial redesign

[Draft PR 2](https://github.com/MahdeeIslam/Systemaura-website/pull/2) builds on the search work in [PR 1](https://github.com/MahdeeIslam/Systemaura-website/pull/1). [Branch](https://github.com/MahdeeIslam/Systemaura-website/tree/feat/systemaura-commercial-redesign) · [Vercel review](https://systemaura-website-git-feat-system-589c02-mahdeeislams-projects.vercel.app/)

The site leads with a concrete business task. The hero follows a quote through a job register. A service selector shows what the office would see at each handover. The free audit and direct contact details stay within reach. The search upgrade remains the baseline for routes and structured data. Its earlier visual notes and scores describe that version only.

## Visual review

1. Compared the initial desktop, tablet and phone hero with the [reference study](reference-analysis.md). Kept the white utility strip, strong blue opening and navy break. Shortened the phone action and reduced the illustration height so both actions and the example fit early on a phone.
2. Reviewed the whole homepage for repetition. Used photography, an interactive selector, a ruled industry directory and a numbered process. Replaced generic service claims with examples such as an invoice going to an old address. Replaced anonymous social proof with explicit examples. No demo, customer metrics or new subscription.
3. Reviewed production renders for type, spacing, keyboard navigation and clipping. Removed the entrance delay on the headline. Rendered the first tab immediately, with a scriptless reading path. Named the contact landmark and hid the offscreen prompt from view and focus. Kept the link from About to the five step workflow so consented analytics can still record that action.

See the [design system and colour values](design-system.md), [component rules](component-guidelines.md) and [photography inventory and licensing](assets.md). Full page captures are supplied separately from the app. They exclude private data and use reduced motion.

## Routes

Shared header, contact navigation, typography, page introductions and footer apply across the site. Privacy retains its readable document layout. Service pages use a photograph and an example record. Solution pages lead with a workflow record. Industry pages pair practical challenges with options. Articles include linked section headings, author information and reading suggestions.

* `/`
* `/services`
* `/industries`
* `/about`
* `/case-studies`
* `/contact`
* `/resources`
* `/solutions`
* `/privacy`
* `/industries/manufacturing`
* `/industries/glass-manufacturers`
* `/industries/cabinet-makers`
* `/industries/construction`
* `/industries/trades`
* `/industries/professional-services`
* `/industries/retail`
* `/industries/hospitality-and-tourism`
* `/services/business-automation`
* `/services/custom-software-development`
* `/services/website-development`
* `/services/software-integration`
* `/solutions/crm-and-sales`
* `/solutions/quoting-and-job-management`
* `/solutions/invoicing-and-financial-management`
* `/solutions/business-operations`
* `/resources/reduce-admin-costs`
* `/resources/outgrown-excel`
* `/resources/construction-quoting`
* `/resources/connect-business-software`

## Changed components

* `components/GuidePage.tsx`
* `components/Photo.tsx`
* `components/dashboard/Operations.tsx`
* `components/forms/ContactForm.tsx`
* `components/layout/Footer.tsx`
* `components/layout/Header.tsx`
* `components/layout/PageHero.tsx`
* `components/sections/Audit.tsx`
* `components/sections/Choice.tsx`
* `components/sections/Commercial.tsx`
* `components/sections/CtaSection.tsx`
* `components/sections/Hero.tsx`
* `components/sections/IndustryList.tsx`
* `components/sections/Questions.tsx`
* `components/sections/RoiCalculator.tsx`
* `components/sections/StickyCta.tsx`
* `components/sections/WhatWeBuild.tsx`
* `components/ui/Button.tsx`

## Owner checks and release sequence

1. Leave both PRs unmerged until the owner approves the release. Confirm the business details, scope, examples and photography. Check keyboard, phone and tablet behaviour on target hardware. Vercel may require project access.
2. Confirm the public Web3Forms submission key in NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY for the appropriate environments. Confirm the receiving inbox and allowed domains with Web3Forms. Rebuild after any change. With permission, send one identifiable test through each form. Verify receipt, reply address and spam handling. A success screen alone cannot verify delivery.
3. Follow [the predeployment guide](predeployment.md) and [search release guide](release.md) for GA4 consent, Google and Bing verification and business listing eligibility. Keep analytics and indexing limited to production. Record the current live deployment ID and commit.
4. Agree on release sequencing before merging. For a single release, merge the approved design into the SEO branch first, rerun CI and review the combined PR 1 diff before merging it to main. If PR 1 has already shipped, retarget PR 2 to main and review the diff again. Merging to main may start production automatically.
5. After approval and release, check the apex domain, www redirect, all 29 canonical pages, sitemap, robots, forms and consent events. Confirm a preview still returns noindex. Submit only the production sitemap.
6. If a regression affects enquiries, access or indexing, use Vercel Deployments to roll back to the recorded known good production deployment. Verify the domain, forms, indexing and cache again. Revert the offending merge through a reviewed GitHub PR before the next release. Restore any separately changed environment settings from the approved configuration. Never rewrite shared history.

## Verification record

* Clean npm install, production build, preview build and dependency audit. The audit reported zero known vulnerabilities. Build configurations used test values in isolated local copies.
* Ran scripts/check-site.mjs against a local production build. Checked 29 canonical pages, 58 fragment links, unique titles and descriptions, H1 counts, sitemap inclusion, share image, redirects and missing routes.
* Compared production and preview responses on all routes. Production pages allowed indexing. Preview HTML and headers included noindex and the preview sitemap contained no public entries. The Vercel branch URL returned a protected redirect with noindex. Authenticated preview content needs an owner check.
* Checked 320, 360, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels in Chromium. No horizontal overflow detected. Full page screenshots at 390 and 1440. Reviewed layouts by family and inspected the menu, calculator and footer separately. Scanned visible text and metadata for inconsistent brand case, prose dashes and unnecessary commas before “and”.
* The initial axe scan found the utility strip outside a landmark. Named the region and rescanned all 29 pages at desktop width with zero reported violations. Automated audits cannot certify accessibility. Screen reader, Safari and physical device checks remain manual.
* Exercised mobile disclosure navigation, desktop Escape, keyboard tab switching, FAQ expansion and audit dismissal. Calculator uses 48 weeks. Default 3 × 5 × $40 gives $28,800. Minimum $960 and maximum $3,456,000. Changing only the first slider to 1 produced $9,600.
* Verified required fields, missing provider key, provider rejection and confirmation with browser fixtures. Tested both forms. Confirmed no GA data layer before consent, the workflow event after consent and a successful lead event without the test name or email. External analytics and form traffic were intercepted. Inbox delivery, GA property receipt, verification tokens and business listing eligibility remain unverified.

## Performance

An exploratory batch returned 77, 87 and 76 on mobile during browser diagnostics. Total blocking time reached 1,170 ms despite zero measured layout shift. A trial with separate React Suspense boundaries returned 71, 89 and 92. It also hid sections when scripts were disabled, so the trial was removed. The final version keeps the server rendered sections, limits speculative loading and uses plain links for directory entries and footer links. The following repeat uses a local production server, fresh Chromium processes and sequential Lighthouse runs. Scores are lab observations. Field INP and real customer performance require live traffic.

|Run|Performance|Accessibility|Best practices|SEO|LCP (s)|TBT (ms)|CLS|
|---|---|---|---|---|---|---|---|
|Mobile 1|80|100|100|100|1.0|843|0|
|Mobile 2|90|100|100|100|1.28|414|0|
|Mobile 3|92|100|100|100|1.3|339|0|
|Mobile median|90|100|100|100|1.28|414|0|
|Desktop|100|100|100|100|0.32|35|0|

Mobile performance fell below the target of 93 at the median. The earlier search upgrade recorded 94. Results vary with machine load. Recheck with a comparable mobile device and hosting configuration before release.

The final build passed the scriptless check for all six service panels. Keyboard, form, calculator, indexing and integration tests passed again. Mobile blocking time remains the main concern. Profile framework startup and component activation on a midrange handset before considering further changes.
