# DesertCow

A Rajasthan-rooted ghee storefront and commerce foundation. One planned A2 bilona cow ghee range, in 250 ml, 500 ml and 1 litre. Both owner-selected visuals are used: the terracotta Rajasthan jar and the rounded glass reference with DesertCow branding.

## Run

Install Node 22 or newer, then run `npm start` from this folder. Open the Local URL printed by the server. No dependency installation is needed. Run `npm test` for API and commerce validation.

The frontend is in `frontend/`, the HTTP/API server in `backend/`, and business/brand/launch documents in `docs/`. The server binds to loopback by default. Set `HOST` and `PORT` through the process environment when needed.

## Preview boundaries

This is a functional local preview, not a live shop. The cart, language switch, city eligibility, server-priced checkout preview and batch search work. Checkout creates a non-persistent preview reference, accepts no personal information, and collects no money. COD, prepaid payment and WhatsApp order placement require configuration before launch. There are no fabricated reports, reviews or certifications.

The A2/bilona product positioning comes from the owner and remains subject to supplier documentation review. Packaging visuals are concepts. Actual jars, seals, capacities, labels, net weights and delivery protection must be verified before production printing or sales.

Read `docs/ROADMAP.md` for the complete delivery scope and `docs/HANDOFF.md` for the next session. Release snapshots are managed from the AutoCow workflow root.

## Vercel

Run `npm run build` for the allowlisted static output in `dist/`. The checked-in Vercel configuration routes API requests to the shared-catalogue serverless preview adapter. See `docs/DEPLOYMENT.md` for target, plan and verification constraints. A successful build does not mean a deployment exists.
