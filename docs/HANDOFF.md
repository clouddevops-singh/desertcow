# Session handoff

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
