# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

MEAN stack website for TAM Holding Group (a Qatari holding company), bilingual English/Arabic (RTL). See `README.md` for the folder map.

- `backend/` — Node + **Express 5** + **Mongoose**, CommonJS (`require`). Entry `src/server.js` (loads `.env`, connects DB, listens); `src/app.js` builds the app. Layers: `routes/` → `controllers/` → `models/`. Validation lives in the Mongoose schema; `middleware/errorHandler.js` turns `ValidationError` into `400 {ok:false, errors:{field: kind}}`.
- `frontend/` — **Angular 19** standalone components, signals, router (`app.routes.ts`: `/` home, `/admin/login`, `/admin` lazy-loaded behind `authGuard`). Fixed UI text is in `src/app/core/i18n/translations.ts` (both `en` and `ar` must have the same keys, the type check enforces it); components read text with `i18n.t('key')`. Companies/leaders/partners/sectors come from MongoDB via `GET /api/content` (`ContentService`), stored as `{en, ar}` objects; render with `i18n.pick(obj)`. Section titles mark blue-gradient accent words with `*stars*` in translations, rendered by `<app-accent>`. Theme: colour tokens in `styles.css` (`--accent`, `--bg`, `--text`...); the page is dark by default and a section becomes light with `class="section section--light"` (it redefines the tokens; `.dialog` popups always stay dark). Use the tokens, not hard-coded colours, so components work in both. Navigation goes through `NavService` (`scrollTo`, `open(kind, slug)` for company/leader/article popups, `contactWith(type)`); components watch `popupRequest` with an `effect`. Scroll/hover animations are directives in `src/app/shared/directives/`.
- Dev: Angular on 4200 proxies `/api` to Express on 3000 (`frontend/proxy.conf.json`). Production on Vercel: static Angular build + `api/index.js` serverless function wrapping the Express app (`vercel.json`); `config/db.js` caches one Mongo connection and throws (never `process.exit`) so it works serverless. On Render/any Node host: `NODE_ENV=production` makes Express serve `frontend/dist/frontend/browser`.

## Commands (from repo root)

- `npm run install:all` — install root, backend, frontend
- `npm run dev` — backend (nodemon) + frontend (ng serve) together
- `npm run build` — build Angular
- `npm start` — backend only
- `npm run seed` — reload content from `backend/src/seed/data.js` and upsert the admin user from `.env`
- No tests or linter yet.

## Notes

- Never use plain `href="#x"` navigation with the browser default: changing the hash makes the Angular router re-navigate and jump to the top. `HomePage` intercepts `a[href^="#"]` clicks and calls `NavService.scrollTo`.
- Production build has `inlineCritical: false` because the helmet CSP blocks the inline `onload` handler Angular would add.
- If `npm run dev` says port 4200 is in use, an old `ng serve` is still running and serving stale code — kill it first.

- Admin auth: bcrypt-hashed `Admin` model, JWT signed with `JWT_SECRET` (server refuses to start without a 32+ char secret). Frontend stores the token in localStorage; `authInterceptor` adds it to `/api/admin` calls and logs out on 401.
- RTL gotcha: never hide things with `left:-9999px` — in Arabic (RTL) it widens the page to 10,000px on phones. Use clip-path visually-hidden instead.

- Node on this machine is 22.11, which is why Angular is pinned to 19 (Angular 20+ needs newer Node).
- MongoDB runs locally: `MONGO_URI=mongodb://127.0.0.1:27017/tam_holding` in `backend/.env`.
- Express 5 route syntax: named wildcards (`/{*splat}`), async errors go to error middleware automatically.
- Arabic layout: use logical CSS properties (`margin-inline`, `inset-inline-end`) and `:host-context([dir="rtl"])` in component styles.
