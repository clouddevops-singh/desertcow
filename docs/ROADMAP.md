# DesertCow roadmap

The owner authorized implementation on 17 October 2026. This roadmap separates a reviewable brand/store preview from the operational work required for live sales. Dates remain unset until the owner supplies the launch target, budget and external-service availability.

| Phase | Deliverables | Acceptance / dependency | State |
| --- | --- | --- | --- |
| 1. Foundations | Registry, isolated repositories, session handoffs, task reservations, release manifests, Slack channel | Independent sessions can identify the right project; no shared active-project state | Initial implementation |
| 2. Brand direction | Terracotta palette, wordmark usage, visual concept, English/Hindi voice, photography and packaging briefs | Owner reviews visual direction; final original print artwork and native-language review remain | Concept ready |
| 3. Shop preview | Responsive storefront, three sizes/prices, bilingual copy, bag, city eligibility, batch lookup and server-priced checkout preview | Browser review, API tests, no fabricated trust signals or live payment collection | Initial implementation |
| 4. Operations | Supplier evidence, lab/report mapping, filling/sealing SOP, jar and shipping trials, stock/batch model, support policies | Owner supplies documents and physical test results; business requirements reviewed with relevant professionals | Pending owner inputs |
| 5. Live commerce | Chosen platform/hosting, durable database, inventory reservation, authenticated admin, prepaid provider and verified webhooks, COD serviceability, WhatsApp link, order notifications | Test payments/refunds; idempotency; stock concurrency; privacy/access controls; approved business/delivery settings | Not started |
| 6. Launch assets | Actual jar photos, signed-off labels, first social posts, product listings and support scripts | Real production samples and reviewed claims; no concept imagery presented as a real product | Briefs and copy drafts |
| 7. Launch | Domain, HTTPS, backups, monitoring, policy pages, end-to-end delivery rehearsal, release artifact and rollback | Review launch gate; successful checkout-to-delivery rehearsal in each city | Pending |
| 8. Improve | Sales, delivery, feedback, conversion and repeat-purchase measurement | Consent/privacy-aware analytics and real order evidence | After launch |

## Recommended launch scope

One product range and three sizes; English/Hindi; three cities with explicit PIN-code coverage; guest checkout; prepaid and eligible COD; batch lookup; order confirmation/tracking; small authenticated admin for inventory, batches, reports and orders; support and policy pages. Defer subscriptions, loyalty, marketplaces and mobile apps until fulfillment works reliably.

## Commerce architecture decision

18 October: custom commerce now uses free Neon Postgres and Better Auth on development-18-10-26. Hosted accounts/saved carts and database order/stock/webhook boundaries are verified. Phase 5 remains incomplete until real payment service, sender, admin identity, seller/policies and city PIN mapping are configured. Owner confirmed 100 jars per size, tax-inclusive prices and ₹99 / 3–5 day urban delivery.

Current code is a dependency-free Node HTTP preview. It is deliberately easy to run and inspect. It is not a production order-management system. Before live commerce, choose between a managed commerce platform and a custom service with durable transactional storage. Prefer managed commerce if its INR payments, shipping and batch-traceability requirements fit; custom integration needs explicit maintenance capacity. Do not extend a JSON file into a production inventory database.

## Launch gate

- Verified business/seller identity, applicable registrations/licence information and reviewed product/label requirements.
- Documented source/process and reviewed claims; real batch/report records.
- Approved food-contact jar, inner seal, fill quantity, net weight, shelf-life and transit handling.
- Approved tax/price treatment, shipping areas/charges, cancellation/refund terms and support contacts.
- Real payment-provider account, signed webhook verification, duplicate-event handling, refunds and reconciliation tests.
- Durable orders/inventory, concurrent reservation tests, access-controlled admin, backups and audit trail.
- Successful prepaid/COD/support and physical fulfillment rehearsals across all three cities.
- Approved actual photos/copy, responsive/accessibility review, production deployment and rollback verification.

This checklist is a planning record, not a determination of legal compliance. Verify applicable requirements with current official guidance and qualified reviewers during the operations phase.
