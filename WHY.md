# Why each part exists

Every app, shared package, backend module and outside library has one line here. A test fails if one is missing. If a reason needs the word “and” to join two jobs, split the part.

| Part | Why we have it | Without it |
|---|---|---|
| `apps/website` | Brings new people in, with pages that Google can read | Nobody finds us |
| `apps/webapp` | Where people learn and come back | Nowhere to take lessons |
| `apps/backend` | The only part that touches saved data | Nothing is saved or tracked |
| `packages/brand` | One look in every app | The apps slowly stop matching |
| `packages/content` | One copy of what we teach | Two apps show different lessons or answers |
| `packages/contracts` | One agreed data format between apps and backend | Saving breaks when one side changes |
| `platform/auth` | One login for every product we make | Each product builds its own login |
| `platform/visitors` | One way to count visits for every product we make | Each product builds its own counting |
| `modules/auth` | Gives the shared login PFG's settings | PFG's emails end up in the shared login |
| `modules/contact` | Passes a visitor's message to our mailbox | People without a mail app can't reach us |
| `modules/profile` | Keeps what only PFG knows about a learner | Money styles end up in the shared login |
| `modules/experiments` | Shows a feature to some users first | Every change reaches everyone at once |
| `modules/learning` | Gives the app its levels, modules and lessons | Quiz answers end up in the browser |
| `modules/progress` | Remembers what a learner finished | People start again on every phone |
| `modules/visitors` | Gives the shared visitor counting PFG's settings | PFG's event names end up in the shared platform |
| `modules/tracking` | Shows where people visit and leave | We guess what to improve |

## Outside libraries

| Library | Why we have it | Without it |
|---|---|---|
| `react`, `react-dom` | Builds the screens | We write our own screen updates |
| `@tanstack/react-start` | Prepares pages in advance, so they open fast | Google and slow phones wait for JavaScript |
| `@tanstack/react-router` | Page addresses, checked for broken links by the types | We write our own routing |
| `@tanstack/react-query` | Loads and saves progress, with retries (web app only) | We write retries ourselves |
| `@fontsource-variable/manrope` | The brand font, from our own address | The font comes from another company’s server |
| `hono` | A small way to answer backend requests | We write our own request handling |
| `@hono/node-server` | Runs Hono with Node | The backend can’t start on a computer |
| `nodemailer`, `@types/nodemailer` | Sends the codes through any mail service | We write the email protocol ourselves |
| `@vercel/functions` | Lets Vercel finish an email, and close database connections, before it pauses the backend | Sign-up codes may never arrive |
| `pg`, `@types/pg` | Talks to Postgres | We write the database connection ourselves |
| `@node-rs/argon2` | Turns passwords into hashes that are slow to guess | A leaked database gives away passwords |
| `@electric-sql/pglite` | A Postgres inside the tests | Login can't be tested without Docker |
| `next` (in `apps/website`) | Builds the website into plain files | No public pages |
| `vite`, `@vitejs/plugin-react` | Builds the web app; TanStack Start needs it | Nothing builds |
| `typescript`, `@types/node`, `@types/react`, `@types/react-dom` | Finds mistakes before people do | Mistakes show up on the live site |
| `concurrently` | Starts all three apps with one command | Three terminal windows |
