# ANTIQUARKZ CATENATIONS website
## Run (PowerShell, Node 22+)
    npm ci
    npm run dev        # http://localhost:3000
    npm run typecheck; npm run lint; npm test; npm run build
## Deploy (Cloudflare Pages, only when you approve)
Build command `npm run build`, output `out`, Node 22. Set NEXT_PUBLIC_SITE_URL to the real address and rebuild. Custom domain: Pages project > Custom domains, then update that variable.
## Contact form
Add RESEND_API_KEY, CONTACT_FROM (sender verified in Resend, which generally needs your own domain) and CONTACT_TO as Pages secrets, then redeploy. `npm run dev` does not run functions/, so the form shows as unconfigured. Add a Cloudflare rate-limiting rule or Turnstile before launch.
## Test record
Typecheck passed. Lint: 0 errors, 4 warnings. 4/4 tests passed (email provider mocked). Static build passed. npm audit: 0 vulnerabilities.
Not done: browser, responsive, theme, menu, accessibility and performance testing; run on Windows; live email.
## Limitations
No Motion or Lucide (CSS animation only). Projects share one page with anchors. CSP allows inline scripts for the static export. Legal pages are drafts. Project descriptions come from the brief and need your confirmation.
