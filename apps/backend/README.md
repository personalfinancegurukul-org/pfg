# Backend

The only part that touches saved data. Built with Hono, at `/api/v1`. How to run everything is in the main `readme.md`; the standard for addresses and error codes is in `docs/standards.html`, parts 9 to 11.

## Folders

| Where | What |
|---|---|
| `src/server.ts` | Connects the modules, one line each |
| `src/start.ts` | Starts it on your own computer |
| `src/settings.ts` | Reads the settings, and stops if one is missing |
| `src/hosting.ts` | Everything that depends on Vercel |
| `src/mailer.ts` | Sends every email |
| `src/database/` | The connection, and the command that adds new tables |
| `src/modules/NAME/` | One module: its rules, addresses and tables |

## Modules

| Module | What it does | Addresses |
|---|---|---|
| `auth` | Gives the shared login our settings and emails | `/auth/...`, listed in `platform/auth/README.md` |
| `learning` | Levels, modules, lessons and marking quizzes | `GET /learn`, `GET /learn/progress`, `GET /learn/lessons/:id`, `POST /learn/lessons/:id/questions/:questionId` |
| `progress` | Remembers what each person finished | None: `learning` uses it |
| `tracking` | Counts visits, with no name or IP | `POST /tracking/visits` |
| `visitors` | Gives the shared visitor counting our settings. Off without `VISITORS_SECRET` | `/visitors/...`, listed in `platform/visitors/README.md` |
| `contact` | Sends a visitor's message to contact@personalfinancegurukul.com. Saves only the time it came | `POST /contact/messages` |
| `profile` | What only PFG knows about a learner | None yet |
| `experiments` | Shows a feature to some people first | None yet |

`GET /status` says if the backend is up. Everything below `requireUser` in `server.ts` needs login.

## Emails

`modules/auth/email.ts` has the subjects and plain words of the login emails, and `src/mailer.ts` sends them; `email-design.ts` beside it is how they look. Change both together. To see them, run `node docs/design/emails/build.mjs` and open `docs/design/emails/index.html` (style A). Their pictures are PNG files in `apps/website/public/email`: old emails keep using them, so never rename or delete one. On your own computer only the plain words are written, to `emails.log`.

## Add a module

1. Make `src/modules/NAME/` with an `index.ts`: the only file others may import.
2. Put its tables in `tables/001_NAME.sql`, in the schema `pfg_NAME`, with row level security on.
3. Put the shape of its answers in `packages/contracts`.
4. Connect it with one line in `server.ts`, and give its reason in `WHY.md`.
5. Add a test in `tests/backend.test.ts`.

## The tables

Each part keeps its own tables, and one command runs every file in the right order.

| Schema | Tables | File |
|---|---|---|
| `platform_auth` | `users`, `one_time_codes`, `linked_accounts`, `user_devices`, `sessions`, `security_events`, `roles`, `permissions`, `role_permissions` | `platform/auth/tables/001_auth.sql` |
| `platform_visitors` | `visitors`, `device_profiles`, `visits`, `events`, `consent_records`, `tracking_config` | `platform/visitors/tables/001_visitors.sql`, `002_plain_ip.sql` |
| `pfg_profile` | `profiles`, `privacy_agreements` | `apps/backend/src/modules/profile/tables/001_profile.sql` |
| `pfg_progress` | `item_progress` | `apps/backend/src/modules/progress/tables/001_progress.sql`, `002_answers.sql` |
| `pfg_tracking` | `consents`, `visits`, `page_views`, `events` | `apps/backend/src/modules/tracking/tables/001_tracking.sql` |
| `pfg_contact` | `sent`: only times, for the limit | `apps/backend/src/modules/contact/tables/001_contact.sql` |
| `pfg_experiments` | `features`, `assignments` | `apps/backend/src/modules/experiments/tables/001_experiments.sql` |
| `pfg_database` | `table_files`: which files ran | made by the command |

Rules once people use the live site:

1. **Never edit a file that has run.** Add the next number, such as `002_test_scores.sql`. The command stops if an old file changed.
2. **Add first, remove later.** Add the new column, release the code that uses it, and remove the old column in a later release. Never rename or remove a column that the live code still reads.
3. **Back up first, then run it on your own computer, then stage, then live.** `npm run db:stage` and `npm run db:live` show what will run and ask first. Their settings are in `apps/backend/.env.stage` and `.env.live` (copy `.env.live.example`).
4. **Never paste the files into Supabase's SQL page.** The command wouldn't know they ran.

`npm run make-admin -- name@example.com` makes someone the first Super Administrator, after they have signed up.

## Commands, from the main folder

| Command | What it does |
|---|---|
| `npm run db` | Starts your own database and adds new tables |
| `npm run db:reset` | **Deletes everything** in your own database and starts again |
| `npm run db:stage`, `npm run db:live` | Adds new tables on the test or live database. Asks first |
| `npm run visits` | Shows the visit count |
| `npm run visitors` | Shows the newest visits of `platform/visitors`, with events and the IP. Your own computer only |

## Who opened a link we sent

Add a random code to any page of the website, such as `/finance-check?utm_source=whatsapp&utm_campaign=jan&ref=Zast67s`. Opening it does two things:

- The visit keeps `ref` and every `utm_` value: three in columns and the rest in `info`, as `platform/visitors/README.md` says.
- The event `link_opened` saves `ref` with the time of each click, even when a visit is already open. The code then leaves the address bar.

The rules for a code:

- 4 to 40 letters, numbers, `-` or `_`, with at least one letter. Capital and small letters are different. Anything else isn't counted as a click.
- **Never a phone number, name or email.** Who got which code stays in a private list outside this database.
- Some other websites add their own `ref` to links, such as `ref=producthunt`. It shows up as a code you never sent: ignore it.
- A forwarded link counts for the person it was first sent to. A click shows that the link was opened, not who opened it.

```sql
select e.properties->>'ref' as code, count(*) as clicks,
       min(e.occurred_at) at time zone 'Asia/Kolkata' as first_click, max(e.occurred_at) at time zone 'Asia/Kolkata' as last_click
from platform_visitors.events e where e.product = 'pfg' and e.name = 'link_opened'
group by 1 order by last_click desc;
```
