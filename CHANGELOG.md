# Changelog

All notable changes to Budget Buddy, newest first. Dates are deployment dates.

## 2026-12-04 — Apple design pass (local review)

- Added `DESIGN.md` (Apple system: parchment `#f5f5f7` canvas, ink `#1d1d1f`,
  1px hairline `#e0e0e0`, single Action Blue `#0066cc`, no gradients, no chrome
  shadows, `active:scale-[0.95]` press).
- Tokens remapped in `globals.css` `@theme` so existing utility classes inherit the
  palette; body set to 17px / 1.47 with tabular numerals and a `#0071e3` focus ring.
- Rewritten: `ui.jsx` (pill buttons, hairline cards, 44px fields, pill wallet radio),
  `Sidebar.js` (parchment rail, Action Blue active item), `AppLayout.js` (frosted
  mobile bar + drawer), `SummaryCards.js`, `CategoryCard.js`, `AuthCard.js`,
  `AlertMessage.js` (quiet pills), `ChatBot.js` (no gradient header or bubble).
- New tile-based welcome page: black 44px global nav, white hero with 56px display
  headline, near-black product band, parchment utility grid, footer.
- Page H1s standardised at 34→40px semibold with `-0.02em` tracking; `/budget-planning`
  H1 renamed "Budget Planning" → "Budget Planner" to match the nav.
- Baseline preserved: tag `v1.0.0` + branch `backup/pre-apple-design`.
- Verify: `npm run lint` ✅ · `npx next build` ✅ · `npm run dev` → `/` HTTP 200.

## 2026-12-01 — Planner reliability + navigation order

- **Budget Planner could not save** ("Failed to fetch" / silent no-ops). Root causes
  addressed:
  - `getSupabase()` now returns a **module-level singleton**. It used to call
    `createBrowserClient` on every invocation, spinning up a new auth listener and
    token-refresh loop per call.
  - `fetchBudgetPlan` reads the row deterministically
    (`.order('created_at').limit(1).maybeSingle()`), so legacy duplicate plan rows can
    no longer make the query throw; `fetchOrCreateBudgetPlan` recovers from a
    23505 race by re-reading the row.
  - Every planner write goes through `savePlan`, which refuses to fire when the plan
    row is missing and only shows its success toast **after** the update resolves.
  - The page now has an error state with the real message and a **Retry** button
    instead of rendering empty forms that throw on click.
- **Logged-in users skip the welcome page** — `/` checks the session and
  `router.replace('/home')`; the marketing page only renders for visitors without a
  session (splash spinner while resolving). Login, register and reset-password already
  landed on `/home`.
- **Page order** in the sidebar: **Budget Tracker (`/home`) → Budget Planner
  (`/budget-planning`) → Notes (`/notes`) → Guide (`/guide`)**. The tracker's H1 was
  renamed from "Home" to "Budget Tracker", and the welcome CTAs follow the same order.

## 2026-11-12 — Deploy day + mobile polish

Deployed the completed rebuild to production and shipped a round of mobile
responsiveness fixes driven by real-phone testing.

### Deploy & infrastructure

- **Public repo:** https://github.com/Zurin2/budget-buddy (branch `master`,
  commit `d838810` = full initial app, 45 files).
- **Live URL:** https://budget-buddy-ph.vercel.app
- Vercel project linked via `vercel link` (`jose-miguel-esperat-s-projects/budget-buddy`).
- All 3 env vars pushed to production with `node scripts/push-env.cjs production`
  (values live in `.env.local`, never printed or committed).
- Vercel's default **SSO Deployment Protection** disabled with
  `vercel project protection disable budget-buddy --sso` so the site is publicly
  reachable.
- `budget-buddy.vercel.app` was taken (an unrelated old CRA app), so
  `budget-buddy-ph.vercel.app` was claimed and attached as a **project domain**
  via `POST /v9/projects/{projectId}/domains` — it auto-follows every production
  deploy. Do **not** `vercel alias set` per deploy; a manual alias pins to one
  deployment and strands the next release.
- GitHub↔Vercel git integration is NOT connected (CLI got a 403). Until it is
  connected in the dashboard, deploys are CLI-only: `vercel --prod`.

### Chatbot brain fixes (all live in `/api/chat` + libs)

- **Uppercase Gemini schema** — `toGeminiSchema` in `chatLLM.js` converts schema
  types to uppercase; lowercase types make Gemini silently drop
  `action_params.amount` and emit junk params.
- **`walletOf` word-boundary fix** (`botActions.js`) — matches `/\bcash\b/i`
  instead of `includes('cash')`, which previously classified "gcash" as Cash on
  Hand and sent every chat add to the wrong wallet.
- **Transfer phrasing + executor auto-correction** — "transfer 500 X to gcash"
  means X's Cash → GCash; if the model still returns same-category/same-wallet,
  the executor pulls the source from the category's other wallet when it can
  cover the amount.
- **503/429 model fallback chain** (`route.js`) — `GEMINI_MODEL` →
  `gemini-3.6-flash` → `gemini-3.1-flash-lite`, because the lite tier flaps
  under load. `scripts/probe-chat.mjs` reproduces raw model output for debugging.

### Mobile responsiveness (commits `07add82`, `883ec00`, `cbc2126`, `9eb44af`)

- **Burger drawer** (`AppLayout.js` + `Sidebar.js`): below 768px the sidebar is
  replaced by a fixed top bar (burger + logo + title) that opens a slide-in
  drawer with the fully expanded sidebar over a dimmed backdrop; closes on
  backdrop tap or navigation. Desktop ≥768px keeps the collapsible rail.
  Drawer/fade keyframes live in `globals.css`.
- **Horizontal overflow guards**: `min-w-0` on every two-column grid child
  (Home + Budget Planning), quick actions become `grid-cols-1` until the
  `min-[420px]` breakpoint, `min-w-0` + `break-words` on SummaryCards, and a
  page-level guard `html, body { max-width: 100%; overflow-x: clip; }`
  (`clip`, not `hidden`, so sticky positioning still works). Rule of thumb for
  future layouts: grid/flex children default to `min-width:auto` — always put
  `min-w-0` on children and never hard-code `grid-cols-2` for small screens.
- **Full category names**: `CategoryCard` name uses `break-words` instead of
  `truncate`; quick-action button labels wrap too (commit `cbc2126`).
- **Avatar circle removed** (commit `9eb44af`): the letter circle on category
  cards is gone; the name + GCash/Cash balances now use the full card width.

### Still pending (user, dashboard-only)

- Add `https://budget-buddy-ph.vercel.app/**` to Supabase → Authentication →
  URL Configuration (password-reset redirect on production).
- Connect the GitHub repo in Vercel → Project → Settings → Git for
  push-to-deploy.
