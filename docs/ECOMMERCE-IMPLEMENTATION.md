# Ecommerce implementation — development-18-10-26

The owner requested persistent customer accounts, carts, checkout, orders and integration of their UPI-PaymentGateway repository on 18 October 2026. This branch starts from the existing live brand preview. Do not deploy unfinished commerce over main or mark orders paid from browser callbacks.

## Existing implementation

- Local backend: `backend/server.mjs`; hosted preview API: `api/index.mjs`.
- Product/pricing module: `backend/catalog.mjs`.
- No persistent database, customer authentication or real order records existed before this branch.
- The browser cart uses localStorage; checkout returns a non-persistent preview reference.
- Existing public site remains a non-transactional preview until the new flow is configured, tested and approved for live orders.

## Selected implementation path

Keep the existing storefront and both approved jar images/full matki-photo logo. Add Vercel Functions backed by Neon Postgres on its explicitly free plan, initially attached only to preview/development environments. Use Better Auth for accounts and sessions in the store database, rather than custom password hashing. User-specified YOUPI gateway overrides a managed commerce/payment-provider choice; no Shopify/Stripe subscription is authorized.

Database provisioning was attempted with Neon plan `free_v3`, name `desertcow-development`, region `sin1`, auth disabled (Better Auth will own authentication), attached only to preview/development. Vercel returned `integration_terms_acceptance_required`. No database was provisioned. The owner must accept Neon's Marketplace/provider terms in the Vercel browser flow, then retry the same command and inspect the outcome to avoid duplicates. Do not install a paid plan or silently use an in-memory/JSON fallback.

## Data and functional scope

1. Customer users/accounts/sessions/verification managed by Better Auth; sign up, sign in/out, password reset and email verification with an actually configured email sender.
2. Saved delivery addresses; ownership checks on every read/write; secure cookie sessions, CSRF/origin checks and persistent rate limiting.
3. Product variants with server-owned integer paise prices, real on-hand and reserved stock, inventory adjustment audit trail.
4. Anonymous cart plus account-owned cart; validated quantities, durable cart persistence and explicit merge on sign-in without double counting.
5. Serviceable cities/PIN codes, approved delivery/tax rules, final server-calculated quote, checkout address validation.
6. Transactional orders and immutable line/price/address snapshots; customer history/detail pages; order creation idempotency bound to customer and request fingerprint.
7. Payment attempts linked to orders; hosted YOUPI checkout; signed raw-body webhooks; server reconciliation and auditable refund/review states.
8. Authenticated owner admin for inventory, fulfillment, order status/tracking and batch/report metadata. Do not infer admin privileges from an unverified email string.
9. Contact/support and reviewed policy pages; no invented seller/licence/support details.

## Gateway source review

Reference: owner's UPI-PaymentGateway repository, commit `242969c61fead71de696cec27780ec3c7ddd700b`. The ignored local reference clone is not a runtime dependency and has not been modified.

Reviewed `docs/DEVELOPER_INTEGRATION.md`, merchant SDK client, payment routes, state machine and webhook engine. The gateway is a separate persistent Node/SQLite/worker/observer system, not a set of stateless Vercel Functions. Use its existing public deployment if available; otherwise hosting its gateway/observers is a separate prerequisite. Do not clone its SQLite database into the storefront or claim observers are configured.

### Confirmed contract

- Create: server-to-server `POST /api/v1/payments`, identifying `X-Merchant-Id` and `Idempotency-Key`, with `orderId`, rupee `amount`, INR currency, return URL, optional customer and metadata.
- Response: `paymentId`, `orderId`, `amountPaise` (string), status and hosted `checkoutUrl`.
- Query: `GET /api/v1/payments/:id` includes IDs, amount/currency, method and public/internal status.
- Webhook: raw JSON signed with HMAC-SHA256 in `X-Gateway-Signature: sha256=<hex>`. Payload contains event, paymentId, orderId, amountPaise, currency, method and completedAt. Delivery ID and timestamp are separate headers.
- Browser events and return URLs provide UI feedback only. Payment confirmation must be server-verified.

### Integration requirements from source inspection

- Store amounts stay integer paise; only convert to a fixed two-decimal rupee string at the gateway boundary. Ignore all client-supplied prices and totals.
- Validate gateway response/payment status amount, currency, payment ID and gateway order ID against the stored payment attempt.
- The gateway may change an orderId to a `-R####` retry form after a terminal session. Persist the exact response orderId for each attempt; do not fulfill arbitrary order IDs or strip suffixes to select an order.
- Merchant ID is an identifier, not a secret authentication credential. Confirm deployed merchant API access protection/transport and allowed store origin with the gateway owner. Do not expose server secrets or pass customer delivery addresses as payment metadata.
- Validate returned checkout URL against the configured checkout origin to prevent redirects to arbitrary hosts.
- HMAC uses exact raw bytes with constant-time comparison before parsing. Gateway delivery timestamp/ID headers are not part of the signed body; they cannot independently establish authenticity/freshness.
- Deduplicate using stored payment identity/event transitions as well as delivery IDs. Handle concurrent deliveries in a database transaction; stock/fulfillment must not run twice.
- A COD/counter event must not mark a UPI order paid. Late or mismatched amounts, cancelled/expired orders and unexpected payment IDs go to review/reconciliation.
- Reserve inventory transactionally and release it on cancellation/expiry with a single auditable state transition. An unpaid order must not appear fulfilled.

## Required owner inputs

- Neon terms acceptance to create the free development database.
- Existing gateway public API and checkout URLs, merchant configuration and webhook secret set privately in environment settings; no secrets in chat.
- Admin identity and actual customer-support channels.
- Real opening stock for each size; delivery charges/coverage; final tax treatment for listed prices.
- Seller/business details and reviewed operational/policy content needed before a public sales launch.

## Verification before sales

Use real Postgres in integration tests. Verify account/session isolation, cart merge, cross-user address/order access denial, concurrent stock reservation, tampered prices, duplicate checkout requests, invalid/replayed/wrong-amount webhooks, gateway retries, payment return without verified payment, cancellation/release and admin access. Run a controlled end-to-end hosted payment/fulfillment rehearsal only with owner-approved gateway setup. A test double in a unit test is not evidence of a working live gateway.
# Implementation update — 18 October 2026

Free Neon resource is provisioned and connected to development/preview. Account/session and commerce schema is applied. Accounts, saved carts, price quotes, transactional orders, stock checks, admin access boundaries and UPI adapter are implemented. Synthetic database integration tests passed; this is not a live payment verification. Current owner inputs: support/admin sisodiyasubscription@gmail.com, WhatsApp +91 8296908984, shipping 9900 paise. Missing stock/tax/PINs, seller/policies, sender and running gateway keep live ordering disabled.

