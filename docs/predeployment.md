# Systemaura Solutions | Owner deployment runbook

Prepared 14 December 2026. Production approval is outstanding. Use the accompanying audit for results. The local builds use test settings. Never deploy their build directories or the private review package. Deploy only from the reviewed Git branch.

## 1. Restore GitHub access

The existing repository is [MahdeeIslam/Systemaura-website](https://github.com/MahdeeIslam/Systemaura-website). The account AkshSammi had push permission at audit time. The integration returned HTTP 403 on Git push and “Resource not accessible by integration” when creating the branch by API. These are separate authorisation checks. The specific app restriction has not been established.

1. Sign into GitHub as the intended collaborator. Open the repository and confirm access. The owner can check **Settings → Collaborators** or **Collaborators and teams**. Accept any pending invitation. The collaborator needs Write access. Admin access is unnecessary.
2. Have the repository owner open [Installed GitHub Apps](https://github.com/settings/installations) in the owning account. For an organisation use its Settings → GitHub Apps. Find the GitHub App used by the ChatGPT or Codex connection and select **Configure**. Under **Repository access** choose **Only select repositories**, include Systemaura-website without removing existing selections and save. If the app is missing, install it through the GitHub connection in ChatGPT or request owner approval. A collaborator cannot select someone else’s repository in their own installation.
3. Confirm the app has **Contents** and **Pull requests** read and write permission. Accept pending permission changes if appropriate. GitHub App permissions are defined by the app. If the app only requests read access, use the manual route below. Authorise SSO if required. Check repository **Settings → Rules → Rulesets** for restrictions on creating feat/* branches. Keep protections on main.
4. In the same ChatGPT workspace open **Settings → Apps** or **Plugins → GitHub**, refresh the connection or reconnect as the approved account. Reopen the environment if a fresh authorisation is needed. If the connector still fails, use your own authenticated local GitHub CLI. Never paste a token into chat or a Git URL.

## 2. Push the existing history manually

Use a trusted machine with Git and [GitHub CLI](https://cli.github.com/). Commands below use Bash. Extract the review ZIP. The source folder is a snapshot. The **upgrade.bundle** file carries the commit history. Do not upload individual files, initialise a new repository, rebase, squash or force push.

### Select credentials and check access

```bash
gh auth status --hostname github.com
# If not signed in, use the browser sign in flow
gh auth login --hostname github.com --git-protocol https --web
gh auth setup-git --hostname github.com
gh api user --jq .login
gh api repos/MahdeeIslam/Systemaura-website --jq .permissions.push
```

Expect the approved account and true. If using an existing CLI login for another account run `gh auth switch --hostname github.com --user AkshSammi` only if that is your approved identity. A shell environment token can override the CLI session. Use a fresh local terminal with your own credentials. If the result is false, contact the repository owner before continuing.

### Choose one starting point

**A. In the original workspace** run `cd /workspace/site` then `git switch feat/organic-search`. No import is needed.

**B. On another machine** open a terminal in the extracted package directory containing upgrade.bundle. Clone into a new folder so unrelated work is untouched.

```bash
git clone https://github.com/MahdeeIslam/Systemaura-website.git systemaura-review
cd systemaura-review
git bundle verify ../upgrade.bundle
git fetch ../upgrade.bundle refs/heads/feat/organic-search:refs/heads/feat/organic-search
git switch feat/organic-search
```

### Verify history, then push only the feature branch

Run these checks first. Expect a clean working tree and the exact repository above. The three original commits are 2c06959, 703a461 and 50fdb6f. A fourth commit contains the final audit improvements. The first three remain unchanged.

```bash
git remote get-url origin
git status --short --branch
git fetch origin
git log --reverse --oneline 5aeba90..HEAD
for sha in 2c06959 703a461 50fdb6f; do
  git merge-base --is-ancestor "$sha" HEAD || { echo "Missing $sha"; exit 1; }
done
git ls-remote origin refs/heads/feat/organic-search
```

If the remote branch exists, inspect `git log --left-right --oneline origin/feat/organic-search...HEAD`. Stop if it has commits missing locally. Compare any new work on main with the audited base 5aeba90 before approving a release. If you only have the earlier three commit bundle, use the current ZIP to include the audit improvements.

```bash
git push --set-upstream origin feat/organic-search
git rev-parse HEAD
git ls-remote origin refs/heads/feat/organic-search
gh pr list --repo MahdeeIslam/Systemaura-website --head feat/organic-search
```

The two hashes must match. If there is no PR, open [the comparison](https://github.com/MahdeeIslam/Systemaura-website/compare/main...feat/organic-search?expand=1). Confirm base main and head feat/organic-search. Paste pull-request.md from the ZIP into the description and select **Create draft pull request**. Do not enable auto merge. If using route B, this command is equivalent.

```bash
gh pr create --draft --repo MahdeeIslam/Systemaura-website --base main --head feat/organic-search --title "Audit and expand Systemaura organic search coverage" --body-file ../pull-request.md
```

If a local push still returns 403, check the exact login in the error, HTTPS credential helper and ruleset message. A personal account with Write access can use GitHub CLI without changing the app installation. For a managed organisation, ask its owner to approve the chosen credential. Do not remove branch protection or push to main.

## 3. Test enquiry delivery

1. In [Web3Forms](https://web3forms.com/) confirm the intended receiving mailbox with the business owner. The site currently displays systemaurasolutions@gmail.com. Verify inbox ownership, any allowed domain list, spam settings and available submission quota.
2. In the existing Vercel project go to **Settings → Environment Variables**. Confirm NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY for Production. Use the browser submission key only. No private API credentials belong in NEXT_PUBLIC variables. For preview use a test inbox key and permit that preview host if restrictions are enabled. Redeploy the preview after changes. Public variables are embedded at build time.
3. With permission, use a unique subject marker in the message, for example “Audit test 14 Dec 01”. Submit once on a phone and once on desktop with different markers and a controlled reply address. Check for a single confirmation, the provider log and exactly one inbox message per submission including business, industry, phone and message. Verify Reply To. Check spam and quarantine. A provider success response alone does not prove receipt. Remove test data when done.
4. Test empty fields, malformed email, failed network and a retry. A failed request must show the direct email option and retain entered details. Record tester, time, host and receipt result privately. If mail is missing, hold launch and verify the key, mailbox, quota, sender filtering and host permissions. Keep analytics separate from form processing.

## 4. Google Search Console

1. In [Search Console](https://search.google.com/search-console) choose **Add property → Domain** and enter systemaura.com.au without protocol or path. Use a business controlled Google account.
2. Copy the supplied verification TXT record. At the authoritative DNS provider add it at the root using @ or the provider’s blank root field. Preserve existing records, including SPF. Wait for DNS propagation and select **Verify**. Retain the record. Grant individual access under Settings → Users and permissions.
3. If DNS access is unavailable, use a URL prefix property for https://systemaura.com.au/ and HTML tag verification. Copy only the content value into GOOGLE_SITE_VERIFICATION in Production. Verify after an approved build exposes the tag. This covers only the selected prefix.
4. After launch, open **Sitemaps** and submit https://systemaura.com.au/sitemap.xml. Inspect the homepage, a service, an industry and an article with **URL Inspection → Test live URL**. Check crawl permission, rendered copy and declared canonical. Compare the Google selected canonical once indexed. Request indexing for key changed URLs. Monitor Pages, Performance, Core Web Vitals, Manual actions and Security issues. Keep preview URLs out of submissions.

## 5. Google Analytics 4

1. In [Google Analytics](https://analytics.google.com/) check for an existing correct property and stream before creating anything. If needed choose **Admin → Create → Property**. Use Systemaura Solutions, Australia/Melbourne and AUD. Select the lead generation objective.
2. Under **Data streams → Web** enter https://systemaura.com.au and copy the G measurement ID. In enhanced measurement disable form interactions and automatic browser history page changes. For the most conservative setup turn enhanced measurement off. Leave Google signals, user provided data collection and advertising features off. Review retention and consent wording.
3. Set NEXT_PUBLIC_GA_ID in Vercel Production only. Build again after changes through the approved release. Do not install another tag or tag manager snippet. This implementation requires explicit opt in on /privacy. No consent means no GA traffic, so low counts are expected.
4. In a clean browser verify no Analytics requests before consent. Allow analytics on /privacy. Use [Tag Assistant](https://tagassistant.google.com/) and GA Realtime or DebugView to check one page_view per navigation. Verify phone_click, email_click, audit_click, service_enquiry_click, workflow_click and calculator_change. After an authorised test check that generate_lead fires once after provider acceptance and never on rejection. Inspect requests for personal details. Withdraw consent, reload and confirm tracking stops.
5. Under **Admin → Key events** create or mark generate_lead as a key event. Use contact clicks as supporting signals. Add an event scoped custom dimension for metric on web_vital and report the numeric value separately for each metric. Under Product links connect Search Console to the matching stream if authorised. Compare monthly totals with qualified enquiries in the inbox.

## 6. Bing Webmaster Tools

1. Sign into [Bing Webmaster Tools](https://www.bing.com/webmasters/) with a business account. Choose **Import from Google Search Console**, authorise the correct account and select only Systemaura. Check the imported property and sitemap.
2. Alternatively choose **Add a site** and enter https://systemaura.com.au/. Select HTML meta verification. Put only the msvalidate.01 content value into BING_SITE_VERIFICATION in Vercel Production. Verify once the approved deployment contains the tag. DNS verification is an alternative if provided.
3. Submit the production sitemap if missing. Use URL Inspection and Site Scan to review crawl status, redirects, duplicate titles and blocked pages. Compare search clicks and indexed pages separately from Google.

## 7. Google Business Profile eligibility

1. Read [Google’s eligibility and representation guidelines](https://support.google.com/business/answer/3038177). Confirm the business actually meets customers in person during stated hours at an eligible staffed location or travels to them. Serving Melbourne remotely alone is insufficient. If online only, stop here and use organic search and genuine referral profiles.
2. If eligible, search Google Maps for the existing business. Claim it or request access instead of creating a duplicate. Otherwise visit [Business Profile](https://business.google.com/) and select Add business. Use the real trading name Systemaura Solutions and the closest available primary category, such as Software company if accurate.
3. For a business visiting customers without a staffed public office, provide a real verification address privately and hide it from customers. Add only areas actually visited. For a storefront confirm staffing, permanent signage and customer access. Never use a virtual office or create suburb listings.
4. Enter the verified phone, official URL, genuine hours, services and original approved photos. Complete the verification method Google offers. Add the owner and managers individually. Request genuine reviews without incentives and monitor profile edits, calls and enquiries.

## 8. Release gates

### Before any merge

- [ ] Name the release owner. Record the reviewed Git SHA, current successful production deployment ID, current DNS settings and environment variable scopes in a private change record. Keep secrets out of Git. Confirm main is still the production branch, automatic production deployment behaviour and who can perform rollback.
- [ ] Confirm the exact business name, ABN only if verified, Melbourne service area, email, phone, trading hours and permitted services. The new industry examples describe possibilities. Obtain business signoff on scope, third party support and privacy terms. Replace the four guide dates with actual publication dates if launch is later. Rebuild after changes.
- [ ] Verify all original commits are in the PR and compare changes since 5aeba90. Confirm only reviewed application files are included. Do not upload the review ZIP, HTML report or Git bundle to production.
- [ ] Run npm ci, npm audit, npm run lint and the production build and HTTP checks in docs/release.md. Use the same supported Node version in Vercel. Resolve failing checks before approval.
- [ ] Verify Vercel exposes system variables. VERCEL_ENV must be production on production builds and preview on preview builds. Leave SITE_INDEXING unset on Vercel. Production uses a fresh build with Production variables. Never promote a preview build whose static HTML is marked noindex.
- [ ] Confirm DNS and certificates for systemaura.com.au and www.systemaura.com.au. Verify the primary domain is the apex. Remove any conflicting apex to www routing before activating the reverse redirect. Keep preview protection enabled. Confirm the preview has noindex in the header and HTML, no listed sitemap URLs and no live analytics.
- [ ] Use the Vercel PR preview to test header, footer, example content, menus, responsive views, audit links, phone, email, keyboard navigation, article links, mobile form and all calculator sliders. Check a missing path returns HTTP 404. Test at least one real iPhone and Android handset.
- [ ] Complete section 3 inbox testing. Confirm the production submission key is configured separately. Confirm analytics consent and privacy review or leave NEXT_PUBLIC_GA_ID unset.
- [ ] Obtain explicit owner approval against the tested commit before merging or deploying. A merge to main can immediately deploy through the existing integration.

### Approved release only

1. Merge via the reviewed PR using a merge commit if preserving all commit identifiers on main. Verify Vercel builds the expected SHA with production settings. Do not push a separate duplicate deployment.
2. Check the production apex returns 200 without an X-Robots-Tag noindex header or noindex meta tag. Verify HTTP redirects to HTTPS and www to the matching apex path without loops. Confirm production deployment aliases under vercel.app return noindex. Run the checks below after launch only.
3. Verify forms with a controlled test, including real inbox receipt. Verify key pages, the correct social image and navigation on mobile. Ensure the privacy control works if measurement is enabled. Confirm no personal data enters GA.
4. Submit production sitemap only. Validate representative pages with Schema Markup Validator and Google Rich Results Test. Review Vercel errors, lead delivery, crawl reports and field performance after 24 hours, 7 days and 28 days.

```bash
curl -sSI https://systemaura.com.au/
curl -sSIL http://www.systemaura.com.au/services
curl -fsS https://systemaura.com.au/robots.txt
curl -fsS https://systemaura.com.au/sitemap.xml
node scripts/check-site.mjs https://systemaura.com.au
```

### Rollback

1. Stop further releases if core journeys break, enquiries are lost, visitors encounter repeated errors or redirects, personal data leaks or production is unexpectedly excluded from search. Record the failing URL, time and deployment ID without personal information.
2. In the existing Vercel project open **Deployments**. Select the recorded known good production deployment and use **Instant Rollback** or **Rollback** if available. Confirm the correct production domains and target. If unavailable, redeploy the last known good production commit using verified prior production settings. Do not promote the preview. Restore any independently changed environment or DNS settings from the change record. Build time variables require a fresh build if changed.
3. Verify the apex, homepage, original service and industry URLs, calculator, phone and real inbox delivery. The old version could report success without a key and lacked the new robots and sitemap endpoints. Alert the owner to use direct email or phone until delivery is confirmed. Check for missed enquiries without copying personal details into issue reports.
4. Reconcile main through GitHub’s **Revert** action on the merged PR and review the resulting PR. If using Git for a merge commit, branch from current main and run `git revert -m 1 MERGE_SHA` only after checking the first parent is the original main. For a squash commit use `git revert SQUASH_SHA`. Never reset main. Confirm the rollback is in effect until a reviewed production build is approved. No database migration is involved.
5. Recheck crawl settings and submissions after recovery. Diagnose the cause, rebuild and repeat all failed gates. Preserve the original feature branch and bundle.
