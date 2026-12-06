# TAM Holding Group — MEAN stack website

| Letter | Tech     | Where        | Job                                     |
| ------ | -------- | ------------ | --------------------------------------- |
| **M**  | MongoDB  | your machine | inquiries, companies, leaders, admins   |
| **E**  | Express  | `backend/`   | the API (`/api/...`)                    |
| **A**  | Angular  | `frontend/`  | the website people see                  |
| **N**  | Node.js  | `backend/`   | runs Express                            |

## Folder structure

```
projectlevelone/
├── package.json              ← scripts to run both apps together
├── backend/                  ← Express + MongoDB API (port 3000)
│   ├── .env                  ← settings (not committed)
│   └── src/
│       ├── server.js         ← starts everything: env → DB → listen
│       ├── app.js            ← Express app: middleware + routes
│       ├── config/db.js      ← MongoDB connection
│       ├── models/           ← Mongoose schemas: Inquiry, Company, Leader, Partner, Sector, Article, Album, Admin
│       ├── controllers/      ← logic for each route
│       ├── routes/           ← URL → controller
│       ├── middleware/       ← 404, error handler, requireAuth (JWT)
│       └── seed/             ← website content + `npm run seed`
└── frontend/                 ← Angular 19 app (port 4200)
    ├── proxy.conf.json       ← sends /api calls to the backend in dev
    ├── public/               ← static files (favicon, PDF)
    └── src/
        ├── styles.css        ← global design: colors, buttons, animations
        └── app/
            ├── core/i18n/        ← English + Arabic text, language switch
            ├── core/auth/        ← login, token interceptor, route guards
            ├── core/nav/         ← mega menu structure
            ├── core/services/    ← API calls + NavService (scrolling, opening popups)
            ├── pages/            ← home, admin/login, admin/dashboard
            ├── shared/directives/← reveal, count-up, glow animations
            └── components/       ← one folder per page section
```

## How a contact form message travels

```
Angular form  →  ContactService.send()  →  POST /api/contact
   →  (dev proxy)  →  Express route  →  controller  →  Inquiry model  →  MongoDB
```

## First-time setup

1. Install **MongoDB Community Server** and make sure the "MongoDB" Windows service is running.
2. Install all packages:
   ```
   npm run install:all
   ```
3. Check `backend/.env` (copy from `backend/.env.example` if missing) and set
   `ADMIN_EMAIL`, `ADMIN_PASSWORD` and a long random `JWT_SECRET`.
4. Load the content (companies, leaders, partners, sectors) and create the admin user:
   ```
   npm run seed
   ```
   Run it again any time you change `backend/src/seed/data.js` or the admin password.

## Admin dashboard

Open http://localhost:4200/admin and log in with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `backend/.env`.

- See all contact-form inquiries, newest first
- Filter by status (new / read / replied) and type, search by name, email, company or message
- Opening an inquiry marks it as read; reply by email or WhatsApp; delete

## API

| Method | URL                         | Auth  | What it does                              |
| ------ | --------------------------- | ----- | ----------------------------------------- |
| GET    | `/api/health`               | –     | Is the API up?                            |
| GET    | `/api/content`              | –     | Companies, leaders, partners, sectors, articles, albums |
| POST   | `/api/contact`              | –     | Save a contact-form inquiry               |
| POST   | `/api/auth/login`           | –     | Admin login → JWT token                   |
| GET    | `/api/auth/me`              | token | Check the token                           |
| GET    | `/api/admin/stats`          | token | Counts by status and type                 |
| GET    | `/api/admin/inquiries`      | token | List (`?status=&type=&q=&page=`)          |
| PATCH  | `/api/admin/inquiries/:id`  | token | Change status `{ "status": "replied" }`   |
| DELETE | `/api/admin/inquiries/:id`  | token | Delete                                    |

## Run in development

```
npm run dev
```

- Website: http://localhost:4200
- API health check: http://localhost:3000/api/health

Or run them separately in two terminals: `npm run dev:backend` and `npm run dev:frontend`.

## Run in production (one server)

```
npm run build
set NODE_ENV=production&& npm start
```

Express then serves the built Angular site and the API on http://localhost:3000.

## See saved inquiries

Open **MongoDB Compass**, connect to `mongodb://127.0.0.1:27017`, then open
database `tam_holding` → collection `inquiries`.

## Content source

Company, leader, partner and sector text and images come from the official tamholdinggroup.com data files.
Images live in `frontend/public/images/`, the corporate profile PDF in `frontend/public/files/`.

The brand film is in `frontend/public/media/`.


## Deployment (Vercel + MongoDB Atlas) — free, no card

Vercel serves the built Angular site as static files and runs Express as one
serverless function (`api/index.js`, which reuses `backend/src/app.js`). `vercel.json` holds the
install/build commands and sends every `/api/*` request to that function.

1. **Database**: create a free M0 cluster on MongoDB Atlas, add a database user, allow network access `0.0.0.0/0`, and copy the connection string (`mongodb+srv://USER:PASS@.../tam_holding`).
2. **Load content into Atlas** (from your machine, once):
   ```
   cd backend
   $env:MONGO_URI="mongodb+srv://..."; npm run seed      # PowerShell
   ```
   This also creates the admin user from `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `backend/.env`.
3. **Vercel**: Add New → Project → import this GitHub repo (leave Framework/Root as they are; `vercel.json` sets the rest).
   Environment variables: `MONGO_URI` (Atlas string), `JWT_SECRET` (64+ random chars:
   `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`), `JWT_EXPIRES_IN` = `8h`.
4. Every `git push` to `main` redeploys automatically.

## Deployment (Render + MongoDB Atlas) — alternative

1. **Database**: create a free cluster on MongoDB Atlas, add a database user, allow network access `0.0.0.0/0`, and copy the connection string (`mongodb+srv://.../tam_holding`).
2. **Load content into Atlas** (from your machine, once):
   ```
   cd backend
   $env:MONGO_URI="mongodb+srv://..."; npm run seed      # PowerShell
   ```
   This also creates the admin user from `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `backend/.env`.
3. **Render**: New → Blueprint → pick this GitHub repo. `render.yaml` sets the build (`npm run render-build`), start command, `NODE_ENV=production` and a random `JWT_SECRET`. Paste the Atlas string into `MONGO_URI` when asked.
4. Every `git push` to `main` redeploys automatically.

Free Render services sleep after 15 minutes without visits; the first visit after that takes ~30-50 seconds.
