# To-do list

Last updated 29 December 2026. The design (now `docs/design/v9`) is approved and the real product is being built from it.

**Ask the user before starting anything on this list.**

## Building the real product
- [x] Public website in `apps/website`: landing page with the Money Check, the whole road, and a "coming soon" page for accounts.
- [x] Privacy page and sharing picture.
- [x] `/road` rebuilt to look like v9's Learn page, without anyone's progress (27 December 2026). The menu stays on screen, the logo has its tagline, and the footer is new.
- [x] YouTube and Instagram links in the footer, and YouTube on "Our story" (28 December 2026).
- [ ] Website fixes from the 30 December 2026 traffic review: pages say lessons are coming soon and what to do today, My Finance Check says what you get, `robots.txt`, `sitemap.xml`, main addresses and structured data added, `/health-check` kept out of Google. Built, **not published**. Waiting for the user's yes to push.
- [ ] Seven guides for people searching on Google, at `/guides` (salary, 50/30/20, emergency fund, compound interest, mutual funds, health insurance, retirement). Built on 30 December 2026, **not published**. A finance expert should read them, mutual funds, health insurance and retirement first.
- [ ] Welcome guide at `/welcome`, linked from the footer and the welcome story, not from the main menu (the user's choice) (branch `nominee-guide`, **not published**, 30 December 2026): what people get today and later, what they can do after each of the 48 modules (`lib/gains.ts`), the journey and how to use it. It links to the welcome video on YouTube and to the same video as a story to play, inside the guides layout (the user's choice, 30 December 2026) (`components/WelcomeStory.tsx`, at `/guides/welcome-to-personal-finance-gurukul`, topic "Start here"), which promises a lesson every third day and a Friday recap, as the video does. Update "Coming soon" there when lessons open.
- [ ] Money guides on `/guides` (branch `nominee-guide`, **not published**): all 150 topics now have an article (30 December 2026), with near-copies joined; `docs/article-topics.md` shows which covers what. Each lists the pages its facts came from; some are news or expert pages, as the official one didn't open. New ones go in `apps/website/lib/articles`, one shared page shows them all. Topics and their guides are in a menu on the left with a search (on a phone, behind a button), the page is in the middle and recommended guides are on the right (`components/GuideFrame.tsx`). The list shows tiles, nine more on scroll. Each guide has its own icon, drawn by `docs/design/source/guide_icons.py`: a new guide needs a line there. A finance expert should read every one, and a lawyer those on nominees and heirs. **Watch:** EPFO's board agreed on 19 November 2026 to ease PF withdrawals (10% to stay, 2-month wait); change `withdraw-pf-early` once that is in the Gazette. Look again at `tax.ts`, `schemes.ts` and the interest rates after each Budget and every three months.
- [ ] Growth agents: seven made on 30 December 2026 with the `growth-guideline` skill, not tried on real work yet. First job: ask growth-strategist for a week's plan.
- [ ] Google Search Console: the user adds the site, then sends it `sitemap.xml`.
- [ ] Add a contact email to the footer when the user sends it.
- [x] "Our story" page: why the channel exists, the five friends, how lessons work (acted out in five scenes) and where we focus. No yearly plan or dates on it, as they may change.
- [x] Website online: https://personalfinancegurukul.com, the main site (checked live on 28 December 2026; the old pfg-beta.vercel.app no longer works). A push to `master` publishes it. The My Finance Check links, broken there, are fixed.
- [ ] Decide what to do with the old copy at https://personal-finance-gurukul.netlify.app (24 December 2026 version, publishing locked).
- [x] Money health check on the website (`/health-check`), with the money house on the landing page and a new privacy page. Money styles are now part of the house section. Built on 25 December 2026, live since 26 December 2026.
- [ ] A finance expert checks the health check's rules of thumb (`apps/website/lib/health.ts`) (it is already live, so this is urgent).
- [ ] Link the report to real lessons and practice tools when they open.
- [ ] Add a contact email to the privacy page, and check that page against what Vercel keeps.
- [x] Links shared on WhatsApp and the like show the picture, now with the tagline (28 December 2026).
- [x] Agree the structure: a monorepo with three apps and three shared packages (`docs/architecture.html`).
- [ ] Agree what phase 1 includes (goal: about a month from 25 December 2026, two people). Suggested: one full module, not all 397 topics.
- [x] Skeleton of `../pfg-app`: every address opens a “not built yet” page, one test backend route, and tests for the structure rules.
- [ ] Bring the website into `../pfg-app/apps/website`, page by page, landing page first. Same looks; compare pictures before it replaces the live site. Ask before starting.
- [ ] Learning app in `../pfg-app/apps/webapp`. Ask before starting.
- [ ] Choose where `../pfg-app` is hosted and put its three apps behind one address.
- [ ] Backend modules in `../pfg-app/apps/backend`: `tracking` (after the privacy page and consent), `auth`, `progress`. Needs a database and login service, and the decision on passwords or email codes (suggested: email codes).

## Next, waiting for a yes
- **My Finance Check** (`docs/design/v9/My-Finance-Check.html`, made by `source/finance.py`): a friendlier, seven-part version of the money health check. The user wants it kept separate from page 19 and the playable version (25 December 2026). The landing page's Money Check is now called “Money Style Quiz”.
- **Playable finance check** (`docs/design/v9/20-finance-check-play.html`, made by `source/play.py`): the user approved the style on 25 December 2026. All seven parts are now scenes, ending in the money house. It has a start page, visible steps, plain questions and a page to check the answers. Savings is a tree that drops leaves, loans and investments are bricks with a slider and a box, and amounts start at ₹0. Waiting for the user: a look at the new scenes on a phone. It asks for age, health insurance is three numbered steps, the result page is the one from My Finance Check (shared in `source/report.js`), and it stays separate from page 19 and the form version (the user's decision). `docs/design/finance-check-play.html` is the user's backup of the approved page, for comparing: don't change, rebuild or delete it. Moved into v9 on 26 December 2026, and the v9 landing page opens it. Also in `apps/website` at `/finance-check`, live since 26 December 2026. A finance expert still has to check the questions and rules: urgent, as it is public.
1. **Lessons 2 to 5 of "Where does your salary go?"**, in the group chat story style, so one full module is complete. First ask: does the chat in lesson 1 (`docs/design/v8/10-first-lesson.html`) sound like real friends talking?

2. **More detailed characters.** A more detailed Arnav is drawn (`docs/design/arnav-polish.html`, made by `docs/design/source/arnav_detail.py`). Waiting for the user's yes before doing the other four or putting any on the pages.

## Design still to do
- [ ] Short New Year video (2:48, wide): hook, content, year plan, six stops, Friday check, welcome, coin intro, then part-#4. Finished on 30 December 2026 with the logo top right: `videos/new-year/final/youtube.mp4`, subtitles in `09-subtitles/youtube.srt`, title and description in `final/publishing-metadata.md`, made by `08-editing/build.py`. To post by 31 December 2026: lesson 1 "How money works" must be ready for 1 January, the free guide it promises must be on the website, and each Friday recap should ask its three questions.
- [ ] **Module 01.1, video 1, "The ₹80,000 card"** (2:47, wide, Arnav and Meera): folder `videos/m01-1-financial-health/`. The user approved the words (`02-script/script-v3.md`) on 30 December 2026, and that module 1.1 is the first lesson instead of "How money works". The user approved the hook. The full video is made (2:47, `final/youtube.mp4`, checked in `12-quality-check/qa-report.md`; code `m01_1_full.py` in the worktree `m01-1-video`, not committed) and waits for the user's view. Then: title, description, thumbnail, and video 2, "Four boxes", which the ending promises. Also: the New Year and second Welcome videos still say "How money works" on 1 January; change that line and the "Watch next" picture if they are not posted yet. A finance expert checks the script and My Finance Check before posting.
- [ ] SIP vs lump sum video, "All in, or tin by tin?" (5:00, wide): folder `videos/sip-vs-lump-sum/`. The user approved the words (`02-script/script-v2.md`), the tiffin and toy train idea and My Finance Check as the ending on 29 December 2026. The storyboard (98 shots) and the first four drawings were approved the same day. Now: drawing fixes, the toy coach and the 10-second hook. Then, each after a yes: voices, the rest. A finance expert must check the script and My Finance Check before it is posted. A full 5:00 draft with free Mac voices is in `08-editing/draft-mac-voices.mp4` (29 December 2026), made by `sip.py` in the worktree `sip-video` (not committed). Waiting for the user's view. Then: fixes, the real voices, captions file, final check, and a finance expert before posting.
- [ ] "Fix the leak first: 7 small steps for your money" (2:47, wide, Arnav and Gurpreet): script draft 1 in `videos/seven-money-steps/02-script/script.md`, playable at `docs/design/v9/17-video-seven-steps.html` (words in `source/videos/seven-steps.txt`). Waiting for the user's yes to the words. Then the fact check, the storyboard and the 10-second hook.
- [ ] Lesson scripts as stories: all 397 measured, with a story idea for each of the 48 modules, in `docs/Lessons/Lesson_Scripts_Review.md`. Module 01.1 is written as a sample (five `_script_v2.md` files beside the first scripts, a money board game in five rounds). Waiting for the user's yes to the style, and their choice: 397 videos, or two or three small topics in one episode. Then Level 1, module by module.
- [ ] Rule of 72 video, the first with the 16 agents: folders are ready in `videos/rule-of-72/`, with the old lesson outline in `02-script/original-script.md`. Next: the brief and the facts. Ask before starting.
- [x] Left side panel on every logged-in page (v8): then the menu. On phones the menu button opens it. On desktop it collapses to icons with "PFG".
- [x] Profile (`docs/design/v8/17-profile.html`) and change password (`docs/design/v8/18-change-password.html`), opened from the account menu.
- [ ] Decide: passwords or email codes. Sign-up still promises "No password to remember", which clashes with the change password screen.
- [ ] Decide which languages to offer. Hindi shows as coming soon.
- [x] Learn road (`docs/design/v8/02-learning-path.html`): street scene with the next step, progress road that stays on screen, finished modules as score badges that open, current module opened into its next steps.
- [x] Top bar on every logged-in page: menu button, language, notifications, profile menu (View profile, Change password, Log out).
- [x] Learn: every place is a full section as in v7, finished ones too (the slim rows are gone, the user preferred v7); a new learner sees their own progress, starting with "Where does your salary go?".
- [x] Learn starts with a Welcome stop before Home, a full section like the others: the welcome video from the user's YouTube channel (`YT` in `pages.py`, cover in `source/shots/welcome.jpg`). It isn't counted in the 397 topics. It plays inside the page on a web address; opened as a file, it opens YouTube.
- [ ] Intro (6.5 seconds) and end screen (20 seconds) for every YouTube video, with the user's cloned voice and ElevenLabs music: `docs/Lessons/Basic/youtube-intro.mp4` and `youtube-end.mp4`, made by `source/clips.py`. The user likes the picture; waiting for their view on the voice and music.
- [ ] Welcome video v3, "The subject nobody taught us" (2:47, with the coin intro and ending from `Basic`): `docs/Lessons/00 Welcome/v3/PFG_Welcome_Video_v3.mp4`, words in `PFG_Welcome_Video_v3_short_script.md` beside it. Made by `docs/design/source/welcome_v3.py` in the worktree `welcome-v3`. Waiting for the user's view; a finance expert should check scenes 3 and 4
- [ ] Welcome video v4: the three parts are joined (2:26, a growing circle at each join): `docs/Lessons/00 Welcome/v4/PFG_Welcome_Video_v4.mp4`, words in `PFG_Welcome_Video_v4_script.md` beside it (it suggests `Basic/video/youtube-end-coin.mp4` as the ending). Waiting for the user's view. The parts, two of them clips of v3: the first 45 seconds (frames 0 to 1346, up to "Your size!"), `docs/Lessons/00 Welcome/v4/part-#1.mp4`, and 1:17 to 2:13 (frames 2302 to 3989, "Because watching videos alone" to "Everything!"), `part-#3.mp4` beside it. Also there: "What we offer" with the new first line "Here at Personal Finance Gurukul" (28 December 2026): the whole video, `what-we-offer-v2.mp4` (made by `source/offer.py` in the worktree `how-we-help-script`), and its first 45 seconds, up to The Hilltop, `part-#2-new.mp4` (`part-#2.mp4` has the old words). The user will decide the rest later. It still needs an ending with the learning-only line and the AI voices note
- [ ] Welcome video with the five friends, now with the coin ending and a small logo in the top left corner (4:36): `docs/Lessons/00 Welcome/v4/welcome-video-v1-friends-coin-ending.mp4`, words in the `_script.md` beside it. Made by `docs/design/source/friends_end.py` in the worktree `how-we-help-script`. Waiting for the user's view; a finance expert should check the loan, later life and "leaking pipes" parts.
- [ ] Final Welcome video v4-1 (3:42, parts 1 to 4, watermark all through, coin ending): `docs/Lessons/00 Welcome/v4/PFG_Welcome_Video_v4-1.mp4`. Part 4 is `part-#4.mp4`, words in `part-#4_script.md`. Made by `what_you_get.py` and `welcome_v4_1.py` (in the worktree `how-we-help-script`). Part 4 shows six levels, like part 2. To decide: parts 1 to 3 still have the older, bigger words. The free guide must be on the website first. Title, description and thumbnail are beside it, waiting for the user's view (made with `/publish-kit VIDEO`, which works for long videos and reels)
- [ ] New welcome video, "The case of the missing salary", remade as an acted-out story (2:02; the user liked the opening test and asked for the rest in the same style, a phone message tone before the money goes, and no butterfly): `docs/Lessons/00 Welcome/v2/welcome-video.mp4`, made by `source/welcome.py`. Nothing to tap and no waiting. Waiting for their view. Then: YouTube and the Welcome stop on Learn.
- [ ] "What we offer" (43 seconds): the welcome video from 1:09 to the end without the "A few months later" scene (the user took it out), as its own video. `docs/Lessons/00 Welcome/v2/PFG_What_We_Offer/what-we-offer.mp4`, words in `PFG_What_We_Offer_script.md` beside it, cut with ffmpeg (frames 2066 to 3072, then 3391 to the end), so cut it again if the welcome video changes. Waiting for the user's view.
- [ ] Website demo, "The day the tap stopped" (about 90 seconds, tall): script in `docs/Lessons/All Demos/01 Website Demo/PFG_Website_Demo_Video/`. Waiting for a yes, then a 10-second opening first.
- [ ] What you'll learn, "One samosa, six lessons" (about 95 seconds, wide): script in `docs/Lessons/All Demos/02 What You Learn/PFG_What_You_Learn_Video/`. Waiting for a yes, then a 10-second opening first.
- [ ] Demo video for My Finance Check (80 seconds, tall, Arnav tells how he used it): `docs/Lessons/All Demos/03 How to Use My Finance Check in Detail/PFG_My_Finance_Check_Demo/finance-check-demo.mp4`, words in `PFG_My_Finance_Check_Demo_v1_script.md` beside it, made by `source/demo.py`. A new acted-out script that follows the video guideline, "Who ate the ₹50,000?" (`PFG_My_Finance_Check_Demo_script.md`), is waiting for a yes; then a 10-second opening first. Waiting for the user's view. Suggested: post it only after the finance expert's check.
- [x] Notifications restyled: navy titles, coloured icon circles, an action per item, dots on new ones.
- [x] Learn's progress road winds, with uneven bends and stops at different heights. The course view still has the straight one.
- [x] The road icons on the lesson pages (Learn, Practise, Try it, Quiz) open the course view.
- [x] Desktop headers roomier again, about 330px (270px felt cramped).
- [x] My Progress and Practise show a new learner their own progress, and it follows them through the menu.
- [x] Course view (`docs/design/v8/16-course.html`): full street scenes, progress road, illustrated course road map in the sidebar, lesson tabs, Socratic coach, leaderboard. The plainer first try is in `docs/design/v6`. Waiting for the user to look at it.
- [ ] Quick checks for the other 47 modules (only "Understand the power of compounding" has one)
- [ ] Group chat story in the other lessons (only the first lesson has it)
- [ ] The other four starting lessons the Money Check can suggest
- [ ] The four extra challenges under "More to try" (listed, they don't open)
- [ ] The other 40 practice tools (the SIP calculator and Monthly budget builder are designed)
- [ ] A place for the roadmap's Observe and Execute stages

## Parked by the user, come back later
- [ ] Hindi: needed at launch? The brand guidelines include a Hindi font. Longer text may change some layouts.
- [ ] Community screen
- [ ] Resources screen

## Ideas, not decided
- [ ] Guest characters from the East, the Northeast and abroad

## Before the real product opens to people
- [x] The user approves the design
- [x] Reusable video template that plays from a plain script, and a sample welcome video made with it (1:51, opens with "If your income stopped today, how long would you be okay?"): `docs/design/v9/17-video-template.html` and `17-video-welcome.html`. Waiting for the user's view. Then: record the voices, and turn it into an mp4 if it's for YouTube.
- [ ] "Who we are: five questions, five answers" (2:00), made with the video template: each friend asks a question, a two-second pause, then our answer. `docs/design/v9/17-video-who-we-are.html`, words in `source/videos/who-we-are.txt`. Waiting for the user's view on the words, and on whether they speak in it themselves. Then: record the voices and turn it into an mp4.
- [ ] The lesson videos
- [ ] An expert checks all lessons and quiz questions
- [ ] The AI coach passes the checks in `docs/design/ai-coach.md`
- [ ] One pass mark everywhere: the designs use 70%, but the older pages in `docs/product-flow` say 80%

## Decided
- Anyone can look inside any level. Tests stay in order, except the scam test, which is always open.
- Everything is free. People create an account after the Money Check, when they have a result to save.
- The leaderboard is optional: nicknames only, weekly groups of 20, never based on money.
- The coach is AI, asks questions instead of giving answers, and follows `docs/design/ai-coach.md`. The design shows sample replies only.
- One leaderboard everywhere: the Challenges group, its five lists and nicknames.
- Five characters at most: Arnav (Delhi), Meera (Tamil Nadu), Farida (Hyderabad), Gurpreet (Ludhiana, Punjab), Thomas (Mumbai). They are friends, never strangers (the user's correction, 25 December 2026), and share a group chat. The train is them travelling together.
