# Systemaura Solutions | Search upgrade and release guide

## Decision for the owner

Review this branch before merging. It keeps the original Next.js App Router site, header navigation, visual identity, illustrations, calculator, motion, contact routes and Web3Forms provider. Ten existing page URLs remain in place. Nineteen new pages expand discovery around tasks that an owner can describe at a free operational audit. No software demo routes, products, paid services or customer endorsements were added.

## Audit and implementation

On 14 December 2026 the public homepage returned 200 and matched the original build size of 124702 bytes. HTTP redirected to HTTPS with 308. Both HTTPS hostnames returned 200. The original metadata base used the wrong .com domain. Public robots.txt and sitemap.xml returned 404. The original ten pages had no complete canonical, entity graph, share image, article workflow or analytics setup. The contact form could log personal details and confirm a request without an access key. No real request was sent during testing.

* Set Australian English and Systemaura capitalisation. Kept the SVG mark, Space Grotesk, Inter, light theme, existing page structure and interactive sections. Labelled fictional interface data and kept illustrative scenarios separate from customer evidence.
* Added service, solution, resource and industry routes using the existing hero, section and audit components. Linked homepage cards to specific topics and added footer discovery, breadcrumbs, related reading, cost estimates and phone links. Industry pages use hypothetical examples. Separate trades and construction URLs retain their history. CRM covers sales, websites cover booking and operations covers staff scheduling. AI services and separate local pages lack verified distinct scope.
* Centralised titles, descriptions, social metadata, a static share PNG, canonical URLs and JSON LD. Organization and WebSite identifiers are shared across pages. WebPage, BreadcrumbList, Article and Service reflect visible content. No invented address, reviews or prices. Production robots allows crawling and advertises the production sitemap. Omit modification dates where unavailable. Redirect www to the apex and use the framework's default slash handling. Preview robots allows crawlers to see noindex. Preview sitemaps contain no public entries.
* Improved contrast, heading order, keyboard access to the scrolling jobs table, offscreen CTA focus, footer wrapping and fallback visibility without scripting. Preserved the lightweight SVG graphics and build hosted fonts. Disabled speculative navigation for expanded directories and footer links. No new runtime packages. Patched Next.js, React and development tooling and overrode the vulnerable nested PostCSS version. Revisit the override on the next framework upgrade.
* Added security headers, escaped embedded JSON, removed the success simulation and form logging, added a bot trap and kept validation and the direct email fallback. Client checks alone cannot stop automated abuse. Review Web3Forms domain restrictions and spam logs. No new private data store or privileged API. The Web3Forms browser submission identifier is public by design. Never substitute a secret.
* Added a plain language privacy and use notice. Optional measurement is production only and requires an explicit choice on /privacy. No analytics cookie banner or advertising integrations. Metrics include page_view, phone_click, email_click, audit_click, service_enquiry_click, workflow_click, calculator_change, web_vital and generate_lead. Only successful provider responses generate a lead. No text field values are used as event parameters. Clicks are indications of interest, not completed leads.

## New pages

|Area|Paths|
|---|---|
|Services|/services/business-automation, /services/custom-software-development, /services/software-integration, /services/website-development|
|Solutions|/solutions, /solutions/crm-and-sales, /solutions/quoting-and-job-management, /solutions/invoicing-and-financial-management, /solutions/business-operations|
|Industries|/industries/manufacturing, /industries/retail, /industries/professional-services, /industries/hospitality-and-tourism|
|Resources|/resources, /resources/reduce-admin-costs, /resources/outgrown-excel, /resources/construction-quoting, /resources/connect-business-software|
|Policy|/privacy|

See [the search plan](search-plan.md) for competitor observations, query mapping, reporting, the editorial calendar and the year plan. The PR Files changed view gives the authoritative diff. Run `git diff --name-status 5aeba90...HEAD` on the branch for a reproducible inventory.

## Editorial workflow

In lib/guides.ts add a unique slug, group, description, sections and related paths. Use draft true until approved. Remove links from published entries to drafts. For articles set published to the actual first publication date, update the initial 14 December editorial dates if launch differs and set updated only for a meaningful revision. Organisation credit is the default. Optional author is a real person. Use an approved local decorative cover from public with picture. Keep evidence and authorisation for outcomes. Check copy against actual capabilities, especially scheduling, industry examples and availability of third party connections. Add industries to lib/content.ts and the contact options. Static routes and the sitemap derive from published records. Add standalone pages explicitly to app/sitemap.ts.

## Reproduce

Run on Node 22 or 24. Use a local build separate from any public preview.

```sh
npm ci
npm audit
npm run lint
SITE_INDEXING=production npm run build
npm start -- -p 3100
# In another terminal
node scripts/check-site.mjs http://localhost:3100
```

For preview testing rebuild with VERCEL_ENV=preview and verify noindex in HTML and response headers. Vercel must expose system environment variables at build time. Non Vercel builds default to noindex. Keep preview protection enabled for private review. Do not rely on robots directives for confidentiality.

## Before approval and after launch

1. Confirm the domain, Melbourne service area, phone, inbox, response time, example workflows and article dates. Review privacy text, overseas providers, retention, consent, data access and terms with the owner or adviser. Do not publish inactive testimonials or trust logos.
2. Verify the existing NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY with the owner. Run an authorised delivery test and confirm receipt in the intended inbox before relying on it. Check the provider error path and phone and email links on mobile.
3. Use production scope only for NEXT_PUBLIC_GA_ID. Before enabling, disable enhanced measurement of forms and history changes, automatic user data collection and advertising features. Configure generate_lead as a key event. Test opt in, opt out, page changes and a single confirmed request in DebugView. Check that no URLs contain personal data. Register metric as an event dimension for web_vital. Treat opt in counts as incomplete.
4. Verify the Search Console domain by DNS or use GOOGLE_SITE_VERIFICATION for a URL prefix property. Import into Bing Webmaster Tools or set BING_SITE_VERIFICATION. Use only the tag content values. Rebuild after configuration. No account changes were made.
5. Record the current working Vercel deployment and settings. After explicit approval merge to main through the existing Git integration. Verify the apex resolves over HTTPS, www redirects once and preview aliases are excluded. Check production HTML for index, follow and verify /share, /robots.txt and /sitemap.xml. Submit https://systemaura.com.au/sitemap.xml to both engines. Inspect home, service, industry and article URLs in Search Console. Run [Schema Markup Validator](https://validator.schema.org/) and [Rich Results Test](https://search.google.com/test/rich-results) on deployed examples. Review [Google Search Essentials](https://developers.google.com/search/docs/essentials) before expanding. Indexing, rich results, AI citations and rankings are not guaranteed.
6. If contact delivery, key routes or indexing regress, roll back to the recorded Vercel deployment and restore prior settings. Recheck contact delivery, DNS, headers and navigation. Revert the merge through a reviewed PR before the next release. No database migration is involved. Remember that the baseline lacked working sitemap and robots routes and could show false form success.

## Validation record

Application revision 703a461, compared with 5aeba90. A clean install, lint, TypeScript checks during build and static production build succeeded. npm audit reported zero known issues after patching. There was no existing unit test suite. The new HTTP integration test checked 29 distinct titles and descriptions, single H1s, canonicals, Open Graph URLs and share image, production robots and sitemap, JSON parsing and expected graph types, internal destinations and 42 fragment references, 404 handling and slash redirects. All passed. The www host test returned 308 to the matching apex path. A vercel.app host on the production build returned noindex. A local preview build returned noindex in header and HTML, with an empty sitemap. These are local checks, not external schema certification or proof of indexing.

Headless Chromium with Playwright and axe tested 12 representative routes during development. The repeat scan after corrections reported no axe violations and no page overflow at 360, 768, 1280 and 1600 pixels. The sample included home, contact, about, examples, services, industries, resources, solutions, privacy and one service, industry and article. Axe ran at desktop width. Manual desktop screenshot review identified a badge collision, which was corrected. Regression checks included the mobile menu, four empty field errors, the $9,600 calculator test, simulated Web3Forms rejection and confirmation, absence of a default analytics queue and a simulated consented lead event without name or email. This does not establish real email delivery, accessibility conformance, physical device support or account configuration.

|Local mobile Lighthouse 13.8|Original UI|New UI|
|---|---:|---:|
|Performance|93|92|
|Accessibility|91|100|
|Best practices|100|100|
|SEO|90|100|
|Largest Contentful Paint|0.9 s|1.1 s|
|Cumulative Layout Shift|0|0|
|Total Blocking Time|320 ms|340 ms|
|First load JS, original and final builds|112 kB|112 kB|
|Static home HTML, original and final builds|124702 bytes|131464 bytes|

Lighthouse ran sequentially against local production builds of both UIs with the same patched dependencies. No live analytics. Single tests are noisy. Earlier runs under concurrent builds scored 77 and 69 on performance. The final run followed link improvements and lighter prefetching. Added metadata, structured data and navigation increase HTML size. The results show no speed gain. Total Blocking Time is a lab diagnostic. No field INP or real user percentile data was available. Check Search Console Core Web Vitals and consented field metrics after release. Aim for LCP at most 2.5 s, INP at most 200 ms and CLS at most 0.1 at the 75th percentile.

Discovery follows [Google AI search guidance](https://developers.google.com/search/docs/appearance/ai-features) and [OpenAI crawler documentation](https://platform.openai.com/docs/bots). Production allows search crawlers including Googlebot, Bingbot and OAI-SearchBot. The wildcard rule also allows compliant training crawlers by default. No separate restriction was requested. Treat any future GPTBot or Google Extended preference independently from search discovery.
