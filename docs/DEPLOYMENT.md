# Vercel preview deployment

The current app supports Vercel without a paid database, marketplace integration or payment service. The static storefront builds to `dist/`; `api/index.mjs` uses the same authoritative product catalogue/pricing rules as the local server. Vercel rewrites API requests to that function. Live ordering and payments remain disabled.

Run `npm run build` and `npm test` before deployment. `dist/` and `.vercel/` are ignored. Public build assets are allowlisted; historical concepts, internal docs, runtime data, private reports and secrets are not copied into the public output.

The connected account reported Hobby and no active trial on 17 October 2026. No upgrade, paid add-on, purchased domain or billing changes are authorized. The owner explicitly requested a free deployment after being informed of Vercel's Hobby commercial-use restriction. Vercel's terms still apply.

Intended target: Potential-98, project desertcow, standard Node runtime, free vercel.app address. Verify the account/team and deployment status before reporting a public URL. A local test pass is not evidence of a successful hosted deployment.

## Verified deployment

Latest update: full supplied matki photograph is live as header/footer logo. Deployment dpl_FHkgjBPf55TXRsvNHG21scdf8zEH (source f56f3e5), immutable URL https://desertcow-2syx4qok2-potential-98.vercel.app. READY; both logos loaded in the browser; exact JPEG bytes verified; both jar images and preview API flow pass. GitHub author identity was resolved by the owner's GitHub connection and verified email. Earlier deployment details below are historical.

- URL: https://desertcow.vercel.app
- Immutable deployment: https://desertcow-atkfukm2x-potential-98.vercel.app
- State: READY; target: production environment serving the non-transactional preview.
- Source: 21cf357; project: prj_r7HNo0HIUYyy2V7L6kPRPQDamlOn.
- Build: plan-default basic machine; no dependencies or paid integrations added.
- Public verification: homepage and assets 200; catalogue has three sizes; delivery lookup works; missing report returns honest 404; browser and HTTP checkout preview returns ₹1,099 for a 500 ml jar in Jaipur and no final payable amount.
- GitHub automatic deployment is not configured. Use the authenticated CLI from this linked project folder for future deployments. The preview can remain online independently of the local server.
