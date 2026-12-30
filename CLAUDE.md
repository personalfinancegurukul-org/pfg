# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Start of every session: ask first

Read `TODO.md`. In your first reply, tell the user in a few simple lines where things stand and what is next, then ask what they want to work on. If their first message already asks for something specific, do that, and mention the next to-do item at the end. Do not start a to-do item without a yes. Update `TODO.md` when something is finished, added or parked.

## What this is

PersonalFinanceGurukul: an India-first platform that teaches adults (18+) about money. The user approved the v8 design on 24 December 2026, and the real product is now being built. Phase 1 is built in this repo by two people with AI, with a goal of about a month from 25 December 2026. It was a separate folder, `../pfg-app`, until 27 December 2026; that copy is an old backup, so don't change it. `readme.md` has the structure and rules, `WHY.md` the reason for each part, `docs/REBUILD-GUIDE.md` the steps, and `docs/architecture.html` is the picture. Run `npm run check` in the main folder before a release. Sign-up and login work; `TODO.md` says what is next. In the web app, pages in `routes/_in` need login. Start each part only after the user says yes:

1. `apps/website` (Next.js, at `/`): public pages, the only website. It isn't a workspace and has its own `npm install`. For one day there was a second one, `apps/website-new`; on 30 December 2026 the user chose this one, and everything moved in (the old code is in git at `3dd322f`).
2. `apps/webapp` (TanStack Start and Query, at `/learn`): sign-up, lessons, progress.
3. `apps/backend` (Hono, at `/api`): modules `auth`, `profile`, `progress`, `tracking`, `experiments`. Login is our own, in `platform/auth`, which knows nothing about PFG: read its `README.md` before any login work. The database is plain Postgres (Docker on your own computer, Supabase for the live one, only as a database; it can move to AWS later). The tables are listed in `readme.md` with the rules for changing them: once live, never edit a table file that has run, only add the next number. Never run `npm run db:live` unless the user asks. Auth's schema is `platform_auth`, because Supabase has its own `auth`. Tracking records actions, never money amounts; the privacy page and consent come first. Each module stands alone: its own `tables` folder of SQL, its own schema (`pfg_NAME`), and no links to another module's tables.

`docs/design/v9` is the reference for how every page looks.

## Branches

`master` is the source of truth (the user, 30 December 2026): work there. `new-platform` was joined into it that day, so it has the website, web app and backend too. `master-backup-2026-12-30` keeps `master` as it was before. A push to `master` publishes the live site, so push only when the user asks.

## Sources, in order

1. `docs/product-flow/overall_roadmap.html` is the source of truth for content (6 levels, 48 modules, 397 topics, 42 tools). It and `module_phase_1.html` are the user's originals: never edit them. `docs/design/source/roadmap_text.txt` is the roadmap as searchable text.
2. The brand guidelines lead every design: `docs/roadmap/PersonalFinanceGurukul_Channel_Roadmap.html` has the summary (under "The brand, decided"), and `docs/design/source/logo.html` the full rules (logo, colour codes, type, visual language, guardrails). Ask the user before departing from them. Use the logo artwork unchanged. The name carries the tagline “Learn • Experiment • Grow” under it (`WT` in `pages.py`, `Logo` in `components/Site.tsx`), except in the app's side panel.
3. `docs/product-flow/platform_flow.html` is an early mock-up with an old 80% pass mark. The designs use 70% to pass and 85% for strong.

## Versions

`docs/design/v9` is current: v8 plus a new landing page (money styles are part of the money house section there) and the money health check. `apps/website` follows it. `v1` to `v8` are frozen: never change them. Small changes go into the current version. For a big change of direction, ask, then copy to a new version folder and change `OUT` in `source/pages.py` and the `v9` paths in `source/check.sh`.

## The public website, `apps/website`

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
- `vercel.json` (in the main folder, and here for the time the site is released alone) sends the old address `/finance-check.html` to `/finance-check`, for links people already shared.
- Netlify is no longer used. `personalfinancegurukul.netlify.app` is gone, and `personal-finance-gurukul.netlify.app` (in the user's account, publishing locked) still shows the 24 December 2026 version. Don't publish to it. `netlify.toml` is left over.
- `/finance-check` (My Finance Check, playable; the landing page, menu and footer open it) is `app/(check)/finance-check/page.tsx`. It shows the three files in `check/`, which `docs/design/source/play.py` writes together with the v9 page, changing only links, the font (kept in `public/fonts`, so Google isn't called) and words about saving: never edit them by hand. Test it with `./check.sh site http://localhost:3000`. `/health-check` still works but nothing links to it.
- `app/(site)` and `app/(check)` each have their own root layout, because the check's short class names clash with `globals.css`. The names in brackets aren't part of the address.
- Pages: `/` (v9 landing page), `/health-check` (ten steps, then a report), `/our-story` (the channel's aim, the five friends, and one worry solved in five scenes to show how lessons work; no dates or yearly plan, the user's choice), `/road` (every module and topic, in the look of v9's `02-learning-path.html` but with no progress, which is in the web app; the bar that stays on screen is `components/RoadBar.tsx`), `/how-it-works` (what a learner does, with pictures of the real app in `public/how`), `/sign-up` (an old address that opens `/learn/sign-up`), `/guides` and seven guides for people searching on Google (listed in `lib/guides.ts`; words from the module scripts in `docs/Lessons/`; shared parts in `components/Guide.tsx` and `GuideDemo.tsx`; sums in `lib/guide-sums.ts`, tested. Rates and rules in them were checked on 30 December 2026), `/privacy` (hidden: nothing links to it until the user approves the new words, see `TODO.md`).
- `public/opengraph-image.png` is the picture for shared links. `SITE` in `lib/share.ts` is the live address, used for that picture, each page's main address, `app/robots.ts` and `app/sitemap.ts`: change it there if the site moves. Add new pages to the list in `app/sitemap.ts`. `/health-check`, `/sign-up` and `/privacy` are kept out of Google on purpose, and so are the guides until a finance expert has read them: then make `CHECKED` true in `lib/guides.ts`.
- Only lesson 1 of module 1.1 is open, to people with an account (the user, 31 December 2026); the others say “Coming soon”. To open one, add `"open": true` to it in its module's JSON. Say “the first lesson is open”, and don't promise the rest as ready. `/finance-check#sample` opens the sample result.
- `lib/health.ts` holds the health check's sums, advice and sample; its rules are also listed for visitors in `components/HealthReport.tsx`, so change both. Answers live in memory only: never store them, send them or put them in a link. `components/MoneyHouse.tsx` is the house drawing.
- `lib/money.ts` holds the Money Style Quiz (called Money Check until 26 December 2026)'s questions and results. `lib/road.json` came from the roadmap, and must stay the same as the one in `packages/content` (a test checks).
- Drawings in `public/art` are image files, so they can't use the page's colours or font: write real colours in them. Drawings with words in them are in `art/` and go inside the page through `components/Art.tsx`.
- `app/globals.css` is the design's CSS. Compare a changed page with its v9 page at 390 and 1440 px.

## Design commands

Run from `docs/design/source`:

```sh
python3 play.py              # rebuild all 29 pages of the current version
python3 cast.py              # rebuild docs/design/characters.html
python3 welcome.py           # rebuild docs/Lessons/00 Welcome/v2/welcome-video.mp4 (about 1 minute; needs ffmpeg, node, Chrome)
python3 demo.py              # rebuild finance-check-demo.mp4 in docs/Lessons/All Demos/03 How to Use My Finance Check in Detail/PFG_My_Finance_Check_Demo (tall, 1080x1920; plays the real check from apps/website/check, so rebuild it when the check changes)
python3 clips.py             # rebuild youtube-intro.mp4 and youtube-end.mp4 in docs/Lessons/Basic (film.py is shared by both video builders)
python3 thumb.py OUT.png "Line one" "line two" --who arnav --mood happy   # a thumbnail, 1280x720 (or 1080x1920 with --reel); /publish-kit uses it with the title and description
./check.sh                   # every page at 360, 768 and 1440 px, plus all links
./check.sh lesson            # one interaction test: lesson, budget, quiz, challenges, course, panel, learn, progress, account, health, finance, play, site or video
./check.sh shot 00-landing-home.html 390 900 /tmp/out.png   # picture of one page
```

`check.sh` compiles `shot.swift` (a small WebKit renderer, macOS only). Interaction tests print what the page shows, so read the output; they don't pass or fail on their own. Look at pictures of changed pages too, at phone and desktop size.

## Video agents

Each new video has its own folder, `videos/<name>/`, with a numbered folder for each step (the list is in section 9 of `video-guideline`); `rule-of-72` is the first. Older ones are in `docs/Lessons/`. `.claude/agents/` has 16 agents, one for each job in making a video. `video-producer` holds the order, the small team for most videos, and the three points where the user must say yes. The rules themselves are only in the `video-guideline` and `publish-kit` skills: change them there, not in the agents.

## Growth agents

Seven more agents in `.claude/agents/` plan and promote: growth-strategist, trend-researcher, website-seo, article-writer, social-promoter, publishing-manager, growth-analyst. Videos and thumbnails stay with the video agents. The rules are only in the `growth-guideline` skill. They save in `growth/`, which stays out of git. No agent posts, uploads or pays, and nothing may count visitors on the website until the privacy page changes.

## How the pages are made

**Never edit the HTML in `docs/design/v9` by hand.** It is generated, and the next build overwrites it.

Each builder imports everything from the one before it, so running the last one rebuilds all pages:

`art.py` + `gurpreet.py` (characters and places as SVG functions) → `pages.py` (shared CSS, `page()`, `appnav()`; landing, dashboard, road) → `lesson.py` (04a to 04d) → `last.py` (03, 05a, 05b, 06) → `more.py` (07, 08) → `day1.py` (09, 10, 11) → `flow.py` (12, 13, 14) → `map.py` (15) → `account.py` (17 profile, 18 change password) → `course.py` (16, course view; reads the video list from `roadmap_text.txt`) → `health.py` (19, money health check; its sums and report are in `health.js`) → `finance.py` (`My-Finance-Check.html`, a seven-part version of 19 waiting for the user's view; it takes its sums and advice from the first half of `health.js`, its screens, combo boxes (`LIST`) and extra findings (`deeper`) are in `finance.js`; its own class names start with `fc-` so they can't clash with older pages) → `play.py` (`20-finance-check-play.html`, My Finance Check as playable scenes; the user approved it, and the landing page opens it)

- **Video pages:** `17-video-template.html` (every kind of scene) `17-video-welcome.html` and `17-video-who-we-are.html` play a video from the plain script inside them. `video.py` builds them (`health.py` runs it at the end), `video.js` reads the script and plays it, and the scripts are in `source/videos/`. For a new video, add `videos/NAME.txt` and a `video(...)` line in `video.py`, or type in the page and press Save. The rules for writing a script are on the page under "How to write a script" (`HOW`). They are web pages, not mp4 files; `welcome.py` still makes the mp4.
- `tip.py` makes the small “i” tooltips (`tip()`, `TCSS`, `TJS`). Use them for meanings, never for words people need to answer.
- `report.js` is the result page of both My Finance Check and the playable version. `play.py` imports `finance.py`, so running it also rebuilds v9; it takes only the styles the result page needs (`only()`), because the form's short class names clash with the scenes.
- `icons.py` has the seven icons of My Finance Check, shared by `finance.py` and `play.py`.
- `house.py` draws the money house: water tank = emergency money, umbrella = insurance, sacks = loans, leaking pipe = card dues, garden = investments, kites = goals. `19-health-check.html#sample` opens a sample report.

- Characters stand with their feet at 0,0 and are about 330 units tall; place them with `at(x, y, scale, art, flip)`.
- `appnav()` is the left side panel and the top bar (menu button, language, sample notifications `NT`, profile menu). `page()` moves it to the top of the body and shifts desktop breakpoints (over 851px) by the panel's width, `PW`. From 1100px it can be collapsed to an icon strip with "PFG" (`MW` wide; class `mini` on `<html>`, remembered in `localStorage` as `pfg-menu`). Below 1100px it opens from the top bar. Landing, sign-up and the flow map don't have it.
- From 1100px, headers on logged-in pages are kept short (about 330px; the user found 270px cramped, the scene on the right) by the rules at the end of `SD_CSS`, so real content shows on a 1512×738 laptop window without scrolling. Check new pages at that size.
- `page()` turns `-v4.html` in links into `.html`. That suffix in the code is only a leftover.
- `pages.py` cuts the salary demo's CSS and script and the landing page questions out of `landing_v3.py` as text, and the logo out of `logo.html`. Those files are inputs, not something to run.
- `map.py` embeds pictures from `shots/`. After changing a screen on the flow map, take its picture again or the map shows the old one.
- A new learner's state travels in the URL hash: `n` name, `s` money style (0 to 3), `l` suggested lesson, `d` first-day progress, `m` lessons done in the module, `p` step to open, `r` first test score, `w=1` welcome video watched, `go` place to scroll to on Learn, `t` budget opened from Practise. `SD_JS` adds it to links and leaves the cleaned `m`, `won` and `r` in `<html>`'s dataset. Without it, app pages show Arnav's sample progress (66 topics, score 74, at the Market). Keep his numbers the same on every page.

## Design rules the user has chosen

- **Phone first:** most visitors are on a phone and will rarely use a computer. Design, build and check at 360 to 390 px wide and about 740 px tall before anything else. The question or main point goes near the top, the main button stays in reach, nothing needs swiping sideways, and long lists open on a tap. On the website, phone layout is at the end of `app/globals.css` and goes further than v9, so on phones the website leads, not v9.
- **Look:** inspired by 16personalities.com. Big drawn scenes, few boxes, wavy section edges, Manrope, navy openings. Icons use solid shapes with a light and a dark half.
- **Words:** simple, short, very little jargon. The roadmap's own title may appear in small text beside the simple one.
- **Money:** ₹ with Indian grouping (₹1,00,000). Pretend money, assumed returns stated, no product tips, no promised returns, no cash piles or rockets, no invented testimonials. Every page of the website says "For learning only. Not investment advice." The web app has no footer (the user, 30 December 2026).
- **Characters:** the five in `TODO.md`, no more. Keep their drawings as approved (`docs/design/characters.html`). One lead and one helper per lesson; all five only on big moments. Leads: Arnav Home, Meera Market, Farida Bank Street, Gurpreet The Shelter, Thomas Family House, all five The Hilltop. Show religion and region naturally, never as the subject of a money lesson, and avoid stereotypes.
- **Clear first, playful second:** on anything with steps, always show which step this is, all the steps, and what is being asked, in plain words. A playful picture may help answer the question, never replace it.
- **What to do, and where:** on every screen it must be a no-brainer what to do next. One short line says it. Only if someone does nothing for about 4 seconds, the thing to tap gets a black dotted border with a small ladybird walking along it (the user, 31 December 2026) and a small "Tap here" on the line, and any tap takes it away. No tours, dark screens, pop-ups or moving hands: the user tried them and turned them down on 30 December 2026. If nothing is picked yet, the screen says so, and a picked option can be unpicked.
- **Lessons are real stories:** the video tells the story, then Practise is a real-life problem, a small game, a choice and what happens. The quiz follows, then the learner's own numbers (extra: the lesson is done after the quiz). No bare question and answer. The next item comes by itself, without a "Next" tap each time. Right and wrong messages use the same box and differ only in colour and sign. The lesson is the parent on its own strip: its module and its name, with no "5 of 5", because its steps are the only thing counted inside a lesson (the user, 30 December 2026). The road counts lessons, and the module test there has its own box, apart from the lessons. Below it, v9's road with a round stop for each step always shows where they are and what is left (Watch, Practise, Quiz, Your numbers: the user, 30 December 2026): done has a tick and opens again on a tap, now is gold (ring and label), the rest is white. After each step a short screen says what is done and what comes next (`StepDone`, the user, 30 December 2026). The strip has a breadcrumb: Learn › module. The count inside a stage ("Bill 4 of 6") is smaller.
- **Every lesson screen has three areas** (the user, 31 December 2026): top (lesson and steps), middle (the content, which fills what is left) and bottom (`<Bottom>` in `features/lesson/Bottom.tsx`: the main button and small links, always touching the edge of a phone). The layout is in one place, at the start of `lesson.css`. When something looks wrong on one screen, fix it there for all, then look at every screen. A test checks that main buttons are inside `<Bottom>`.
- **Lessons feel like the video:** lesson 1's bills walk in and take coins, day turns to night, and choices are doors (`story/Pay.tsx`, `story/Choose.tsx`). On a computer (900px and wider) a lesson is a real wide page: the scene on the left, the message and button on the right, the video beside its points. The learner's own name comes only at “Lesson done” and in Your numbers; the story is always about our characters (the user, 30 December 2026).
- **Lessons open one after another** (the user, 31 December 2026): each when the one before it is done, with any score; one already begun stays open. The backend decides (`lockOf` in `learning/lesson.ts`). On the road it is only a small lock.
- **Points** (the user, 31 December 2026): 10 for each right answer and 10 for finishing, best try, for learning and never as coins or money (`lib/points.ts`). They will lead to badges.
- **Quiz questions:** the lesson's helper asks in a small scene. The last sentence of a question is shown big and the facts before it small, so write the question last. An answer that starts with a friend's name shows their face, others a letter (`Quiz.tsx`).
- **A finished lesson can be done again:** it opens on “You've done this lesson” with every step to pick. Its Quiz step shows their latest answers beside the right ones (`Review.tsx`) with “Try the quiz again”. The best score counts, tries have no limit, and each game has “Start over”.
- **Money styles:** four (Arnav, Meera, Farida, Thomas). Gurpreet is "a mix", not a fifth style.
- **Sample content:** mark anything that isn't designed yet as such on the page; no dead ends.

## Working with this user

**Say it before you do it.** If you disagree with a request, or see a better way or a risk, say so before taking the step, with your reason and your pick. Then follow the user's decision. Log every disagreement and its outcome in `docs/decisions.md`, newest first.

Discuss and give a clear recommendation before changing the approved look, the characters or the guidelines. Show a drawing for approval before using it on pages.
