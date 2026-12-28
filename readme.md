# PersonalFinanceGurukul

Three separate apps standing on three shared packages. Phone first. Pages say “This page isn’t built yet” until they are.

```sh
npm install      # needs Node 22.18 or newer
npm run db       # starts the database and adds new tables; needs Docker open
npm run dev      # all three apps at http://localhost:3000
npm run check    # tests, builds and types; run before every release
```

On your own computer, emails such as sign-up codes are written to `apps/backend/emails.log` instead of being sent. `npm run db:reset` deletes everything in your local database and starts again.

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
