# Session handoff

## GitHub delivery automation — 19 October 2026

Owner requested GitHub-triggered dev/main deployments and no direct local Vercel deploys. Existing Vercel project connected to clouddevops-singh/desertcow, productionBranch=main. Development custom domain remains mapped to codex/branding-preview-19-10-26. Added GitHub tests/build and deployment-status smoke workflow with commit metadata. Vercel builds run tests before static build. No deployment credentials added to GitHub. Existing Slack GitHub bot invited to private #desertcow with explicit owner approval; GitHub-for-Slack installed for all personal repositories per owner's expanded authorization, DesertCow channel subscription confirmed. See docs/DEPLOYMENT-PIPELINE.md. Main pipeline prepared from existing live source 8a4ef56; development branding stays separate. Local tests: 11 pass on both baselines. Verify actual Git-triggered builds, domain source metadata and Slack cards after pushes.

## Matching glass-jar identity — 19 October 2026

Owner requested matching logo on glass in development only. New asset frontend/assets/desertcow-glass-matching-logo.png uses the selected cow/sun/dunes/fort logo and serif wordmark, replacing the simplified icon. Original glass and matki retained. Development home/shop/bag/comparison references updated. Built-in imagegen edit, prompt/provenance in docs/IMAGE-ENHANCEMENT.md. Local browser confirms both large packaging panels and legible matching glass mark; build passed. Deploy this branch as preview and reassign dev-desertcow alias; keep production unchanged.

## Public development preview — 19 October 2026

Owner explicitly approved public preview access. Vercel project desertcow ssoProtection is now null; this shared setting opens the project's preview URLs. https://dev-desertcow.driftdrape.com/ and /store.html verified anonymously with HTTP 200, without Vercel login. Anonymous /api/store/me and /api/store/admin/orders return 401. Store configuration still reports liveOrders=false and paymentConfigured=false. No redeployment or application code changes required; source remains 1fefdaf. Slack design-review dashboard updated. Next action: owner reviews the public branding preview; continue branding work in codex/branding-preview-19-10-26. Earlier protection notes below are historical.

## Full-size packaging panels and visual updates — 19 October 2026

Latest READY preview: dpl_2LD8FcTYFXvr3cjZ2FnkbEZS2qjv, source 1fefdaf, https://desertcow-gk63umozr-potential-98.vercel.app. dev-desertcow.driftdrape.com DNS verified after the five-minute interval and alias explicitly assigned to this deployment. TLS succeeds; unauthenticated requests redirect to Vercel sign-in because preview protection remains on. Authenticated curl verifies liveOrders=false/paymentConfigured=false. Production remains unchanged. Home desktop panels measured ~575×384 px each and complete matki scene is visible; build passed. Preview uses existing development DB and no migrations/settings changes. Future preview deployments need explicit alias reassignment because automatic Git deployment is not connected.

Created and posted a formatted Slack design-review dashboard (canvas F0CAANB2UAD) and a structured visual channel post. Owner's ongoing formatting preference and links are in docs/SLACK-UPDATES.md.

Owner found paired jars too small/cropped and asked each image to fill its panel. Home collection now uses one wide card per size with two edge-to-edge packaging panels. Shop cards likewise use full-width paired panels above product details; mobile stacks full-width images. Removed image padding and preserved full 3:2 matki scene using contain fit rather than the previous square crop. Same treatment applies to comparison galleries. Enhanced source images retained, no extra generative edits. Work remains isolated to codex/branding-preview-19-10-26.

Owner requested attractive, organized Slack updates with a dashboard-style presentation, not dense summaries. Use clear headings/status indicators, separate visual changes/verification/next actions, review links and visual evidence where possible. Never include financial or credential details. Owner reports adding dev-desertcow CNAME; verify/alias after propagation, don't assume HTTPS is ready.

## Isolated full-site branding deployment — 19 October 2026

READY preview: https://desertcow-raa5wcbp5-potential-98.vercel.app, deployment dpl_8sEU8JBEnHguECH3ijhdUDtjYJYT, source 07b72ea. Verified through Vercel authenticated curl: homepage/store contain comparison banner and selected logo/enhanced images. Live production still has original matki-photo logo and no branch banner. Eleven checks/build pass; local homepage visually checked, screenshot root .autocow/full-branding-branch-preview.png. Local branch server on port 4181, original local site still on 4180. Preview may require owner Vercel sign-in. No paid settings or production changes.

Owner requested a SEPARATE branch/deployment with the selected gold/shaded logo applied across the complete website for comparison. Branch codex/branding-preview-19-10-26, isolated worktree A:/Automation/Desert-cow/.autocow/worktrees/desertcow-branding. Based on c12b464; unrelated ROADMAP changes in the original checkout were excluded and left untouched. Gold logo is an unchanged copy of the exact reattached exec-faa9bf50-7cea-4b9e-9591-c2124b1deb25.png. Homepage, normal shop/account, bag visuals, footer, favicon and the earlier standalone branding page all use the new logo/enhanced matki+glass. Both packaging styles remain visible for every size. A comparison banner opens the existing public site in another tab.

This branch must be deployed with Vercel PREVIEW, never --prod during this comparison task. Production remains https://desertcow.driftdrape.com at its existing deployment. Preview uses only the existing development/preview environment/database. No production env file was copied; secrets remain ignored. No migrations, stock, payment or business settings changed. Verification/deployment URL follows after READY.

## New logo and image-enhancement preview — 19 October 2026

Published and verified: https://desertcow.driftdrape.com/branding-preview.html, source 8a4ef56, deployment dpl_6nCQ5859BLQFd9rYcNMiDJxZHyuF. Public page and all three enhanced assets return 200; original homepage logo reference preserved. Browser checked logo contrast/transparency and both image loads; screenshot root .autocow/enhanced-branding-preview.png. Build and 11 checks pass. Asset dimensions/provenance/prompts documented. No payment or production data settings changed. The unrelated existing ROADMAP edit remains untouched.

Owner supplied a separate cow/sun/fort wordmark and requested one preview using it with BOTH matki and glass images, enhancing quality where useful. Added non-destructive enhanced logo (transparent PNG), matki and glass assets plus original logo attachment. branding-preview.html / .js / .css show the proposed identity with both enhanced packaging visuals. Existing live homepage/store image/logo references remain unchanged. Built-in imagegen used; provenance and normalized prompts in docs/IMAGE-ENHANCEMENT.md. Logo transparency and ivory-background readability inspected. Do not promote the new logo to main pages until owner selects it; no extra permission needed to finish/publish this requested preview.

## Both packaging formats in shopping — 19 October 2026

Verified 11 existing checks and build. Browser confirmed paired images for 250 ml, 500 ml and 1 litre; local evidence root .autocow/shop-both-packaging.png. Local server restored on port 4180 and left running. Source 4a36dec pushed on development-18-10-26 and deployed READY to production dpl_FMk7tMLXRKsKT6myT8xTKfEUZbDQ, https://desertcow.driftdrape.com. No payment/stock settings changed. An unrelated pre-existing docs/ROADMAP.md edit was left unstaged and untouched.

Owner explicitly confirmed two packaging kinds and asked to show both throughout shopping. Added paired terracotta/glass visuals to every home/store size card, both bag thumbnails, and a large two-column comparison on store.html. Existing hero, story, full matki-photo logo and home comparison remain. No generated/replacement images, material-specific price, stock split or selectable SKU were introduced. Concept-image labeling remains honest. Checks and deployment verification follow.

## Public customer login — 18 October 2026

LIVE and verified: deployment dpl_HTBkvVqiQtS3EF9G9NWfTjKob6Ab, source 2a733aa, custom domain https://desertcow.driftdrape.com. Homepage has Login / Sign up → /store.html#account. Public home/account/config/session endpoints return 200 without Vercel login. Signup, authenticated customer session and logout verified on the custom domain with a disposable synthetic account, then removed. Browser opened the live account form. Production checkout remains disabled; paymentConfigured=false. Code remains on development-18-10-26 as requested, not merged into main. Further development tests must use development DB, never public customer data.

Owner could not find login on the main domain because development changes were only on protected previews. Added explicit Login / Sign up header link to /store.html#account and production trusted origins. Created a separate Neon free_v3 resource desertcow-production, connected only to production; existing development DB remains isolated. Production auth secret is independently generated, canonical auth URL https://desertcow.driftdrape.com; STORE_LIVE=false, STORE_TAX_APPROVED=true. Applied account/commerce/observer schemas to the new DB and seeded approved 100 jars per size once. No live orders/payment collection are enabled. Environment values are in ignored .env.production.local; never print or commit them. Public deployment verification follows.

Owner confirmed HDFC Bank, payee/account holder Bhupendra Singh Sisodiya, receiving UPI 8296908984-3@ybl. This is configuration supplied by owner, not bank verification. No owner admin grant has been performed. Real Android setup, payment matching, email verification/recovery and final operational/policy approvals remain.

## HTTPS and Android intake — 18 October 2026

Source 50a5760 is pushed. Latest preview READY: dpl_D5wL9Brz12NoCgr7xKqqdPmFNMdh at https://desertcow-lc5g3e4bi-potential-98.vercel.app/store.html (Vercel account sign-in protection). Public browsing/guest add-to-bag verified locally in browser; screenshot root .autocow/public-shop-preview.png. No live payment or device enrollment credentials were generated for the owner. Eleven checks, build and disposable real-DB observer test passed.

Owner selected their own gateway with Android observer, receiving UPI 8296908984-3@ybl, PhonePe or direct bank alerts. Exact displayed payee name, receiving bank and device remain required. Secure intake implementation and migration 002-observer.sql now exist in backend/gateway*.mjs. No fork source was vendored: its wire contract was reviewed and an isolated request-driven intake adapter was written. Pairing tokens are random/single-use/short-lived, signature headers mandatory, device secrets encrypted, alerts deduplicated and raw SMS text not persisted. Every alert remains review-required and cannot settle orders. Pending: owner-admin pairing interface, Android transport changes, reliable credit matching, checkout service, real device test and payments subdomain. Details: docs/GATEWAY-VERCEL.md.

Eleven checks pass; real DB synthetic observer verification passed for pairing reuse rejection, unsigned/tampered/revoked-device denial, deduplication and no automatic settlement. Synthetic device/token/events removed. Migration applied only to development DB. Public collection/bag is now visible without login and guest bag imports into an empty signed-in saved bag.

At 07:32 UTC, about six minutes after the requested wait began, desertcow.driftdrape.com returned HTTP 200 over validated HTTPS. Vercel DNS verification is configured-correctly with expected CNAME. Main domain still serves existing production storefront; development changes remain preview only. One-time delayed automation was not created: COUNT=1 had no future runs and COUNT=2 was rejected as exceeding one requested check. Check was completed within this session instead; no ongoing monitoring is needed.

## Latest owner inputs and hosted verification — 18 October 2026

Latest READY deployment: dpl_7HscMcpFhZMg4A7S7aMeBqvjbdM8, source 1cb55dc, https://desertcow-cjgmhwnqn-potential-98.vercel.app/store.html. Config endpoint verifies tax included, delivery 9900 paise, liveOrders=false and paymentConfigured=false. This is an authenticated Vercel preview, not public sales. No paid plan enabled.

Hostinger connector setup was rejected by automatic approval review because its skill requires nine persistent global MCP registrations beyond this DNS task's authorization. No settings were changed. Exact required DNS CNAME is documented below; owner can add it manually or explicitly authorize the broader connector setup. Relevant skill C:/Users/Neo/.codex/plugins/cache/openai-curated-remote/hostinger-connector/0.1.0/skills/hostinger/SKILL.md mandates all nine and a restart. Do not retry broad registration without owner approval.

100 jars per size were recorded once with an opening-stock audit. Prices include applicable taxes (owner confirmed); delivery ₹99 / 3–5 days in urban Udaipur, Jodhpur and Jaipur only. Exact eligible urban PIN codes remain to be mapped. Admin/support email and phone are recorded below. Owner requires Vercel-only hosting, authorizes driftdrape.com subdomains, and confirms Hostinger manages DNS. Owner is considering alternatives to the Android bank observer; recommended hosted payment-provider webhooks or manual bank verification for a small launch. Do not replace the requested gateway without the owner's selection.

Provisioned one free Neon development database, with account/commerce migrations applied; connected to development/preview only. Hosted preview dpl_Krk3Khtbt8Mg2XDH5LUHMoNVqRDW at https://desertcow-12htiq3dm-potential-98.vercel.app is READY/protected. Hosted signup, session cookie and persistent cart verified with synthetic data, then removed. Nine unit/API checks pass. Both jar images/full matki logo retained. Local visual preview on port 4180 remains running alongside original 4173; browser rendering verified.

Attached desertcow.driftdrape.com to Vercel project; ownership verified but DNS is invalid. Required record: CNAME desertcow → 81bb3e142de95717.vercel-dns-017.com. No apex/email records changed. Certificate is not issued yet. Proposed payments.driftdrape.com awaits an actual gateway service. Current gateway needs durable storage, request/queue-driven jobs and an external bank-credit event to work on Vercel. Its persistent SQLite/WhatsApp/Gmail daemons cannot be copied unchanged into Functions.

Live sales remain off: no approved business/privacy/refund details, final city PIN mapping, verified admin grant, email sender/reset or actual payment service/receiving UPI configuration. Stock is now 100 each (supersedes zero-stock notes below). Do not re-run tools/verify-database.mjs on this initialized inventory; it intentionally requires an empty disposable database. Use an isolated test DB/schema for further transaction tests. The stock initializer will not overwrite stock after orders or a prior initialization. STORE_LIVE remains unset/false. Owner tax approval should be stored as configuration while preserving the live-sales gate.

## Persistent commerce implementation — 18 October 2026

Branch `development-18-10-26`. Owner accepted Neon terms. Provisioned exactly one `free_v3` resource, `desertcow-development`, connected only to development/preview. Database and auth secrets are ignored environment values, never committed. Better Auth 1.7.10 + pg use the real database. Explicit migrations create account/session/rate-limit tables and commerce tables. `store.html` provides accounts, saved carts, quotes, checkout and order history; server has transactional/idempotent orders, locked stock deductions, separate admin identities, stock audit and fulfillment transitions. Both jar images/full matki logo remain. Home bag continues to account/shop.

Owner supplied admin/support email sisodiyasubscription@gmail.com, WhatsApp +91 8296908984, delivery ₹99. Stock, tax inclusion and PIN coverage remain unanswered. Stock is zero; STORE_LIVE and STORE_TAX_APPROVED remain unset/false. No account receives administration merely for registering the owner email. Owner must create their account and establish identity before the explicit user-ID admin grant.

Gateway cloned under root `.autocow/references/UPI-PaymentGateway` at 242969c61fead71de696cec27780ec3c7ddd700b. Added server-only create-payment adapter, allowlisted HTTPS checkout, raw-body HMAC/amount/currency/exact-ID matching and semantic replay handling. No gateway service exists in this environment. Its persistent SQLite/observers need separate hosting. Merchant creation routes use merchant ID, not a verified credential; protect the service before public production use. No actual payments tested. Pending prepaid stock is retained for reconciliation; do not automatically release it when gateway status is uncertain. Paid cancellations require reviewed refunds.

Verified nine unit/HTTP/API checks and real DB integration: signup/session, saved cart, price tampering, unauthorized admin and anonymous access, live gate, duplicate concurrent checkout, stock exhaustion, signed mismatched payments and replay. Disposable synthetic users/orders/events were removed and stock returned to zero. No real customer data was used. Authentication has no email sender yet; verification/reset remain a launch dependency. Current privacy copy is a development notice, not owner-approved final policy.

Next: verify hosted preview and browser, provide preview link, collect stock/tax/PINs, deploy and harden gateway with owner hosting choice, configure sender and verified admin, complete real payment/refund/delivery rehearsal and business/policy approvals before live sales.

## Ecommerce branch — 18 October 2026

Active branch: `development-18-10-26`, created at the owner's request. Existing backend has only preview APIs and no database. Reviewed the owner's UPI-PaymentGateway at commit 242969c61fead71de696cec27780ec3c7ddd700b; integration contract, transaction/security requirements and implementation scope are in `docs/ECOMMERCE-IMPLEMENTATION.md`.

Attempted to provision Neon Postgres plan free_v3 for preview/development only. Vercel requires owner acceptance of integration/provider terms; database creation has NOT completed. The owner has been given the Vercel Neon terms link. Gateway API/checkout URLs, admin/support, real stock, shipping and tax details are also requested. Do not claim accounts, persistence or real payments work yet. Current live deployment is unchanged. Next: after acceptance, retry the same provisioning command, verify one free database, pull secrets without printing values, then implement against the actual database and the supplied gateway contract.

## Full matki image as logo

The owner requested the entire supplied matki photograph as the website logo image, including jar, cloth, tag and background. They explicitly rejected the extracted cow/wordmark-only interpretation. Header/footer and favicon now use `desertcow-logo.jpg`, copied unchanged from the attachment, with contain sizing. Both terracotta and glass product images remain in their previously agreed sections. Public build includes the JPEG. Source d99c611 is pushed.

The earlier author-permission block is resolved: the owner connected GitHub and verified the commit email, and GitHub now attributes commits to clouddevops-singh. Deployment dpl_FHkgjBPf55TXRsvNHG21scdf8zEH is READY at https://desertcow.vercel.app, with immutable URL https://desertcow-2syx4qok2-potential-98.vercel.app. The full matki-photo logo is LIVE in header/footer and its downloaded bytes match the supplied JPEG exactly. Both jar designs and the hosted catalogue/delivery/checkout preview were reverified. No billing changes were made. Deployed source f56f3e5.

## Vercel deployment preparation

The owner requested a free Vercel deployment. Added an allowlisted static build, a Vercel Web Request/Response API adapter using the shared catalogue/pricing module, security headers and API rewrites. Both jar images are preserved. `npm run build` and all five API/commerce tests pass. The connected Vercel account reports Hobby, with no active trial. No paid features are enabled.

Deployment succeeded after the owner completed CLI sign-in. Live preview: https://desertcow.vercel.app. Vercel team Potential-98 was verified Hobby through the CLI API. Project ID prj_r7HNo0HIUYyy2V7L6kPRPQDamlOn; deployment dpl_wuUtazDS2eEDqrYbSPFDFJmxmj5B; deployed source commit 21cf357. Vercel reported READY and plan-default basic build resources. No upgrade, trial, paid add-on or custom-domain purchase was enabled.

Hosted verification passed: public homepage, both jar images, CSS/JS, three-product catalogue, Jaipur delivery lookup, unpublished batch 404 and server-priced ₹1,099 checkout preview. Browser checkout also completed successfully. Live orders/payments remain disabled. The stable URL works without a local server. Git auto-deployment is not connected; future updates currently require an explicit CLI deployment after tests.

## Current approved direction — version 0.4.0

The owner clarified that BOTH images are required: the supplied terracotta Rajasthan jar and the rounded glass reference with DesertCow replacing Native Milk. Keep them together: terracotta hero/story; reference glass shop/bag; both in packaging. This supersedes all earlier exclusive/single-image directions. Neither is a confirmed material-specific SKU.

Earlier notes below describe superseded iterations where they conflict with this direction.

## Latest update — version 0.3.0

The owner explicitly requested only the supplied rounded glass jar style with DesertCow replacing Native Milk, rejecting prior generated designs. All current website jar images now use one clean edited reference-style cutout. The hero, products, story, bag and packaging section share that visual. The two-material comparison is removed. Earlier terracotta/scenic assets remain historical files only and are not referenced by the live page. Final packaging remains a concept pending production confirmation. See docs/preview-reference.png for current browser evidence. Earlier notes below describe prior iterations.

## Current state

First brand/storefront preview built on 17 October 2026. English/Hindi content, owner-selected terracotta concept image, three configured sizes/prices, browser-local bag, launch-city check, honest empty batch lookup and server-priced non-persistent checkout preview. No payments or personal details are collected.

AutoCow root registry and isolation rules created. Code and release folders are independent projects. A private DesertCow Slack channel was created in Potential-98; IDs are in the root registry. The workflow and code repositories were created in the owner's selected GitHub account, pushed and verified private with default branch main. Release packaging/push is completed by the delivery session after this source commit.

## Verification

Run `npm test` from this project. Tests cover server-authoritative pricing, quantity/product validation, city restrictions, unconfigured live-order endpoints, checkout origin checks, refusal of personal details, report availability, malformed JSON and path traversal. Browser review is also required for visual and interactive behavior.

Initial verification: all three commerce/API tests passed with local loopback networking. Browser checks verified a 500 ml bag/₹1,099 checkout preview for Jaipur, Hindi switching and line breaks at a 390 px mobile viewport, loaded images, no horizontal overflow, unpublished batch messaging, and Udaipur launch eligibility. Desktop evidence is saved in `docs/preview-desktop.png`. Source push is not a hosted deployment.

## Remaining launch dependencies

Business identity/registration information, support and WhatsApp contact, supplier A2/bilona evidence, real reports and sampling/coverage mapping, actual terracotta samples and suitability/closure tests, final net weights/label artwork, delivery PIN codes/charges/timing, tax treatment, refund terms, payment provider, production data/admin/security design, domain and host.

## Next action

Packaging update: the owner additionally requested the rounded glass-jar reference for diversity. An original DesertCow glass concept now appears in the story section and a bilingual terracotta/glass comparison section. The hero and shop retain terracotta; no new product SKU or size-to-material mapping was added. Evidence: `docs/preview-packaging.png`. Latest source version is 0.2.0.

Review the storefront and brand concept with the owner; collect physical jar dimensions and supplier evidence. Select the live-commerce platform and hosting path after checking operational requirements. Do not enable live ordering by simply changing preview text or adding a fake payment button.

# Launch roadmap update — 19 October 2026

Expanded `docs/ROADMAP.md` into a full product launch plan covering customer discovery and surveys, substantiating product claims, brand and packaging approval, unit economics, inventory and delivery operations, readiness work for the existing website, launch marketing, rehearsal, soft launch and post-launch measurement.

## Completed

- Used the current project brief and deployment handoff as the planning baseline. The website and customer account flow exist; public ordering and payment collection remain disabled.
- Added sequencing, outputs, decision gates, a survey starter, suggested research methods with limitations, a go/no-go checklist and immediate owner actions.
- Kept the stated product, price, stock, shipping and three-city inputs clearly identified as owner-provided planning facts, and preserved the restriction against unsupported claims or concept imagery presented as actual product photography.

## Verification

- Reviewed `docs/BRIEF.md`, the prior `docs/ROADMAP.md`, `docs/HANDOFF.md`, `docs/BRAND.md` and `docs/LAUNCH-INPUTS.md` before editing.
- Documentation-only change; no application tests were run.

## Blockers and next action

- Launch date, budget and named workstream owners are not set.
- Seller/business details, supplier/process evidence, actual package specification, report coverage, approved label/policies, eligible delivery PIN codes and production payment/refund path remain launch dependencies.
- Owner should set the launch window/budget, then start the discovery survey and collect the operational evidence listed under “Immediate next actions” in `docs/ROADMAP.md`.
- Keep live orders and payment collection disabled until the roadmap's launch gate is approved.

Development domain: dev-desertcow.driftdrape.com attached to project with gitBranch codex/branding-preview-19-10-26. Owner will manually add Hostinger CNAME dev-desertcow -> 81bb3e142de95717.vercel-dns-017.com. DNS/certificate pending; alias creation must be retried and verified after propagation. Existing production domain unchanged.
