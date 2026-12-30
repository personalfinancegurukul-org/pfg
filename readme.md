# PersonalFinanceGurukul

Three separate apps standing on three shared packages. Phone first. Pages say “This page isn’t built yet” until they are.

```sh
npm install      # needs Node 22.18 or newer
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

The test site gets its own database, so made-up accounts never mix with real people. A release never changes the tables: run `npm run db:live` first.

## The tables

Each part keeps its own tables, and one command runs every file in the right order.

| Schema | Tables | File |
|---|---|---|
| `platform_auth` | `users`, `one_time_codes`, `linked_accounts`, `user_devices`, `sessions`, `security_events`, `roles`, `permissions`, `role_permissions` | `platform/auth/tables/001_auth.sql` |
| `pfg_profile` | `profiles`, `privacy_agreements` | `apps/backend/src/modules/profile/tables/001_profile.sql` |
| `pfg_progress` | `item_progress` | `apps/backend/src/modules/progress/tables/001_progress.sql` |
| `pfg_tracking` | `consents`, `visits`, `page_views`, `events` | `apps/backend/src/modules/tracking/tables/001_tracking.sql` |
| `pfg_experiments` | `features`, `assignments` | `apps/backend/src/modules/experiments/tables/001_experiments.sql` |
| `pfg_database` | `table_files`: which files ran | made by the command |

Rules once people use the live site:

1. **Never edit a file that has run.** Add the next number, such as `002_test_scores.sql`. The command stops if an old file changed.
2. **Add first, remove later.** Add the new column, release the code that uses it, and remove the old column in a later release. Never rename or remove a column that the live code still reads.
3. **Back up first, then run it on your own computer, then stage, then live.** `npm run db:stage` and `npm run db:live` show what will run and ask first. Their settings are in `apps/backend/.env.stage` and `.env.live` (copy `.env.live.example`).
4. **Never paste the files into Supabase's SQL page.** The command wouldn't know they ran.

`npm run make-admin -- name@example.com` makes someone the first Super Administrator, after they have signed up.

## The parts

| Folder | What it is | Address |
|---|---|---|
| `apps/website-new` | Public pages, no login (TanStack Start) | `/` |
| `apps/webapp` | Sign-up, lessons, quizzes, progress (TanStack Start and Query) | `/learn` |
| `apps/backend` | `auth`, `profile`, `progress`, `tracking`, `experiments` (Hono) | `/api/v1` |
| `platform/auth` | Login for any application. See its `README.md` | `/api/v1/auth` |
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
9. Every page says “For learning only. Not investment advice.”

`routeTree.gen.ts` files are made by the build. Don’t edit them.

Not set up yet: publishing, and putting the three apps behind one live address.

`apps/website` is the old Next.js site, and it is the one that is **live**. It has its own `npm install` and commands, and is not part of the ones above. When `website-new` matches it, `website-new` takes its place and its name.

Designs are in `docs/design`, the roadmap in `docs/product-flow`, the to-do list in `TODO.md` and the decision log in `docs/decisions.md`.
