# Vercel preview deployment

The current app supports Vercel without a paid database, marketplace integration or payment service. The static storefront builds to `dist/`; `api/index.mjs` uses the same authoritative product catalogue/pricing rules as the local server. Vercel rewrites API requests to that function. Live ordering and payments remain disabled.

Run `npm run build` and `npm test` before deployment. `dist/` and `.vercel/` are ignored. Public build assets are allowlisted; historical concepts, internal docs, runtime data, private reports and secrets are not copied into the public output.

The connected account reported Hobby and no active trial on 17 October 2026. No upgrade, paid add-on, purchased domain or billing changes are authorized. The owner explicitly requested a free deployment after being informed of Vercel's Hobby commercial-use restriction. Vercel's terms still apply.

Intended target: Potential-98, project desertcow, standard Node runtime, free vercel.app address. Verify the account/team and deployment status before reporting a public URL. A local test pass is not evidence of a successful hosted deployment.
