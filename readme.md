# PersonalFinanceGurukul

Three separate apps standing on three shared packages. Phone first. Live at https://personalfinancegurukul.com.

```sh
npm install && npm install --prefix apps/website      # needs Node 22.18 or newer
npm run db       # starts the database and adds new tables; needs Docker open
npm run dev      # all three apps at http://localhost:3000
npm run check    # tests, builds and types; run before every release
```

On your own computer, emails such as sign-up codes are written to `apps/backend/emails.log` instead of being sent. `npm run db:reset` deletes everything in your local database and starts again.

## The live site, on Vercel

One Vercel project runs all three apps at one address. `vercel.json` says which address opens which app, and that the backend runs in Mumbai, next to the database. It uses Vercel Services, which is still in beta (December 2026). Everything in the code that depends on Vercel is in `apps/backend/src/hosting.ts`.

In the project: **Root Directory** stays empty. Add these under Environment Variables, before the first release, because the backend doesn't start without them:

| Name | What |
|---|---|
| `SITE_ORIGIN` | The address people see, such as `https://personalfinancegurukul.com`, with nothing after it. The test site has its own |
| `DATABASE_URL` | Supabase: Connect > **Transaction pooler** (port 6543), without the password. The direct address doesn't work from Vercel |
| `PGPASSWORD` | The database password |
| `AUTH_SECRET` | Make one with `openssl rand -base64 32`. A different one for each site. Changing it later logs everybody out |
| `EMAIL_HOST` | The mail service: `smtp.zoho.in` |
| `EMAIL_USER` | The mailbox that sends the codes: `noreply@personalfinancegurukul.com` |
| `EMAIL_KEY` | An app password made for that mailbox, not its normal password |
| `EMAIL_FROM` | `PersonalFinanceGurukul <noreply@personalfinancegurukul.com>` |

The test site gets its own database, so made-up accounts never mix with real people. A release never changes the tables: run `npm run db:live` first. The tables and the rules for changing them are in `apps/backend/README.md`.

## Where to read more

**True for the whole project: `docs/`. Only about one service: the `README.md` beside its code.** Write each rule once, and link to it from elsewhere. A service gets its own `docs/` folder only when its README is too long to scan.

| I want to know | Read |
|---|---|
| Colours, fonts, screens, backend answers | `docs/standards.html` (open it in a browser) |
| How the parts fit together | `docs/architecture.html` |
| What we decided, and why | `docs/decisions.md` |
| Why a part or library exists | `WHY.md` |
| What to do next | `TODO.md` |
| The page designs, and the roadmap | `docs/design`, `docs/product-flow` |
| The website | `apps/website/README.md` |
| The web app | `apps/webapp/README.md` |
| The backend, its addresses and tables | `apps/backend/README.md` |
| Login | `platform/auth/README.md` |
| Visitors and visits | `platform/visitors/README.md` |

## The parts

| Folder | What it is | Address |
|---|---|---|
| `apps/website` | Public pages, no login (Next.js) | `/` |
| `apps/webapp` | Sign-up, lessons, quizzes, progress (TanStack Start and Query) | `/learn` |
| `apps/backend` | `auth`, `contact`, `profile`, `progress`, `tracking`, `experiments` (Hono) | `/api/v1` |
| `platform/auth` | Login for any application. See its `README.md` | `/api/v1/auth` |
| `platform/visitors` | Visitors, visits and events for any application. See its `README.md` | `/api/v1/visitors` |
| `packages/brand` | Colours, font, logo, characters, ₹ format | |
| `packages/content` | Modules, topics, lessons, quizzes, health check sums | |
| `packages/contracts` | Data formats and tracking names | |

`WHY.md` has the reason for each one.

## Where does a new file go?

1. Touches saved data: `apps/backend`.
2. Used by one app: inside that app. A feature gets its own folder, `src/features/NAME`.
3. Used by two apps and must match: the matching package.
4. Used by two apps but may differ: a copy in each.

## Rules

`tests/structure.test.ts` checks rules 1 to 5.

1. Apps use packages. Packages never use apps, and apps never use each other’s code. The frontends reach the backend only through `/api`.
2. Every part and library has a reason in `WHY.md`.
3. A backend module is used only through its `index.ts`. Only modules use the database. `platform/auth` never uses a product’s code. Each module owns its tables, in its `tables` folder and its own schema (`pfg_NAME`), and never links to another module’s.
4. Features never import each other. The page puts them together.
5. No `utils`, `common`, `helpers` or `shared` folder.
6. Add, don’t edit: a new feature is a new folder plus one line to connect it. If old code is wrong, fix it.
7. In `contracts`, add fields freely; never rename or remove one still in use.
8. Tracking records actions, never money amounts. The privacy page and consent come first.
9. Every page of the website says “For learning only. Not investment advice.” The web app has no footer (the user, 30 December 2026).

`routeTree.gen.ts` files are made by the build. Don’t edit them.

`apps/website` isn't a workspace: it has its own `npm install`, package list and tests. The main commands above include it.
