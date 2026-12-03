# Aahana Shukla — Portfolio

React 18 + Vite + TypeScript frontend and a separate Node.js/Express TypeScript contact API. The interface uses a light floral palette, rose and sage accents, Fraunces display headings, and Inter/Outfit body and interface typography, with a dark theme available from the header. Dedicated pages introduce the person, the work, the thinking, and a direct way to start a conversation. Fonts and the supplied personal portrait are served locally. Both themes respect reduced motion and keyboard navigation.

## Start locally

Use Node.js 22.19+ and npm. Run from the repository root:

```powershell
npm ci
Copy-Item client/.env.example client/.env
Copy-Item server/.env.example server/.env
npm run dev
```

Open http://127.0.0.1:5173. The API listens on port 3000. Vite proxies `/api` to the API, so leave `VITE_API_URL` empty locally. The frontend source entry is now `client/index.html`; the former root HTML and legacy JavaScript/CSS/server have been replaced. Open the application through Vite, rather than opening the HTML directly.

If npm on Windows fails with `ERR_INVALID_ARG_TYPE` for its shell, use this setting in your current PowerShell session before running npm scripts:

```powershell
$env:npm_config_script_shell = "$env:SystemRoot\System32\cmd.exe"
```

## Commands

```text
npm run dev             Frontend and API, with reload
npm run build           Type-check and build both workspaces
npm run lint            ESLint, zero warnings
npm test                Contact API tests with mocked mail delivery
npm run test:browser    Browser interaction tests (start npm run dev first)
npm run format          Format source and configuration
npm run format:check    Check formatting
npm start               Production API only
npm run preview -w client  Preview client production build
```

Browser tests use the installed Google Chrome browser through Playwright; no bundled browser download is required. These tests intercept contact requests and never send emails. API tests cover validation, sanitization, HTML escaping, both messages, reply-to, honeypot, allowed origins, body limits, rate limiting, provider failures, and partial success. Live delivery requires the configuration below.

## Structure

```text
Portfolio-Aahana/
├── client/
│   ├── public/
│   │   ├── Aahana_Shukla_Resume.pdf
│   │   ├── portrait-source.jpeg
│   │   ├── og-image.png
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/       Architecture, ContactForm, Reveal
│   │   ├── data/portfolio.ts All editable resume facts and project URLs
│   │   ├── pages/           Home, NotFound (lazy 404 route)
│   │   ├── main.tsx
│   │   └── styles.css
│   ├── index.html
│   ├── .env.example
│   └── vite.config.ts       Asset base, API proxy, generated SEO files
├── server/
│   ├── src/                app, config, mail, index, tests
│   ├── .env.example
│   └── tsconfig.json
├── deploy/                 Nginx, PM2, Render examples
├── tests/                  Playwright interaction checks
├── .github/workflows/ci.yml
├── vercel.json
├── package.json
└── package-lock.json
```

Builds generate `client/dist` and `server/dist`. The build generates `robots.txt` and `sitemap.xml`, resolves canonical/social URLs, and includes JSON-LD Person data. The actual resume is included in `client/public`, with a preview link and a named download. Replace that PDF to update it; keep its filename stable.

## Environment variables

Never put secrets in a `VITE_` variable: frontend environment values are public at build time. All actual `.env` files are ignored; examples are tracked.

| Frontend variable | Local/default             | Production                                                                                                 |
| ----------------- | ------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `VITE_API_URL`    | Empty (Vite proxy)        | HTTPS API origin, e.g. `https://your-api.onrender.com`; empty only with a same-origin `/api` reverse proxy |
| `VITE_BASE_PATH`  | `/`                       | `/` on Vercel; `/Portfolio-Aahana/` for the original GitHub Pages path                                     |
| `VITE_SITE_URL`   | Original GitHub Pages URL | Full public portfolio URL including trailing slash; rebuild after changing                                 |

| Server variable          | Purpose                                                                                                                                                                       |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                   | HTTP port; defaults to 3000; hosting provider may set it                                                                                                                      |
| `CLIENT_ORIGIN`          | Comma-separated exact frontend origins, without paths/trailing slashes. Local example allows localhost and 127.0.0.1. Set only your HTTPS production origin(s) in production. |
| `MAIL_TO`                | Your notification inbox; defaults to `aahanashukla54@gmail.com`                                                                                                               |
| `MAIL_FROM`              | Sender on your verified domain, e.g. `Aahana Shukla <hello@yourdomain.com>`                                                                                                   |
| `RESEND_API_KEY`         | Resend sending API key; server only                                                                                                                                           |
| `SMTP_HOST`, `SMTP_PORT` | Optional fallback host/port; port defaults to 587                                                                                                                             |
| `SMTP_SECURE`            | `true` for implicit TLS (usually port 465); `false` for STARTTLS (usually 587)                                                                                                |
| `SMTP_USER`, `SMTP_PASS` | SMTP credentials; server only                                                                                                                                                 |
| `TRUST_PROXY_HOPS`       | Defaults to 0; set 1 only behind exactly one trusted proxy such as the sample Nginx config. Confirm your host's proxy topology.                                               |
| `NODE_ENV`               | Set `production` on hosted servers                                                                                                                                            |

## Enable real email

1. Create a Resend account and add a domain you control in the Domains dashboard. Add the DNS records Resend provides (including SPF/DKIM) and wait for verification. See [Resend Node SDK documentation](https://github.com/resend/resend-node).
2. Create an API key with sending access to that domain. Put it in `server/.env` as `RESEND_API_KEY`. Set `MAIL_FROM` to an address on that domain, and `MAIL_TO` to your inbox. A Gmail address can receive notifications, but is not your verified sending domain.
3. Set `CLIENT_ORIGIN` to your exact website origin; for the original GitHub Pages address this is `https://aahana-0204.github.io`, without `/Portfolio-Aahana`.
4. Optional: configure all SMTP variables to enable fallback when Resend is unavailable. With no Resend key, configured SMTP becomes the primary transport. Confirm the SMTP provider permits your sender address and outbound SMTP connections on your hosting plan.
5. Restart the API. `GET /api/health` should report `mailConfigured: true`. This reports configured transport, not provider reachability or DNS verification.
6. Submit the contact form using an email address you own. Verify both the notification and the branded auto-reply, then reply to the notification and check that its Reply-To is the visitor. Inspect the Resend logs and spam folders if delivery is delayed.

A notification failure returns an error; no confirmation is sent. If only the confirmation fails after the notification succeeds, the response explains that your message was received, avoiding a duplicate submission. With no mail credentials, the form returns an honest unavailable message and a direct email address. Provider acceptance does not guarantee inbox placement. SMTP fallback after an ambiguous network timeout can duplicate a message; for high-volume operation add durable delivery IDs and a queue.

The API uses Zod, Helmet, exact-origin CORS, a honeypot, body-size limits, plain-text sanitization and HTML escaping, plus 5 submissions per IP per 15 minutes. CORS is not bot authentication. The in-memory rate limiter is appropriate for one API process; use a shared rate-limit store before scaling to multiple instances. Configure proxy trust according to [Express guidance](https://expressjs.com/guide/behind-proxies/).

Test health and validation locally (these do not send email):

```powershell
Invoke-RestMethod http://127.0.0.1:3000/api/health
Invoke-RestMethod http://127.0.0.1:3000/api/contact -Method Post -ContentType application/json -Body '{"name":"A","email":"invalid","message":"short"}'
```

The second command should return HTTP 400. To test delivery, submit a valid form with your own email after configuring the provider.

## Deploy: Vercel frontend + Render or Railway API

No deployment or external account changes are made by this migration.

### Vercel

Import this repository, keeping the project root at the repository root. `vercel.json` builds `client` and publishes `client/dist`, with SPA navigation fallback. Set `VITE_BASE_PATH=/`, `VITE_SITE_URL` to your final frontend URL, and `VITE_API_URL` to the API HTTPS origin before building. Changes to Vite variables require a fresh deployment. Verify resume download, `/missing-page`, and the form after deployment.

### Render

Create a Node web service from the repository root, or use `deploy/render.yaml` as a Blueprint path. Build: `npm ci && npm run build -w server`. Start: `npm run start -w server`. Health endpoint: `/api/health`. Set Node 22.19+ and the server variables above. Use `NODE_ENV=production`, your Vercel origin in `CLIENT_ORIGIN`, and provider credentials. Check the proxy hop count before setting `TRUST_PROXY_HOPS=1`. Free plans can sleep and introduce a cold start; use a suitable paid service for consistently responsive contact delivery.

### Railway

Create a service from this repository. Set the same build/start commands and server environment values as Render. Use the provider-assigned `PORT`, attach an HTTPS domain, and set that domain as the frontend `VITE_API_URL`. Configure health checks to `/api/health` and verify its proxy topology before enabling trust proxy.

### VPS: Nginx + PM2

Copy the checkout to `/var/www/aahana-portfolio`. Install Node 22.19+, Nginx, and PM2. Run `npm ci` and `npm run build` with `VITE_BASE_PATH=/`, your final `VITE_SITE_URL`, and an empty `VITE_API_URL` (same-origin reverse proxy). Create `server/.env`, restrict its permissions, and set `CLIENT_ORIGIN` to your HTTPS domain. Start `pm2 start deploy/ecosystem.config.cjs`, then `pm2 save` and configure `pm2 startup` as instructed by PM2.

Replace the sample domain and certificate paths in `deploy/nginx.conf`, provision a TLS certificate, test with `nginx -t`, and reload Nginx. The sample overwrites forwarded IP headers and assumes one proxy. Restrict public access to port 3000 so requests reach it through Nginx. Build and deploy `client/dist`, not the old repository root.

### Keep GitHub Pages instead

GitHub Pages can host only the frontend; host the API separately. Build with `VITE_BASE_PATH=/Portfolio-Aahana/`, your existing URL in `VITE_SITE_URL`, and the hosted API in `VITE_API_URL`. Publish `client/dist` using your Pages workflow. Copy the generated `index.html` to `404.html` in that output for client-side fallback (GitHub Pages still reports HTTP 404 on those paths). The one-page section links work directly. Do not publish the source root or `.env` files.

## Decisions and manual configuration

- All resume facts live in `client/src/data/portfolio.ts`. Supplied bullets and dates are retained; no unsupported company location or fifth service name is invented.
- The project links are now verified against the project GitHub READMEs: ShowSpark uses `Aahana-0204/ShowSpark` and `https://showspark.vercel.app`; LAW-AI uses `Aahana-0204/LAW-AI` and `https://frontend-lilac-five-64.vercel.app`. Both live demos returned HTTP 200. The separate LawAI repository homepage returned 404 and is not used.
- The supplied personal photo is served locally as portrait-source.jpeg. Its original file is preserved; CSS clips only the surrounding screenshot border for the homepage and About page. Natural colours are retained without filters or changes to facial or body details. Fonts use Fontsource Latin subsets, with no runtime Google Fonts request. The only above-the-fold image is eager-loaded with fixed dimensions; there are no offscreen gallery images to lazy-load.
- The architecture explorer and LAW-AI graphic are simplified project illustrations, not live production telemetry.
- React Router loads the homepage immediately and lazy-loads the Work, About, Experience, Contact, case-study, and 404 pages. Shared navigation, footer, persisted themes, route-specific metadata, and scroll restoration keep the experience coherent. Framer Motion handles reveals and reading progress. Dark/light preference persists; system preference is used initially. Reduced motion disables decorative animation. Tailwind is available alongside bespoke CSS.
- Set provider credentials, verify your sending domain, and configure production origins and the final SEO URL before going live. Project repository and demo links have been resolved. No keys or DNS changes can be inferred from this checkout.
- Lighthouse scores depend on the final host and device. Measure the production build; the target is 95+ across performance, accessibility, best practices, and SEO. Do not interpret build success as a measured Lighthouse score. Any actual local audit results are recorded in the handoff.

## Verified locally — 2 December 2026

- Production client/server builds, ESLint, and formatting checks passed.
- 15 contact API tests and 3 Playwright browser tests passed. Browser checks cover mobile navigation, theme persistence, resume PDF delivery, architecture keyboard controls, validation, success/failure feedback, and the 404 route.
- Production browser checks found no page errors or failed asset requests, and no horizontal overflow at widths 320, 375, 768, 1024, and 1440.
- Final Lighthouse mobile simulation on the local production preview: **97 Performance / 100 Accessibility / 100 Best Practices / 100 SEO**, with LCP 2.3 seconds and TBT 130 ms. Local HTML/JSON reports are in ignored `reports/lighthouse-mobile.report.*`; rerun against the deployed origin to measure hosting/network behavior.
- `npm audit` reported zero known vulnerabilities at verification time.
- The bundled PDF matches the supplied resume byte-for-byte. Gmail SMTP authentication and a contact-form delivery test succeeded: both the notification and branded confirmation were accepted by the configured mail transport. Inbox placement and production hosting still require verification.

## Deployment follow-up

`client/.env` and `server/.env` are created locally for development and ignored by Git, Docker, and Vercel uploads. Email credentials and the Gmail sender are configured only in the local ignored environment file. Do not commit or upload this file; production credentials belong in the hosting service environment settings.

The root `Dockerfile` packages only the production API runtime and can be used by Railway or Render. Configure `CLIENT_ORIGIN`, `MAIL_TO`, `MAIL_FROM`, and `RESEND_API_KEY` in the hosting service. Use its assigned `PORT`, and set the deployment health check to `/api/health`. The Docker image has not been built locally unless explicitly noted in a later verification result.

Deployment account constraint: do not deploy this portfolio to the Vercel `caumangratani` account or `umang-ratanis-projects` workspace. The owner will sign in to their own account. Recheck `vercel whoami` before linking or deploying. The Railway CLI currently requires reauthentication; no Railway project has been created or linked.

## Multi-page portfolio

| Route                         | Content                                                                |
| ----------------------------- | ---------------------------------------------------------------------- |
| `/`                           | Personal introduction, selected work, approach, strengths, recognition |
| `/work`                       | Five projects; All, Full Stack, AI, CRM, and Web App filters           |
| `/work/mehta-controldesk`     | Featured client CRM, public sign-in preview, read-only Tally workflow  |
| `/work/groweasy-csv-importer` | CSV import, AI mapping, validation, and export workflow                |
| `/work/bizgenix-crm-website`  | Product website, enquiry and scheduling journeys                       |
| `/work/showspark`             | ShowSpark case study, implementation notes, interactive architecture   |
| `/work/law-ai`                | LAW-AI case study, retrieval flow, implementation notes                |
| `/about`                      | Background, education, toolkit, leadership, coding profiles            |
| `/experience`                 | Professional timeline and achievements                                 |
| `/contact`                    | Direct email, social links, and the contact form                       |

The copy conveys curiosity, care, and an invitation to thoughtful conversation without making explicit opportunity or referral requests. Resume facts, dates, and impact bullets remain in the typed portfolio data file. Project covers use screenshots of the actual public applications rather than invented mockups.

Contact form improvements cover stale validation errors, inline server feedback, and unexpected HTML responses: an HTTP 200 without the expected JSON payload no longer clears the message or claims delivery. Mobile navigation supports Escape and restores focus. Known-invalid coding profile URLs have been replaced with the verified URLs. Every route has its own title, description, and canonical URL; unknown routes use noindex. Static hosting still controls HTTP status codes.

The responsive browser suite covers thirteen interaction flows, including all ten pages at 320, 360, 768, 1280, and 1440 pixels, and enlarged text. Project checks cover filters, client source-link privacy, workflow keyboard navigation, and preserved existing case studies. Mocked browser submissions do not send real email. The 18 API tests remain in place. Local audit artifacts are excluded from lint, formatting, source control, and deployment uploads.

The original portrait remains unchanged at `client/public/portrait-source.jpeg`. The displayed `portrait-natural.webp` and JPEG fallback use a screenshot-border crop and small global colour, contrast, brightness, and sharpening adjustments. There is no face retouching, body alteration, generated detail, or replacement background. Reproduce the assets with the optional Pillow script `scripts/enhance-portrait.py`; see `design/portrait-edit.txt`.

## GitHub Pages publishing

The `Deploy portfolio` workflow builds the client with `/Portfolio-Aahana/` as its asset base and uploads `client/dist`. `npm run build:pages` creates entries for all ten pages, route-specific static metadata, and a 404 fallback. GitHub Pages must use GitHub Actions as its publishing source.

The homepage and Contact page include a message box with name, email, optional phone number, and message. On GitHub Pages, `VITE_CONTACT_MODE=formsubmit` posts directly to FormSubmit's HTTPS AJAX endpoint, which forwards submissions to `aahanashukla54@gmail.com`. The owner must click the one-time FormSubmit activation email before forwarding works. No API key or SMTP password is shipped to the browser. The visitor's email is the reply-to address, and phone is included in the notification. FormSubmit handles transport/spam filtering; the form also sends a honeypot field. AJAX does not promise an automatic confirmation email. A rejected or unrecognized response keeps the form filled and displays an error.

Set the repository Actions variable `PORTFOLIO_API_URL` to a deployed HTTPS API origin to use the existing Express API instead, then redeploy and configure `CLIENT_ORIGIN` on that server. Local development uses that API through the Vite proxy. Both transports include contact details; the API validates optional phone numbers and includes them in plain-text and HTML notification emails.

## Project verification and motion

All project content lives in `client/src/data/portfolio.ts`; routes and sitemap entries derive from that data. `ProjectCard`, `CaseStudy`, and `ProjectFlow` share it. Mehta is first and larger. Live Demo and GitHub buttons are available only for personal projects (GrowEasy, ShowSpark, and LAW-AI). Client and company projects show images and descriptive case studies only, without external demo or source links. Screenshots show actual public pages, never authenticated client records. Existing ShowSpark and LAW-AI dates and implementation bullets remain.

Verified from READMEs, manifests, source, Aahana-authored commits, and public UIs:

- **Mehta ControlDesk:** Next.js/Node/PostgreSQL CRM, customer/item masters, enquiries, quotations, sales orders, permissions, audit/revisions, read-only TallyPrime import and reconciliation. Aahana's contribution is described as collaborative. Preview is a screenshot of the public sign-in screen.
- **GrowEasy CSV Importer:** `Aahana-0204/groweasy-csv-importer`; Next.js/TypeScript, Gemini-assisted mapping with a rule fallback, virtualized preview, batching/retries, skipped-row review, and CSV export. Live: `https://frontend-omega-nine-qvzgnc29gh.vercel.app`.
- **Bizgenix AI CRM website:** Next.js/TypeScript, separate enquiry journeys, calendar-first booking, CRM registration handoff, and PostgreSQL/provider integration code. Provider implementation was reviewed; real delivery and external scheduling were not exercised.

Dates for the three new projects, Mehta's city, imported ledger/item counts, and business-impact metrics were not independently established, so they are omitted. No placeholder screenshots are used. Mehta's preview deliberately shows only public sign-in; use a client-approved, redacted internal screenshot if available. Research copies and audit artifacts stay ignored under `reports/`.

Motion uses the existing Framer Motion dependency and CSS transforms/opacity: rotating hero roles, staggered text, background drift, viewport reveals, counters, card lift/tilt/zoom, badge hover, route entry, sticky navigation and scroll progress. Reduced-motion visitors get static roles, final counters, and disabled decorative motion. Contact and resume behavior remain available.

## Rose studio portfolio and profile highlights

The light theme pairs ivory paper with flowing rose and lavender gradients, Fraunces editorial headings, and Inter/Outfit interface text. The homepage uses an asymmetric introduction with clear actions and profile buttons beside the original portrait in an arched paper frame. Project previews are larger, with Mehta featured first; profile destinations have their own rose, sage, and peach panels. All inner pages share the same typography, navigation, spacing, and surfaces. Existing project, experience, education, skills, leadership, recognition, and contact content remains. Personal projects retain demo and repository links; company/client work remains preview-only.

Three existing profile URLs are sourced from `portfolio.ts`, combined in `data/profiles.ts`, and displayed in four homepage locations: hero buttons, a dedicated profile garden, the conversation section, and the footer. The same components also make profiles easy to find on About and Contact. Links open in separate tabs with `noopener noreferrer`; no additional profiles or activity metrics are invented.

The botanical feeling comes from flowing curves, soft color, asymmetric surfaces, and slow aura motion rather than literal flower illustrations. Staggered reveals, hover lifts, chip transitions, and counters honor reduced-motion preferences. The portrait assets are unchanged: no regenerated face, body retouching, skin smoothing, or new background is used. Its proportions remain intact within the decorative frame.

A warm dark theme is still available. Message forms and delivery transports are preserved; FormSubmit forwarding still requires the recipient's one-time email activation.
