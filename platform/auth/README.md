# Auth: login for any application

Read this before writing or changing anything in `platform/auth`. Status on 28 December 2026: the user chose **our own login (email and password) first, Google later**. Build steps 1 to 3 are written and tested in `tests/auth.test.ts`, with an in-memory Postgres and a fake email sender. `TODO.md` of the project using it says what is connected.

Auth knows who a person is and what their roles allow. It holds no business logic, and nothing about any one application.

Aim: the smallest login that is safe. If something isn't listed under "Build now", ask before adding it.

## Build now

- Sign up with email and password, check the email, log in, log out, reset a password, and "who am I".
- Roles and permissions, kept in tables. Someone without a role is an ordinary user.
- A log of logins and important account changes.

## Leave for later

| Later | Add it when |
|---|---|
| Google login | Our own login works. It is one new file, and sessions, middleware and roles stay the same |
| Codes by SMS, and logging in with a mobile number | A feature needs them |
| Several roles for one person, or different roles in each product | Someone needs it |
| Redis, Keycloak, a separate login service | Postgres sessions are too slow, or applications on different websites need one shared login |
| Merchants, companies, invitations | Not planned |

## Folders

One folder for each feature, so a change stays in one place:

```
src/
  index.ts       the front door: createAuth()
  settings.ts    what the application must pass in
  login/         sign-up, email check, log in, forgot, reset and change password, email codes
  sessions/      staying logged in, the JWT, devices, logging out
  roles/         roles, permissions, switching people off
  activity/      the security log, and what we know about a visitor
```

| File ends with | What goes in it |
|---|---|
| `.routes.ts` | Addresses: reads and checks the request, calls a service, answers. No SQL |
| `.service.ts` | Rules and SQL. Knows nothing about addresses |
| `.guard.ts` | Middleware that says who may pass |

It is the NestJS way of sorting files, without the NestJS framework. `sessions.service.ts` is the one service that touches the request, because it reads and sets the cookies. Google login will be `login/google.routes.ts` and `login/google.service.ts`.

## Design patterns

| Pattern | How we use it |
|---|---|
| Independent module | It runs inside an application's backend, with its own tables, tests and build. It is not a separate service |
| Facade | Products use auth only through `src/index.ts` |
| Strategy | Each way to log in is its own file (`password.ts`, later `google.ts`), and all of them end in the same `startSession(user)` |
| Middleware chain | `sameSite`, then `requireUser`, then `requirePermission`, then the route |
| JWT with a session behind it | A 10-minute JWT answers "who is this?" without the database. When it runs out, the session in Postgres is checked and a new JWT is made |
| Role-based access (RBAC) | `hasPermission()` checks permission codes, never role names |
| Dependency injection | The backend passes in the database and email sender, so tests can use fake ones |

## Methods

| Address, under the path the application chose | What it does |
|---|---|
| `POST /sign-up` | `name`, `email`, `password`, `language`. Sends a code to the email. The answer is the same when the email already has an account |
| `POST /verify-email` | `email`, `code`, `password`. Checks the code and logs in. It needs the password so a stranger who signed up with your email can't share your account |
| `POST /login` | `email`, `password`. Starts a session. If the email isn't checked yet, sends a new code and answers 403 |
| `POST /logout` | Ends the session |
| `GET /me` | Returns the user object, or 401 |
| `PATCH /me` | `name`. Saves a new name |
| `POST /forgot-password` | Sends a code. Gives the same answer whether or not the email has an account |
| `POST /reset-password` | `email`, `code`, `password`. Saves the new password and ends all sessions. Then the person logs in |
| `GET /google`, `GET /google/callback` | Later |

| Function | Type | What it does |
|---|---|---|
| `sameSite` | Middleware | Refuses changes that come from another website: 403 |
| `requireUser` | Middleware | Checks the JWT, or the session every 10 minutes. If neither is good, 401 |
| `requireUserNow` | Middleware | The same, but always asks the database. For serious changes |
| `requirePermission('REPORT_EDIT')` | Middleware | Calls `hasPermission()`, or 403 |
| `hasPermission(userId, permissionCode)` | Function | Yes or no, and no by default |
| `permissionsOf(userId)` | Function | Everything a person may do |
| `makeSuperAdmin(email)` | Function | For a command on the server only |
| `endAllSessions(user.id)` | Function | Logs a person out everywhere |
| `onAccount((news, c) => …)` | Listener | Told after a sign-up (the email is checked), login or logout worked: `{ what, userId }`. It can't stop a login |
| `startSession` | Inside auth only | Where every way to log in ends |

## Use it in another project

This folder stands alone: it imports nothing from the project around it. An application needs Node 22.18 or newer, Hono 5 and Postgres 15 or newer.

1. **Add it.** Never copy this folder: every copy would need every fix. An application in the same repository adds `@platform/auth` to its `package.json`. For one in another repository, run `npm pack` here and `npm install` the file there; when auth changes, raise the version and install it again.
2. **Make the tables.** Run the files in `tables/` once, in order, on the application's database. Everything goes in its own schema, `platform_auth`. It isn't called `auth`, because Supabase has its own schema with that name.
3. **Call `createAuth` once**, with the application's own settings (`src/settings.ts` explains each one):

```ts
import { createAuth, type AuthEnv } from '@platform/auth'

const auth = createAuth({
  product: 'shop',
  origin: 'https://shop.example.com',
  secret: process.env.AUTH_SECRET!, // at least 32 characters
  database,  // query() and transaction(), from any Postgres library
  sendEmail, // sends a code, by any email service
  clientIp,  // the visitor's IP, from a place you trust
  permissionModules: ['ORDER', 'USER'],  // the parts of the application a permission can belong to
})
```

It returns `routes` and the functions listed under Methods.

With one database for each application, accounts are separate. Applications that share a database share accounts and roles. The cookie works on one web address only, so people log in again on another one.

To work on this module alone, run these in this folder:

```sh
npm install
npm run check # types, tests and build; needs no database, Docker or internet
```

Order matters. Everything below `requireUser` needs login:

```ts
.use(auth.sameSite)
.route('/auth', auth.routes)
.route('/public', publicRoutes)
.use(auth.requireUser)
.route('/private', privateRoutes)
```

Every query in the application must still filter by the logged-in person's id: middleware can't stop a query from returning someone else's data.

## Rules for passwords

1. Store only an argon2id hash, made by a maintained library. Never log or save what was typed.
2. At least 8 characters. Allow long ones, spaces and pasting, and don't demand symbols.
3. Three wrong passwords in a row lock password login for 15 minutes, never for ever. A reset still works. Limit each IP too, with a higher number. (The 15 minutes is suggested.)
4. A wrong email and a wrong password get the same message.
5. Codes: save only a hash, end after 10 minutes, work once, and die after 3 wrong tries.
6. The email must be checked before the person can use the account.
7. Real people can't sign up until there is an email service and an updated privacy page. Tests use a fake email sender.

## Rules for Google login (later)

1. Use a maintained OpenID Connect library. Never write our own token or signature checks.
2. Use `state`, `nonce` and PKCE on every login. Each works once and ends after 10 minutes.
3. Find a person by Google's own id (`sub`), never by email. If the email already belongs to another account, stop with a clear message; never join the two by themselves. The person logs in with their password first, then adds Google.
4. Accept only an email Google says is verified.
5. After login, go only to a path on our own site.
6. A switched-off person gets no session.
7. Google blocks its login inside some apps' built-in browsers (Instagram, for example). Show "Open in Chrome or Safari" instead of a dead end.

## Rules for sessions

1. The token is 256 random bits. The browser holds it; the database holds only its SHA-256 hash.
2. Cookie: `__Host-session`, `HttpOnly`, `Secure`, `SameSite=Lax`, `Path=/`. Never `localStorage`.
3. The JWT is in its own cookie, `__Host-jwt`, with the same protection. It works only with the session cookie it was made for. There is no `/refresh` address: `requireUser` makes a new one by itself.
4. **A JWT can't be cancelled.** After a password reset, "log out everywhere" or switching a person off, a device that has one can stay in for up to 10 minutes. Logging out clears it from that browser at once. Anything serious, such as changing a password or deleting an account, must use `requireUserNow`. `hasPermission()` always asks the database.
5. Make a new session at every login. Logging out ends it in the database too.
6. A session ends after 30 days without use, or 12 hours after login for anyone who can see or change roles. (Suggested numbers.)
7. Refuse any request that changes data unless it comes from our own address (check `Origin`).
8. Switching a person off ends all their sessions.
9. Changing a password asks for the old one, and ends every other session.

| Address | What it does |
|---|---|
| `GET /me/devices` | My devices, each with the logins still open on it |
| `DELETE /me/sessions/:sessionId` | Logs out one of my logins |
| `DELETE /me/sessions` | Logs me out everywhere, here too |
| `POST /change-password` | `{ "password": "old", "newPassword": "new" }` |

All of them check the session in the database, not only the JWT.

## Rules for permissions

1. A user has one role, or none. A role has many permissions. A permission can be in many roles, or in none: then nobody has it.
2. The backend checks a permission's code, such as `REPORT_EXPORT`, never a role or a display name. Codes never change.
3. The answer is no unless the person, their role and the permission are all active. An error means no.
4. Every protected address checks in the backend. Hiding a button is only for looks.
5. Switch roles and permissions off with `isActive`. There is no delete.
6. Not logged in: 401. Logged in but not allowed: 403.
7. **Nobody can raise themselves.** People can't change their own role. Without `ROLE_MANAGE`, they can't give or take away a role that allows more than their own does. `ROLE_MANAGE` can give anything, so give it to very few.
8. `SUPER_ADMIN` and the four permissions of module `AUTH` can't be switched off from the addresses, or nobody could switch them on again.
9. The first admin is made by a command on the server that calls `makeSuperAdmin(email)`. It also repairs a broken `SUPER_ADMIN`. There is no default account.
10. An application adds its own permissions and roles. `SUPER_ADMIN` doesn't get new permissions by itself: add them to the role.

If one person needs several roles later, add a `user_roles` table. For permissions given straight to a person, add `user_permissions`. Neither changes `roles` or `permissions`.

| Address | Needs | What it does |
|---|---|---|
| `GET /roles`, `GET /roles/:roleId` | `ROLE_VIEW` | All roles, or one with its permissions |
| `POST /roles`, `PATCH /roles/:roleId` | `ROLE_MANAGE` | Makes or changes a role: `roleCode` (only when making), `displayName`, `description`, `isActive` |
| `PUT`, `DELETE /roles/:roleId/permissions/:permissionId` | `ROLE_MANAGE` | Adds a permission to a role, or removes it |
| `GET /permissions` | `ROLE_VIEW` | All permissions |
| `POST /permissions`, `PATCH /permissions/:permissionId` | `ROLE_MANAGE` | The same for permissions: `permissionCode`, `module` and the rest |
| `GET /users?email=` | `USER_ROLE_ASSIGN` | Finds one person and their role |
| `PUT /users/:userId/role` | `USER_ROLE_ASSIGN` | Gives a role: `{ "roleId": 3 }`. `null` takes it away |
| `PUT /users/:userId/active` | `USER_SWITCH_OFF` | `{ "isActive": false }` stops someone from logging in and ends their logins. `true` lets them in again. Not for yourself, or someone whose role allows more than yours |
| `GET /users/:userId/permissions` | `ROLE_VIEW` | What a person may do |
| `GET /me/permissions`, `GET /me/permissions/:code` | Login | What I may do, or `{ "allowed": true }` |

These addresses check the session in the database, not only the JWT.

## Rules for logs and secrets

1. Never log tokens, cookies, login codes or secrets.
2. Secrets come from the environment. The backend stops at start if one is missing.
3. Write the log row in the same transaction as the change it records.
4. Limit repeated login requests from one IP, with a high number, because many Indian phones share one.
5. Everything goes in the log through one function, `note()` in `src/activity/security-log.ts`, with a fixed list of actions.
6. If the log row can't be saved, the change isn't saved either.
7. The database refuses to edit the log or delete rows younger than a year. This stops mistakes and bugs, not the owner of the database. On the live server, let the backend log in as a user that doesn't own the tables.
8. Only the IP is hard to fake, once `clientIp` is right. The rest is what the browser or app says: a clue, never proof. Never block someone because of their city.
9. The place comes from the hosting, through the setting `placeOf`. Never send IPs to another company, and never save coordinates. Without `placeOf`, country, region and city stay empty.
10. No address shows the log yet. When admins need it, it gets its own permission.
11. Empty IPs in `sessions` and delete `security_events` rows after one year (a lawyer still has to confirm the year).

## Tables

Nine, in `tables/`: `users`, `one_time_codes`, `linked_accounts`, `roles`, `permissions`, `role_permissions`, `user_devices`, `sessions`, `security_events`. The bigger design they replaced is in `later.sql`: never run it, only take parts from it when they are needed.

### How they connect

Everything belongs to one row in `users`. PK is the main key, FK points to another table, UK can't repeat. `security_events.done_by` also points to `users`: the admin who did it.

Push tokens don't belong here: the application's own notifications module keeps them, matched by `device_id`.

The same picture is in `er-diagram.png`. When a table changes, change the text below in the same piece of work, or `tests/diagram.test.ts` fails. Then make the picture again from that text.

```mermaid
erDiagram
  users ||--o{ user_devices : "uses"
  user_devices ||--o{ sessions : "is logged in with"
  users ||--o{ one_time_codes : "is sent"
  roles |o--o{ users : "is the role of"
  roles ||--o{ role_permissions : "allows"
  permissions ||--o{ role_permissions : "is given by"
  users ||--o{ linked_accounts : "can log in with (later)"
  users |o--o{ security_events : "leaves a record in"
  users {
    uuid user_id PK "random, the same in every module"
    bigint role_id FK "empty for an ordinary user"
    text name
    text email UK "unique, any capitals"
    text language
    boolean is_active
    text password_hash "never the password"
    timestamptz email_verified_at
    text mobile "optional, +919876543210"
    timestamptz mobile_verified_at
    text avatar "the address of the picture"
    text avatar_background "a colour, #0b7f79"
    jsonb additional_info "loaded once, at the start"
    smallint failed_logins
    timestamptz locked_until
    timestamptz created_at
    timestamptz updated_at
  }
  user_devices {
    uuid user_id PK, FK
    uuid device_id PK "random, from a secure cookie"
    text device_type "phone, tablet or computer"
    text os "Android, iOS, Windows"
    text browser
    text platform "WEB, ANDROID or IOS"
    text manufacturer "only an app can tell"
    text model "only an app can tell"
    boolean installed "opened as an app (PWA)"
    text app_version
    text app_build
    jsonb additional_info "anything extra"
    timestamptz first_seen_at
    timestamptz last_seen_at
  }
  sessions {
    uuid session_id PK
    uuid user_id FK
    uuid device_id FK
    text token_hash UK "never the token"
    inet ip
    text country
    text region
    text city
    jsonb additional_info "anything extra"
    timestamptz created_at
    timestamptz last_seen_at
    timestamptz expires_at
    timestamptz ended_at
  }
  one_time_codes {
    bigint code_id PK
    uuid user_id FK
    text purpose "verify-email or reset-password"
    text code_hash "never the code"
    smallint tries
    timestamptz created_at
    timestamptz expires_at
    timestamptz used_at
  }
  roles {
    bigint role_id PK
    text role_code UK "never changes, such as MANAGER"
    text display_name
    text description
    boolean is_active "false: its users lose what it allows"
    timestamptz created_at
    timestamptz updated_at
  }
  role_permissions {
    bigint id PK
    bigint role_id FK "one pair only once"
    bigint permission_id FK
    timestamptz created_at
  }
  permissions {
    bigint permission_id PK
    text permission_code UK "never changes, what the backend checks"
    text display_name
    text description
    text module
    boolean is_active "false: nobody has it"
    timestamptz created_at
    timestamptz updated_at
  }
  linked_accounts {
    text provider PK "google, later"
    text provider_user_id PK
    uuid user_id FK
    timestamptz created_at
  }
  security_events {
    bigint event_id PK
    uuid user_id FK "emptied if the account is deleted"
    text action
    text reason
    uuid done_by FK "the admin, if there was one"
    uuid session_id "a copy, no link"
    uuid device_id "a copy, no link"
    inet ip
    text country "a guess from the IP"
    text region
    text city
    text device_type
    text platform
    text manufacturer
    text model
    text os
    text browser
    text user_agent
    boolean installed
    text app_version
    text app_build
    timestamptz happened_at
  }
```

### Why each one is there

| Table | Why we have it | Without it |
|---|---|---|
| `users` | One row per person | Saved data belongs to nobody |
| `one_time_codes` | Checks that an email belongs to the person | Anyone could use someone else's email, and a forgotten password is the end |
| `linked_accounts` | Later: connects a person to their Google account | We'd recognise people by email, which can change |
| `roles` | Names a job, such as manager | Every person's permissions are set one by one |
| `permissions` | Lists every action the backend can check | Nobody knows what can be given |
| `role_permissions` | Says what each role may do | A role is only a name |
| `user_devices` | Knows that ten logins on one phone are one phone | We can't show people their devices, or later notify them |
| `sessions` | Remembers who is logged in, and where | People log in on every visit, and we can't log them out |
| `security_events` | Shows what happened to an account | We can't look into a stolen account |

| Column | Why we have it |
|---|---|
| `users.user_id` | The one id for a person, in auth and in every other module. A random uuid, so it can't be guessed and doesn't show how many people joined. It isn't a password: always check who is asking. Table files before 010 call it `public_id` |
| `users.name` | One field, as many people in India use a single name |
| `users.email` | What a person types to log in, and how we contact them. Google login never uses it to find them |
| `users.language` | The app opens in their language on every phone |
| `users.is_active` | Blocks a person without deleting their data |
| `users.password_hash` | Lets us check a password without knowing it |
| `users.email_verified_at` | No login until the email is checked, and when that was |
| `users.mobile` | The user wants it kept. Text, not a number, so the `+` and country code stay. Empty for most people. No page asks for it yet |
| `users.mobile_verified_at` | Never trust or message a number until this is set. Two people can type the same number, but only one can verify it |
| `users.avatar` | The address of the picture, `/avatars/3.svg` or `https://...`. Never the picture itself, which would make the table big and slow. Empty: show the first letter of the name |
| `users.avatar_background` | The colour behind the picture or letter, in small letters: `#0b7f79` |
| `users.additional_info` | Extra facts loaded once when an account is set up. A JSON object of at most 10,000 bytes. No address reads or changes it. Once code needs a fact from it, give that fact its own column. Never passwords, codes or money amounts |
| `users.failed_logins`, `locked_until` | Stops someone guessing a password again and again |
| `one_time_codes.purpose` | A code for checking an email can't reset a password |
| `one_time_codes.code_hash` | If the database leaks, the codes can't be used |
| `one_time_codes.tries`, `expires_at`, `used_at` | A code dies after 3 tries, 10 minutes or one use |
| `linked_accounts.provider` | A second way to log in becomes a new row, not a new column |
| `linked_accounts.provider_user_id` | Google's own id, which stays the same when the email changes |
| `users.role_id` | The person's one role. Empty for an ordinary user. Who gave it, and when, is in `security_events` |
| `roles.role_code`, `permissions.permission_code` | What code checks, so they never change |
| `roles.display_name`, `permissions.display_name`, `description` | What people read. Can change at any time |
| `roles.is_active`, `permissions.is_active` | Switches something off without losing who had it |
| `permissions.module` | Groups permissions on a screen. Only a name from the application's `permissionModules`, or empty. `AUTH` is for auth's own. The list isn't a Postgres enum, because each application has its own |
| `sessions.token_hash` | If the database leaks, nobody can use it to log in |
| `user_devices.device_id` | A random number we keep in a cookie, `__Host-device`. It stays after logging out. The same for everyone on a shared phone |
| `user_devices.device_type`, `os`, `browser` | A person can spot a device that isn't theirs. Read from what the browser says, so it can be wrong: iPads say they are Macs |
| `user_devices.platform`, `manufacturer`, `model`, `app_build` | For an Android or iOS app later. A browser doesn't tell us the last three, so they are empty on the web. Headers: `x-app-platform`, `x-device-manufacturer`, `x-device-model`, `x-app-build` |
| `user_devices.installed`, `app_version` | Whether it was opened as an installed app, and which version has a bug. The app sends them in `x-app-installed` and `x-app-version` |
| `user_devices.additional_info`, `sessions.additional_info` | Room for extra facts without a column yet. A JSON object of at most 10,000 bytes, with the same rules as `users.additional_info`. Never tokens or coordinates |
| `user_devices.first_seen_at`, `last_seen_at` | A new device, and the one used last |
| `sessions.ip`, `country`, `region`, `city` | For spotting stolen accounts. The place is a rough guess. The IP is emptied after one year |
| `sessions.last_seen_at` | Shows which logins are still in use |
| `sessions.expires_at` | A forgotten login on a shared phone ends by itself |
| `sessions.ended_at` | Logging out works at once, and we keep when it happened |
| `security_events.action`, `reason` | What happened, and why it was refused or which email was sent |
| `security_events.session_id`, `device_id`, the device, app and place columns | How things were at that moment. A copy, because the device can change later. `device_id` is empty when the browser had no device cookie |
| `security_events.done_by` | Shows when an admin made the change, not the person |
| `security_events.ip`, `device_type` | Finds one address trying many logins |
| `session_id`, `event_id`, `code_id` | Points to one row, without using the secret token or code |
| `created_at`, `updated_at`, `happened_at` | When it happened, for support questions and for deleting old rows |

### Left out on purpose

| Not here | Why |
|---|---|
| `is_verified_email` | It is `email_verified_at`: a date also says when it was checked |
| `userTypes` | That is `users.role_id`. Groups that only change what people see belong in the product |
| `countryCode` | It is inside `users.mobile`: `+91` |
| Gender, date of birth | No feature uses them |

Save a detail about a person only when a feature uses it. Anything only one product needs is saved by that product, next to the person's `user_id`.

## The user object

Every way to log in gives the rest of the code the same small object, and nothing else:

```ts
{ id, name, email, language } // id is users.user_id, never Google's id
```

Active status and roles stay on the server, where `hasPermission()` checks them.

## Build order

Finish one step and its tests before the next.

1. **Tables and settings (done).** They load on an empty database. The backend won't start if a setting is missing.
2. **Sessions and permissions (done).** `sameSite`, `requireUser`, `requirePermission`, `can`, `/me` and `/logout`. Logging out makes the old cookie useless. A switched-off person, an error or no role means no. A role in one product gives nothing in another. A request from another site can't change data.
3. **Our own login (done).** Two sign-ups at once with one email make one person. The third wrong password locks for 15 minutes. Old, used and wrong codes are refused. A reset ends every session.
4. **Google, later.** A wrong or reused `state` is refused. An outside return address is refused. An existing email is never joined by itself.

Not built yet, on purpose: screens for managing roles, a page for "where you're logged in", deleting an account, clearing old IPs and log rows after a year, and working out the city from an IP. Those columns stay empty.
