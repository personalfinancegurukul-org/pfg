# Website

The public pages, at `/`. Built with Next.js as plain files. It has its own `npm install`. The look is in `docs/standards.html`.

```sh
npm install        # once
npm run dev        # http://localhost:3000
npm test           # the health check's sums, the Money Check and the road's 48 modules and 397 topics
npm run typecheck
npm run build      # writes plain files to out/
```

- Live at https://personalfinancegurukul.com (Vercel, since 28 December 2026; the old https://pfg-beta.vercel.app no longer works). Pushing to `master` on GitHub (`personalfinancegurukul-org/pfg`) publishes it in about a minute, so push only when the user asks. The build is a static export: no server code. Sign-up and login are in the web app at `/learn`.
- To run all three apps at http://localhost:3000, use `npm run dev` in the main folder: the web app's server passes everything that isn't `/learn` or `/api` to the website on 3001. `npm run dev` in this folder runs the website alone, without login.
- `/learn` is another app, so link to it with `components/Link.tsx`. `lib/member.ts` knows if someone is logged in (a note the web app leaves), and the menu then shows “Continue learning”. `components/Visit.tsx` counts a visit once, with no name or IP. `components/Video.tsx` plays YouTube inside the page, only after a tap.
- `vercel.json` in the main folder says which address opens which app. Vercel keeps `/learn` in the address inside the web app, so its build copies the files to `dist/site/learn` (a test checks). An app's build tools must be in its own `package.json`, as Vercel installs each app alone. It also sends the old address `/finance-check.html` to `/finance-check`, for links people already shared.
- Netlify is no longer used. `personal-finance-gurukul.netlify.app` (in the user's account, publishing locked) still shows the 24 December 2026 version. Don't publish to it.
- `/finance-check` (My Finance Check, playable; the landing page, menu and footer open it) is `app/(check)/finance-check/page.tsx`. It shows the three files in `check/`, which `docs/design/source/play.py` writes together with the v9 page, changing only links, the font (kept in `public/fonts`, so Google isn't called) and words about saving: never edit them by hand. Test it with `./check.sh site http://localhost:3000`. `/health-check` still works but nothing links to it.
- `app/(site)` and `app/(check)` each have their own root layout, because the check's short class names clash with `globals.css`. The names in brackets aren't part of the address.
- Pages: `/` (v9 landing page), `/health-check` (ten steps, then a report), `/our-story` (the channel's aim, the five friends, and one worry solved in five scenes to show how lessons work; no dates or yearly plan, the user's choice), `/road` (every module and topic, in the look of v9's `02-learning-path.html` but with no progress, which is in the web app; the bar that stays on screen is `components/RoadBar.tsx`), `/how-it-works` (what a learner does, with pictures of the real app in `public/how`), `/sign-up` (an old address that opens `/learn/sign-up`), `/guides` and seven guides for people searching on Google (listed in `lib/guides.ts`; words from the module scripts in `docs/Lessons/`; shared parts in `components/Guide.tsx` and `GuideDemo.tsx`; sums in `lib/guide-sums.ts`, tested. Rates and rules in them were checked on 30 December 2026), `/privacy` (hidden: nothing links to it until the user approves the new words, see `TODO.md`).
- `public/opengraph-image.png` is the picture for shared links. `SITE` in `lib/share.ts` is the live address, used for that picture, each page's main address, `app/robots.ts` and `app/sitemap.ts`: change it there if the site moves. Add new pages to the list in `app/sitemap.ts`. `/health-check`, `/sign-up` and `/privacy` are kept out of Google on purpose, and so are the guides until a finance expert has read them: then make `CHECKED` true in `lib/guides.ts`.
- Only lesson 1 of module 1.1 is open, to people with an account (the user, 31 December 2026); the others say “Coming soon”. To open one, add `"open": true` to it in its module's JSON. Say “the first lesson is open”, and don't promise the rest as ready. `/finance-check#sample` opens the sample result.
- `lib/health.ts` holds the health check's sums, advice and sample; its rules are also listed for visitors in `components/HealthReport.tsx`, so change both. Answers live in memory only: never store them, send them or put them in a link. `components/MoneyHouse.tsx` is the house drawing.
- `lib/money.ts` holds the Money Style Quiz (called Money Check until 26 December 2026)'s questions and results. `lib/road.json` came from the roadmap, and must stay the same as the one in `packages/content` (a test checks).
- `public/email` has the pictures in our emails (`apps/backend/README.md`). Emails already sent use them, so never rename or delete one.
- Drawings in `public/art` are image files, so they can't use the page's colours or font: write real colours in them. Drawings with words in them are in `art/` and go inside the page through `components/Art.tsx`.
- `app/globals.css` is the design's CSS. Compare a changed page with its v9 page at 390 and 1440 px.
