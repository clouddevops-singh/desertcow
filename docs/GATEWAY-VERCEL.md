# DesertCow gateway adaptation

Owner chose their own gateway to avoid processor gateway fees, with an Android observer initially. Receiving UPI: `8296908984-3@ybl`; owner supplied payee/account holder Bhupendra Singh Sisodiya and HDFC Bank. The receiving account relationship is not independently verified. PhonePe or direct bank alerts are proposed. No UPI PIN, OTP or banking credentials are needed by this code.

## What is implemented

Request-driven, PostgreSQL-backed Android enrollment and observation intake, inside the project backend. Compatible observation HMAC is SHA256 of `raw JSON + ':' + timestamp` using the paired device key, with X-Device-Id, X-Timestamp and X-Signature headers. Signatures are mandatory, with a 60-second clock window. Enrollment uses a database-hashed, short-lived, single-use random token; no built-in fallback tokens. Device keys are authenticated-encrypted at rest with a context-derived server key. Duplicate raw observations from one device are ignored. Raw SMS text is not stored; only minimum parsed evidence and a body hash are retained.

Every accepted alert remains `REVIEW_REQUIRED`, `paymentConfirmed=false`. An authenticated observer proves that a registered phone sent an alert; it is not bank settlement proof. This intake never marks a store order paid and does not expose a payment QR. No real payment has been tested.

## Fork review

Reviewed clouddevops-singh/UPI-PaymentGateway at 242969c61fead71de696cec27780ec3c7ddd700b. Its SQLite synchronous repositories, queue timers and continuously running WhatsApp/Gmail processes need redesign for stateless Vercel Functions. The Android route accepts unsigned events when signature headers are absent; pairing accepts fallback/shared tokens. The adaptation rejects both behaviors. The fork also has Java and Kotlin observer variants; confirm which APK/source is being used before claiming transport compatibility. Its heartbeat is unsigned and Java SMS events sign using the old message timestamp: the client must be updated to sign each transmission with the current transport timestamp, while keeping the SMS timestamp in the body.

## Next work

1. Confirm payee name, receiving bank and dedicated Android device/app; review a redacted real credit-alert format.
2. Build the observer from reviewed source; mandatory signed heartbeat, current transport timestamps, durable retry queue and filtering to relevant bank alerts. Never forward unrelated personal messages.
3. Create a private one-time pairing flow after owner administrator identity is verified. Never put pairing/device secrets in Git, Slack or public links.
4. Add checkout sessions with durable expiry, amount/currency/receiving-account and transaction-reference matching; ambiguous or duplicate-reference alerts stay pending review. Avoid matching payments by amount alone.
5. Use a separate development database/schema for payment tests. Validate replay, forged sender/text, wrong recipient, duplicate UTR, stale credits, concurrent same-amount orders, offline retry and late-credit reconciliation.
6. Deploy the gateway project and connect payments.driftdrape.com after the actual checkout service is ready. Real collection stays disabled until verification and operational approval.

Existing service routes: POST /api/v1/pollers/android/pair, POST /api/v1/pollers/android/events, POST /api/v1/observers/sms, POST /api/v1/pollers/android/heartbeat. GET /api/v1/health honestly reports payments disabled.
