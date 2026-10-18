# DesertCow

A Rajasthan-rooted ghee storefront and commerce foundation. One planned A2 bilona cow ghee range, in 250 ml, 500 ml and 1 litre. Both owner-selected visuals are used: the terracotta Rajasthan jar and the rounded glass reference with DesertCow branding.

## Run

Install Node 22.16 or newer and run `npm ci`. Pull the linked development environment into `.env.local`, then run `npm start`. Run `npm test` and `npm run build` for checks. Database schema setup is an explicit `npm run db:migrate` operation against the dedicated development database.

The frontend is in `frontend/`, the HTTP/API server in `backend/`, and business/brand/launch documents in `docs/`. The server binds to loopback by default. Set `HOST` and `PORT` through the process environment when needed.

## Preview boundaries

The development branch adds PostgreSQL-backed accounts, sessions, saved carts, authoritative quotes, transactional orders and inventory, role-controlled operations and a signed UPI notification adapter. Open `/store.html` for the account/shop experience. The original brand page and both jar concepts remain.

Live ordering stays disabled until approved business, delivery, privacy, tax and payment setup is complete. Stock starts at zero. A gateway repository alone is not a running payment service: gateway hosting, merchant configuration and real payment/reconciliation tests remain. Email verification and password recovery require a configured sender. No fabricated reports, reviews or certifications are included.

The A2/bilona product positioning comes from the owner and remains subject to supplier documentation review. Packaging visuals are concepts. Actual jars, seals, capacities, labels, net weights and delivery protection must be verified before production printing or sales.

Read `docs/ROADMAP.md` for the complete delivery scope and `docs/HANDOFF.md` for the next session. Release snapshots are managed from the AutoCow workflow root.

## Vercel

Run `npm run build` for the allowlisted static output in `dist/`. The checked-in Vercel configuration routes API requests to the shared-catalogue serverless preview adapter. See `docs/DEPLOYMENT.md` for target, plan and verification constraints. A successful build does not mean a deployment exists.
