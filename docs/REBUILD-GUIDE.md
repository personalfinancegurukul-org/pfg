# Rebuild guide: rewrite an application into a clean monorepo

Give this file to Claude Code, together with the old application's folder. It holds the steps, the rules, the reasons and the starter files.

**For the person:** fill in section 1, put this file in an empty folder next to the old application, open Claude Code in that new folder and say:

> Read REBUILD-GUIDE.md and follow it. Start with step 1 and stop where it says stop.

---

## 1. The brief (the person fills this in)

Claude: if a line is blank, look for the answer in the old code first. Ask only about what the code can't tell you.

| Question | Answer |
|---|---|
| Name of the application | |
| Short name for code, small letters (used as `@myapp/...`) | |
| Folder of the old application | |
| What it does, in one sentence | |
| Who uses it, and mostly on phone or computer | |
| Is it live? Does it hold real people's data? | |
| What must stay exactly the same (look, addresses, data, features) | |
| What should change or be dropped | |
| Who builds it, and by when | |
| Where it will be hosted, and which database | |

---

## 2. How Claude should work

1. **One step at a time.** Finish a step, show the result, and wait for a yes where the guide says **Stop**.
2. **Say it before you do it.** If you disagree or see a risk, say so with your reason and your pick. Then follow the person's decision and write it in `docs/decisions.md`.
3. **The old application is read-only.** Never edit, move or delete anything in it. Build in the new folder.
4. **Don't invent.** Take text, rules and sums from the old application. If something looks like a bug, ask whether to keep or fix it.
5. **Unfinished pages say so.** Use "This page isn't built yet". Never show made-up data as real.
6. **Protect secrets and personal data.** Never copy passwords, keys or real user data into code, tests, notes or messages. List the names of the settings needed, not their values.
7. **Ask before anything hard to undo or public:** committing, pushing, publishing, changing a live database, or sending messages to users.
8. **Report honestly.** Say what was checked, what failed and what wasn't checked.
9. **Use simple words.** Lead with the answer. Use a small table or folder picture when it helps.

---

## 3. The structure

```
myapp/
├── apps/                    things people open
│   ├── website/             public pages, no login, at /
│   ├── webapp/              everything after login, at /app
│   └── backend/             the only part that touches saved data, at /api
│       └── src/
│           ├── modules/     one folder per feature: auth, orders, tracking
│           ├── database/    connection and tables
│           ├── server.ts    connects the modules, one line each
│           └── start.ts     starts the server
├── packages/                things apps are built from
│   ├── brand/               colours, font, logo, shared formats
│   └── contracts/           data formats the frontends and backend agree on
├── tests/                   the rules below, checked by a test
├── docs/                    inventory.md, decisions.md
├── README.md                structure and rules
├── WHY.md                   the reason for every part and library
├── CLAUDE.md                short notes for the AI
└── package.json             commands that run everything
```

Inside each frontend: `src/routes` (pages), `src/features/NAME` (one folder per feature), `src/components` (used by several pages of that app), `src/styles`.

### Which way things may depend on each other

```
website ─┐                      ┌─> brand
webapp  ─┼── may use packages ──┤
backend ─┘                      └─> contracts

website, webapp ──── only through /api ────> backend ──> database
```

Packages never use apps. Apps never use each other's code.

### Where does a file go?

1. It touches saved data: `apps/backend`.
2. One app uses it: inside that app.
3. Two apps use it and it must match: the matching package.
4. Two apps use it but it may differ: a copy in each.

### Rules

1. Apps use packages. Packages never use apps, and apps never use each other's code.
2. Every part and library has a reason in `WHY.md`. If the reason joins two jobs with "and", split the part.
3. A backend module is used only through its `index.ts`. Only modules use the database.
4. Features never import each other. The page puts them together.
5. No `utils`, `common`, `helpers` or `shared` folder. Name things by their job.
6. Add, don't edit. A new feature is a new folder plus one line to connect it. If old code is wrong, fix it.
7. In `contracts`, add fields freely. Never rename or remove one still in use.
8. The backend checks every input and every permission. A check in the frontend is only for convenience.
9. Track actions, never sensitive values such as money amounts, health details or typed text. The privacy page and consent come first.

`tests/structure.test.ts` checks rules 1 to 5. The rest need care in review.

### Why this shape

| Decision | Reason | Cost |
|---|---|---|
| One repo | One change can update frontend, backend and formats together | One `npm install` covers everything |
| Separate website and webapp | Public pages stay light; each can change without the other | A few small components exist twice |
| Several small packages, not one "shared" | Each changes for a different reason | A change in a package can affect every app using it |
| Backend split by feature | Two people can work without colliding | Modules must agree on their `index.ts` |
| Rules as a test | People and AI forget rules; a test doesn't | The test needs care when the shape changes |

### When to change the shape

Suggest the change in step 2, with the reason. Don't force the full shape on an application that doesn't need it.

| Situation | Do this |
|---|---|
| No public pages | Leave out `website`, serve `webapp` at `/` |
| No login or saved data | Leave out `webapp` and `backend` |
| Text, lessons or prices used by two apps | Add `packages/content` |
| Only one app would use a package | Keep the code in that app; make a package when a second app needs it |
| The old backend works well and only the look is changing | Keep it, and rebuild only the frontends |
| The team knows another framework well | Keep their framework, and use the same folders and rules |

---

## 4. The steps

### Step 1: Understand the old application

Read the code and, if possible, run it. Write `docs/inventory.md` with:

- every page: address, purpose, who can see it
- every feature, and the rules or sums behind it
- every backend address: what goes in, what comes out, who may call it
- the saved data: tables, fields, links between them, roughly how much
- outside services: login, payments, email, files, analytics
- names of settings and secrets needed (never the values)
- scheduled jobs and anything that runs in the background
- things that look unused, broken or unsafe

Mark each page and feature **keep**, **change**, **drop** or **ask**.

**Stop.** Show a short summary and the "ask" items. Wait for answers.

### Step 2: Agree the plan

Show, on one screen if possible:

1. the folder picture for this application, with real module names
2. what is shared, and why
3. anything different from section 3, and why
4. the smallest version worth launching
5. the build order, and the biggest risks

Start `docs/decisions.md` as a table: date, decision, reason, who disagreed and why.

**Stop.** Wait for a yes.

### Step 3: Build the skeleton

1. Move this guide to `docs/REBUILD-GUIDE.md`, then create the files in section 5. Replace `myapp` and `My App` with the real names, and `/app` if the address differs.
2. Add one backend module folder and one placeholder page for each thing marked **keep** or **change**.
3. Give every part and library a line in `WHY.md`.
4. Run `npm install`, `npm run check`, then `npm run dev`, and open every page.
5. Break one rule on purpose, see the test fail, and undo it.

No real features yet.

**Stop.** Show the result. Offer to save it as the first git commit.

### Step 4: Build one thin slice

Pick one small feature that goes all the way through: page, backend, database and back. Set up the test version of the database here. Put this slice on a private test address, so hosting problems show up now and not at launch.

**Stop.** Agree that this is the pattern for everything else.

### Step 5: Build the rest, one feature at a time

A usual order: look and feel, public pages, login, main feature, other features, tracking.

For each feature:

1. Read the old version and its lines in the inventory.
2. Agree the data format in `contracts`, if frontend and backend both need it.
3. Write tests for the rules and sums, using examples from the old application.
4. Build the backend module, then the frontend feature, then connect each with one line.
5. Handle loading, empty, error and no-permission states.
6. Compare with the old version at 390 px and 1440 px wide.
7. Run `npm run check`, then update the inventory.

**Stop** after each feature. Show it and say what is next.

### Step 6: Move the data (only if there is real data)

1. Write a script that copies old data to the new shape. It must be safe to run twice.
2. Practise on a copy, never on the live database.
3. Compare counts and totals, and check a few records by hand.
4. Check that people can still log in. Old passwords may not move across, so plan this early.
5. Write down how to go back if it fails.

**Stop.** A person approves the real run.

### Step 7: Launch

- [ ] Every "keep" and "change" item in the inventory is done or dropped by agreement
- [ ] `npm run check` passes
- [ ] Main journeys work on a real phone and a computer
- [ ] Old addresses still work or redirect to the right new page
- [ ] One person can't see or change another person's data
- [ ] No secrets in the code or in git history
- [ ] Privacy page matches what is really collected
- [ ] Errors are recorded somewhere people will look
- [ ] Database backup exists, and restoring it has been tried
- [ ] The way back to the old application is written down and tested

**Stop.** Publish only after a clear yes. Keep the old application available until the new one has settled.

### Step 8: Tidy up

Remove placeholders, unused libraries and packages with only one user. Update `README.md`, `WHY.md` and `CLAUDE.md`.

---

## 5. Starter files

Tools: npm workspaces, TanStack Start and Router (both frontends), TanStack Query (webapp only), Hono (backend), TypeScript, Vite. Needs Node 22.18 or newer, which runs TypeScript files directly.

These versions worked together in December 2026. Keep them for the first run, then update on purpose.

`routeTree.gen.ts` files are made by the build. Never write or edit them.

#### `package.json`
```json
{
  "name": "myapp",
  "private": true,
  "type": "module",
  "engines": { "node": ">=22.18" },
  "workspaces": ["apps/*", "packages/*"],
  "scripts": {
    "dev": "concurrently -k -n website,webapp,backend \"npm run dev -w @myapp/website\" \"npm run dev -w @myapp/webapp\" \"npm run dev -w @myapp/backend\"",
    "build": "concurrently -g -n website,webapp \"npm run build -w @myapp/website\" \"npm run build -w @myapp/webapp\"",
    "test": "node --test tests/*.test.ts",
    "typecheck": "concurrently -g -n website,webapp,backend \"npm run typecheck -w @myapp/website\" \"npm run typecheck -w @myapp/webapp\" \"npm run typecheck -w @myapp/backend\"",
    "check": "npm test && npm run build && npm run typecheck"
  },
  "devDependencies": {
    "@types/node": "^26.6.12",
    "@types/react": "^19.3.4",
    "@types/react-dom": "^19.3.0",
    "@vitejs/plugin-react": "^6.4.0",
    "concurrently": "^10.1.0",
    "typescript": "^7.1.2",
    "vite": "^8.4.6"
  }
}
```

#### `tsconfig.base.json`
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["esnext"],
    "module": "esnext",
    "moduleResolution": "bundler",
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "allowImportingTsExtensions": true,
    "erasableSyntaxOnly": true
  }
}
```

#### `.gitignore`
```
node_modules
dist
.tanstack
.env*
.DS_Store
```

#### `CLAUDE.md`
```md
@README.md

Read `docs/REBUILD-GUIDE.md` for the steps, `docs/inventory.md` for what is done and `docs/decisions.md` for what was agreed. Ask before starting a new part.
```

#### `README.md`
```md
# My App

Run `npm install` once, `npm run dev` to open everything at http://localhost:3000, and `npm run check` before every release.

Copy the structure, "Where does a file go?" and the rules from section 3 of the rebuild guide here.
```

#### `WHY.md`
```md
# Why each part exists

Every app, package, backend module and outside library has a line here. A test fails if one is missing.

| Part | Why we have it | Without it |
|---|---|---|
| `apps/website` | Brings new people in, with pages Google can read | Nobody finds us |
| `apps/webapp` | Where people do their work after login | Nothing to come back to |
| `apps/backend` | The only part that touches saved data | Nothing is saved |
| `packages/brand` | One look in every app | The apps slowly stop matching |
| `packages/contracts` | One agreed data format between apps and backend | Saving breaks when one side changes |
| `modules/auth` | Knows who the person is | Saved data belongs to nobody |

## Outside libraries

| Library | Why we have it | Without it |
|---|---|---|
| `react`, `react-dom` | Builds the screens | We write our own screen updates |
| `@tanstack/react-start` | Prepares pages in advance, so they open fast | Google and slow phones wait for JavaScript |
| `@tanstack/react-router` | Page addresses, checked by the types | We write our own routing |
| `@tanstack/react-query` | Loads and saves data, with retries (webapp only) | We write retries ourselves |
| `hono` | A small way to answer backend requests | We write our own request handling |
| `@hono/node-server` | Runs Hono with Node | The backend can't start |
| `vite`, `@vitejs/plugin-react` | Builds the two frontends | Nothing builds |
| `typescript`, `@types/node`, `@types/react`, `@types/react-dom` | Finds mistakes before people do | Mistakes show up live |
| `concurrently` | Starts all three apps with one command | Three terminal windows |
```

### Packages

#### `packages/brand/package.json`
```json
{
  "name": "@myapp/brand",
  "private": true,
  "type": "module",
  "exports": { ".": "./src/index.ts", "./brand.css": "./src/brand.css" }
}
```

#### `packages/brand/src/index.ts`
```ts
export const appName = 'My App'
```

#### `packages/brand/src/brand.css`
```css
/* Colours and font for every app. Take the real values from the old application. */
:root { --ink: #1b2440; --page: #fff; --main: #2457d6; }
* { box-sizing: border-box; }
body { margin: 0; color: var(--ink); background: var(--page); font: 1rem/1.5 system-ui, sans-serif; }
a { color: var(--main); }
```

#### `packages/contracts/package.json`
```json
{
  "name": "@myapp/contracts",
  "private": true,
  "type": "module",
  "exports": { ".": "./src/index.ts" }
}
```

#### `packages/contracts/src/index.ts`
```ts
// Data formats the apps and the backend agree on.
// Add fields freely. Never rename or remove one that is still in use.

/** GET /api/status */
export type Status = { ok: boolean }
```

### Backend

#### `apps/backend/package.json`
```json
{
  "name": "@myapp/backend",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "node --watch src/start.ts",
    "start": "node src/start.ts",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@hono/node-server": "^2.2.0",
    "@myapp/contracts": "*",
    "hono": "^5.0.6"
  }
}
```

#### `apps/backend/tsconfig.json`
```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": { "types": ["node"] },
  "include": ["src"]
}
```

#### `apps/backend/src/server.ts`
```ts
import type { Status } from '@myapp/contracts'
import { Hono } from 'hono'
import { auth } from './modules/auth/index.ts'

// Connects the modules, one line each. A new feature adds a line here.
export const server = new Hono()
  .basePath('/api')
  .get('/status', (c) => c.json({ ok: true } satisfies Status))
  .route('/auth', auth)
```

#### `apps/backend/src/start.ts`
```ts
import { serve } from '@hono/node-server'
import { server } from './server.ts'

const port = Number(process.env.PORT ?? 3002)
serve({ fetch: server.fetch, port }, () => console.log(`Backend: http://localhost:${port}/api/status`))
```

#### `apps/backend/src/modules/auth/index.ts`
```ts
import { Hono } from 'hono'

// Sign-up, login and sessions. Not built yet.
// The module's front door: other code imports only this file.
export const auth = new Hono()
```

#### `apps/backend/src/database/index.ts`
```ts
// The database connection and tables. Only modules may import it. Not built yet.
export {}
```

### Website

#### `apps/website/package.json`
```json
{
  "name": "@myapp/website",
  "private": true,
  "type": "module",
  "scripts": { "dev": "vite dev", "build": "vite build", "typecheck": "tsc --noEmit" },
  "dependencies": {
    "@myapp/brand": "*",
    "@tanstack/react-router": "^1.172.1",
    "@tanstack/react-start": "^1.170.3",
    "react": "^19.3.1",
    "react-dom": "^19.3.1"
  }
}
```

#### `apps/website/tsconfig.json`
```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": { "lib": ["dom", "dom.iterable", "esnext"], "jsx": "react-jsx", "types": ["vite/client", "node"], "paths": { "@/*": ["./src/*"] } },
  "include": ["src", "vite.config.ts"]
}
```

#### `apps/website/vite.config.ts`
```ts
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // While developing, one address opens all three apps, as it will when live.
  server: {
    port: 3000,
    strictPort: true,
    proxy: { '/app': { target: 'http://localhost:3001', ws: true }, '/api': 'http://localhost:3002' },
  },
  resolve: { tsconfigPaths: true },
  plugins: [
    // Every page is prepared at build time. Links into the web app aren't followed: it is a separate app.
    tanstackStart({ prerender: { enabled: true, crawlLinks: false, failOnError: true } }),
    react(),
  ],
})
```

#### `apps/website/src/router.tsx`
```tsx
import { createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  return createRouter({ routeTree, scrollRestoration: true, defaultPreload: 'intent' })
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
```

#### `apps/website/src/routes/__root.tsx`
```tsx
import { appName } from '@myapp/brand'
import brand from '@myapp/brand/brand.css?url'
import { HeadContent, Link, Scripts, createRootRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: appName },
    ],
    links: [{ rel: 'stylesheet', href: brand }],
  }),
  shellComponent: Document,
  notFoundComponent: () => (
    <main>
      <h1>We can’t find that page</h1>
      <p><Link to="/">Go to the home page</Link></p>
    </main>
  ),
})

function Document({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
```

#### `apps/website/src/routes/index.tsx`
```tsx
import { appName } from '@myapp/brand'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

// The web app is a separate app, so this is a plain link and not a <Link>.
function Home() {
  return (
    <main>
      <h1>{appName}</h1>
      <p>This page isn’t built yet.</p>
      <p><a href="/app/">Open the app</a></p>
    </main>
  )
}
```

### Webapp

#### `apps/webapp/package.json`
```json
{
  "name": "@myapp/webapp",
  "private": true,
  "type": "module",
  "scripts": { "dev": "vite dev", "build": "vite build", "typecheck": "tsc --noEmit" },
  "dependencies": {
    "@myapp/brand": "*",
    "@myapp/contracts": "*",
    "@tanstack/react-query": "^5.108.10",
    "@tanstack/react-router": "^1.172.1",
    "@tanstack/react-start": "^1.170.3",
    "react": "^19.3.1",
    "react-dom": "^19.3.1"
  }
}
```

#### `apps/webapp/tsconfig.json`
```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": { "lib": ["dom", "dom.iterable", "esnext"], "jsx": "react-jsx", "types": ["vite/client", "node"], "paths": { "@/*": ["./src/*"] } },
  "include": ["src", "vite.config.ts"]
}
```

#### `apps/webapp/vite.config.ts`
```ts
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/app/', // the web app lives at /app, under the website's address
  server: { port: 3001, strictPort: true, proxy: { '/api': 'http://localhost:3002' } },
  resolve: { tsconfigPaths: true },
  plugins: [
    tanstackStart({ router: { basepath: '/app' }, prerender: { enabled: true, crawlLinks: false, failOnError: true } }),
    react(),
  ],
})
```

#### `apps/webapp/src/router.tsx`
```tsx
import { createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  return createRouter({ routeTree, scrollRestoration: true, defaultPreload: 'intent', basepath: '/app' })
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
```

#### `apps/webapp/src/routes/__root.tsx`
```tsx
import { appName } from '@myapp/brand'
import brand from '@myapp/brand/brand.css?url'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { HeadContent, Link, Scripts, createRootRoute } from '@tanstack/react-router'
import { type ReactNode, useState } from 'react'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: appName },
    ],
    links: [{ rel: 'stylesheet', href: brand }],
  }),
  shellComponent: Document,
  notFoundComponent: () => (
    <main>
      <h1>We can’t find that page</h1>
      <p><Link to="/">Go to the start</Link></p>
    </main>
  ),
})

function Document({ children }: { children: ReactNode }) {
  const [client] = useState(() => new QueryClient())
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        <QueryClientProvider client={client}>{children}</QueryClientProvider>
        <Scripts />
      </body>
    </html>
  )
}
```

#### `apps/webapp/src/routes/index.tsx`
```tsx
import { createFileRoute } from '@tanstack/react-router'
import { ServerStatus } from '@/features/status/ServerStatus'

export const Route = createFileRoute('/')({ component: Start })

function Start() {
  return (
    <main>
      <h1>Start</h1>
      <p>This page isn’t built yet.</p>
      <ServerStatus />
    </main>
  )
}
```

#### `apps/webapp/src/features/status/ServerStatus.tsx`
```tsx
import type { Status } from '@myapp/contracts'
import { useQuery } from '@tanstack/react-query'

/** An example of the whole chain: page, feature, agreed format, backend. Remove it once a real feature does this. */
export function ServerStatus() {
  const { data, isPending } = useQuery({
    queryKey: ['status'],
    queryFn: async (): Promise<Status> => {
      const reply = await fetch('/api/status')
      if (!reply.ok) throw new Error(`Status ${reply.status}`)
      return reply.json()
    },
  })
  if (isPending) return <p>Checking the server…</p>
  return <p>{data?.ok ? 'The server is working.' : 'We can’t reach the server.'}</p>
}
```

### Tests

#### `tests/backend.test.ts`
```ts
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { server } from '../apps/backend/src/server.ts'

test('the backend answers', async () => {
  const reply = await server.request('/api/status')
  assert.deepEqual([reply.status, await reply.json()], [200, { ok: true }])
})
```

#### `tests/structure.test.ts`
```ts
// The rules that keep the parts separate. If one fails, move the code; don't loosen the rule.
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join, normalize } from 'node:path'
import { test } from 'node:test'

const folders = (path: string) => readdirSync(path, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => join(path, e.name))
const workspaces = [...folders('apps'), ...folders('packages')]
const json = (path: string) => JSON.parse(readFileSync(path, 'utf8'))
const names = new Map(workspaces.map((w) => [json(`${w}/package.json`).name as string, w]))

const files = workspaces.flatMap((w) =>
  readdirSync(`${w}/src`, { recursive: true, encoding: 'utf8' })
    .filter((f) => /\.tsx?$/.test(f) && !f.endsWith('routeTree.gen.ts'))
    .map((f) => ({ home: w, path: join(w, 'src', f) })),
)

/** What a file imports: a project path for its own files, a package name for everything else. */
const imports = files.flatMap(({ home, path }) =>
  [...readFileSync(path, 'utf8').matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)].map(([, to]) => ({
    home,
    path,
    to: to.startsWith('@/') ? join(home, 'src', to.slice(2)) : to.startsWith('.') ? normalize(join(dirname(path), to)) : to,
    own: /^(@\/|\.)/.test(to),
  })),
)
type Import = (typeof imports)[number]
const none = (bad: (i: Import) => unknown) => assert.deepEqual(imports.filter(bad).map((i) => `${i.path} imports ${i.to}`), [])
const library = (name: string) => name.split('/').slice(0, name.startsWith('@') ? 2 : 1).join('/')

test('no file reaches into another app or package by path', () => none((i) => i.own && !i.to.startsWith(`${i.home}/src/`)))

test('nothing imports an app', () => none((i) => names.get(library(i.to))?.startsWith('apps/')))

test('every app and package lists what it uses', () => {
  none((i) => {
    if (i.own || i.to.startsWith('node:')) return false
    const { dependencies, peerDependencies } = json(`${i.home}/package.json`)
    return !{ ...dependencies, ...peerDependencies }[library(i.to)]
  })
})

/** The part of a folder such as features/ that a path is in, or undefined. */
const part = (path: string, folder: string) => path.match(new RegExp(`/src/${folder}/([^/]+)`))?.[1]

test('backend modules use each other only through index.ts', () => {
  none((i) => part(i.to, 'modules') && part(i.to, 'modules') !== part(i.path, 'modules') && !i.to.endsWith('/index.ts'))
})

test('only backend modules use the database', () => {
  none((i) => part(i.to, 'database') && !part(i.path, 'modules') && !part(i.path, 'database'))
})

test('features never import each other', () => {
  none((i) => part(i.path, 'features') && part(i.to, 'features') && part(i.path, 'features') !== part(i.to, 'features'))
})

test('there is no junk drawer', () => {
  const all = workspaces.flatMap((w) => [w, ...readdirSync(`${w}/src`, { recursive: true, encoding: 'utf8' }).map((f) => `${w}/src/${f}`)])
  assert.deepEqual(all.filter((p) => /\/(utils?|common|helpers?|misc|shared)(\.tsx?)?$/i.test(p)), [])
})

test('every part and library has a reason in WHY.md', () => {
  const reasons = readFileSync('WHY.md', 'utf8').split('\n').filter((l) => l.startsWith('| `') && l.split('|').slice(2, 4).every((c) => c.trim()))
  const written = new Set(reasons.flatMap((l) => [...l.split('|')[1].matchAll(/`([^`]+)`/g)].map((m) => m[1])))
  const modules = folders('apps/backend/src/modules').map((m) => m.replace('apps/backend/src/', ''))
  const libraries = ['.', ...workspaces]
    .map((w) => json(`${w}/package.json`))
    .flatMap((p) => Object.keys({ ...p.dependencies, ...p.devDependencies }))
    .filter((l) => !names.has(l))
  assert.deepEqual([...new Set([...workspaces, ...modules, ...libraries])].filter((p) => !written.has(p)), [])
  for (const p of written) if (/^(apps|packages)\//.test(p)) assert.ok(existsSync(p), `${p} is in WHY.md but doesn't exist`)
})
```

---

## 6. Problems we already met

| Problem | What to do |
|---|---|
| Type check fails on `routeTree.gen` in a fresh copy | Run `npm run build` first; it makes that file. `npm run check` already does this |
| The website build fails on links into the webapp | Keep `crawlLinks: false`, and use a plain `<a>` between apps |
| A page with a changing part in its address, such as `/order/$id`, isn't prepared at build time | This is expected. Check on the real host that opening such an address directly works |
| Backend files don't start | Node runs them directly, so write `.ts` in relative imports, and avoid `enum` and other TypeScript that needs converting |
| ESLint's TypeScript rules may not support the newest TypeScript | Check support before adding ESLint. The structure test covers the import rules without it |
| Webapp pages or styles return 404 | `base` in Vite, `basepath` in both the Vite plugin and the router, and the website's proxy must all use the same address |
| Three apps, one live address | The proxy works only while developing. The host needs its own rules: `/app` to the webapp, `/api` to the backend, the rest to the website. Settle this in step 4 |

## 7. Finished means

- the structure test passes, and nobody loosened it to make it pass
- a new person can read `README.md` and `WHY.md` and know where a new file goes
- adding a feature means a new folder and one line to connect it
- everything in the inventory is built, or dropped by agreement
