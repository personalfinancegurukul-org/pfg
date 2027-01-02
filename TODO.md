# To-do list

Last updated 2 January 2027. **The site is live** at https://personalfinancegurukul.com: the website, the web app (`/learn`) and the backend, with the live database. Sign-up with a real email works. Only lesson 1 of module 1.1 is open.

**Ask the user before starting anything on this list.**

What is left to clean up in the project is in `clean-up.md`.

## Now, before we invite people
- [ ] **HIGHEST PRIORITY (the user, 2 January 2027): the privacy page.** Hidden on 29 December 2026 (the user's choice): it still says there is no sign-up. Write new words about accounts and saved progress, get the user's yes, then put the links back in the website's footer and the app's account menu. It must also name Vercel, Supabase, Zoho and YouTube. **Urgent: sign-up has been open on the live site since 31 December 2026.** Since visitor tracking (`platform/visitors`), these must change too:
  - “We can’t tell who came” is no longer true: a visit is linked to the account when someone logs in.
  - “The pages you read without logging in don’t set cookies” is no longer true: a visitor cookie stays for one year.
  - Say that we save pages, lessons, logins, the device, the rough place and the real IP with every visit, also of people who never log in (the user's choice, 2 January 2027; before that, a scrambled one).
  - Say that a link we send on WhatsApp can carry a code, and that we save when it was opened (`ref`, live since 2 January 2027). Put these words live before the first WhatsApp message goes out.
  - Say that the IP is kept with no end date (the user's choice, 2 January 2027).
  - Name ipgeolocation.io, which gets the IP when Vercel doesn't know the place.
  - Add a way to say no, such as a “Don’t count my visits” switch.
  - A lawyer confirms that we may count people without asking first.
- [ ] **Check that visits and link codes are saved on the live site** (released on 2 January 2027): run `npm run db:live` if it hasn't been run since (it adds `002_plain_ip.sql`; without it nothing is counted), then open `/finance-check?ref=Test1` from WhatsApp on a real phone and look for it with the query in `apps/backend/README.md`. If it is missing, our robot filter may be skipping WhatsApp's own browser.
- [ ] In the release after that: remove the two old IP columns (the line is in `platform/visitors/README.md`).
- [ ] **Before launch:** the welcome video stands in for every lesson video (`SAMPLE_VIDEO` in `apps/backend/src/modules/learning/lesson.ts`, 30 December 2026). A real link in a lesson's JSON replaces it by itself. Make it null for lessons still without one, and add YouTube to the privacy page, as videos now play inside our pages (`Video` in `packages/brand`; nothing loads from YouTube before a tap).
- [ ] A finance expert checks the health check's rules of thumb (`apps/website/lib/health.ts`) (it is already live, so this is urgent).
- [ ] **Live database, before real people:** turn off Supabase's Data API (we don't use it), and check that backups are on. The region is Mumbai (checked).
- [ ] Before launch: delete security log rows and empty session IPs after a year (a daily job; a lawyer confirms the year), delete an account, email people about a new device or changed password, and fill country, region and city from the hosting (`placeOf`).
- [ ] Each backend module can remove one learner's data, called together when an account is deleted.
- [ ] Deleting an account must also clear `pfg_progress.item_progress`.
- [ ] **3. Profile**: "where you're logged in" (your details and change password are done). Also save the 18+ tick from sign-up (today it is checked on the page but not saved) and the agreement to the privacy page.
- [ ] **“Talk to us” is live since 1 January 2027: check its table is there.** Run `npm run db:live` if it hasn’t been run since (it adds `pfg_contact`), then send a test message from the live site. Until the table is there, the window says the message didn't go through and shows our address. The hidden privacy page has new words about it, for the user's yes.
- [ ] Add a contact email to the privacy page, and check that page against what Vercel keeps.
- [ ] Add a contact email to the footer when the user sends it.

## Lessons
- [ ] **Lesson 1, “Are you financially healthy? First understand banks, interest and the economy”** (31 December 2026, branch `lesson-1-dominoes`): the video is on YouTube, with three pieces of example news to guess about (oil, RBI, a bank message), a choice about Meera’s EMI, five new questions and a water tank for people’s own numbers. Merged into `master` on 31 December 2026. Still to do: Claude checked the facts against RBI, PIB and other sources on 31 December 2026 and made two lines more exact (cooking gas, fixed rates); a finance expert still checks the RBI facts (the list is at the end of the script, plus the reasons in the news game); decide if the dominoes (`story/Chain.tsx`, now unused) go into a later lesson or are deleted; the teammate takes “Lesson 1” off the ₹80,000 card on the video’s last screen. The old story and its questions wait in `1.2-salary.json`. People who finished the old lesson 1 get the new quiz.
- [ ] **A voice that reads each question** (parked by the user, 31 December 2026): the user records the 13 questions of lesson 1; a speaker button stops it, and it never reads anyone's own numbers. Open: does it start by itself, or only after a tap on “Listen” (Claude's pick)?
- [ ] **From video to lesson, for each lesson:** the teammate shares the final video and its transcript; Claude writes the main points, the game, the choice and the quiz with the same people and numbers; the user approves the words; then they go in the JSON with the YouTube link. Only the five friends appear in lessons (the user, 30 December 2026): Rohan and Meena became Arnav and Meera in module 1.1. Lesson 1 is the first one done this way.
- [ ] Lesson content, still to do: video links, quiz choices for modules 1.2 to 6.8 (first 1.2 to 1.4), module tests except 1.1, a check of which lesson each concept and playground was matched to, and a finance expert's check.
- [ ] Permanent IDs for every module, topic and quiz in `packages/content`, before any progress is saved.
- [ ] Change the sample pages `docs/design/v9/21-module-situation.html` and `22-lesson-net-worth.html` (made by `source/situation.py`) from four steps to Watch → Quiz → Play, and the HLD to levels, modules, lessons and items, with one progress row for each item.
- [ ] **Learning journey and personal plan**: the high-level design is in `docs/learning-journey/HLD.md` (29 December 2026), waiting for the user's yes. Its build order is in section 8; step 1 is permanent IDs and the Learn page with the standard road.

## The app: the order agreed on 30 December 2026
- [ ] **The order agreed on 30 December 2026**, after comparing with every v9 page. Ask before each step:
  1. Module page (v9 page 21), module test and result (14, 06) for module 1.1.
  2. Home (01, 09) with real numbers, the numbers on the profile page, and test scores and badges on My Progress.
  3. ~~Change password page (18)~~ (done, 31 December 2026), and saving the 18+ tick and the money style.
  4. The other Play tools of module 1.1: done with the stories.
  5. Practise (05a, 05b) and Challenges (11), without groups at first.
  After launch: AI coach and comments (16), and groups, as they cost money and need someone to watch them.

## Website and growth
- [ ] **“How to use it” video on `/finance-check`** (31 December 2026): built, beside the money house (option A, the user's pick), with https://youtube.com/shorts/yny3oGFt-sI. Left: tap play once on a real phone; name YouTube on the privacy page; the video still shows the old dark start page, so make it again (`demo.py`) when there is time, then change `YT0` and the picture (`shots/check-cover.jpg`) in `play.py`.
- [ ] **Ask people to subscribe on YouTube, on the result of My Finance Check:** Claude suggests a button after “Do this first”, with nothing locked (reasons in `docs/decisions.md`). Waiting for the user's choice.
- [ ] Seven guides for people searching on Google, at `/guides` (salary, 50/30/20, emergency fund, compound interest, mutual funds, health insurance, retirement). Online since 31 December 2026, but kept out of Google until checked. A finance expert should read them, mutual funds, health insurance and retirement first.
- [ ] Welcome guide at `/welcome`, linked from the footer and the welcome story, not from the main menu (the user's choice) (online since 31 December 2026): what people get today and later, what they can do after each of the 48 modules (`lib/gains.ts`), the journey and how to use it. It links to the welcome video on YouTube and to the same video as a story to play, inside the guides layout (the user's choice, 30 December 2026) (`components/WelcomeStory.tsx`, at `/guides/welcome-to-personal-finance-gurukul`, topic "Start here"), which promises a lesson every third day and a Friday recap, as the video does. Update "Coming soon" there when lessons open.
- [ ] Money guides on `/guides` (online since 31 December 2026, kept out of Google until checked): all 150 topics now have an article (30 December 2026), with near-copies joined; `docs/article-topics.md` shows which covers what. Each lists the pages its facts came from; some are news or expert pages, as the official one didn't open. New ones go in `apps/website/lib/articles`, one shared page shows them all. Topics and their guides are in a menu on the left with a search (on a phone, behind a button), the page is in the middle and recommended guides are on the right (`components/GuideFrame.tsx`). Since 1 January 2027 each topic is a block with one big card and then small ones, and the menu jumps to it. The user checks the five big cards Claude chose (`BEST` in `lib/guides.ts`). Each guide has its own icon, drawn by `docs/design/source/guide_icons.py`: a new guide needs a line there. A finance expert should read every one, and a lawyer those on nominees and heirs. **Watch:** EPFO's board agreed on 19 November 2026 to ease PF withdrawals (10% to stay, 2-month wait); change `withdraw-pf-early` once that is in the Gazette. Look again at `tax.ts`, `schemes.ts` and the interest rates after each Budget and every three months.
- [ ] Google Search Console: the user adds the site, then sends it `sitemap.xml`.
- [ ] Growth agents: seven made on 30 December 2026 with the `growth-guideline` skill, not tried on real work yet. First job: ask growth-strategist for a week's plan.
- [ ] Link the report to real lessons and practice tools when they open.
- [ ] Decide what to do with the old copy at https://personal-finance-gurukul.netlify.app (24 December 2026 version, publishing locked).

## Behind the scenes, later
- [ ] **Stage site, later:** Vercel project `pfgstage`. Ready: `npm run db:stage` and `apps/backend/.env.stage` (login checked, no tables yet). Its Supabase project is in Tokyo, not Mumbai, so it is slower than live. Still to do: run `npm run db:stage`, make the Vercel project with its own branch and its own eight settings.
- [ ] **Choose what people must verify**, in auth's settings (`apps/backend/src/modules/auth/index.ts`): `mustVerify: ['email']` now, `['email', 'mobile']` later. Build it with the first of Google login or SMS. Google already checks the email, so those people skip the email code, but still verify a mobile if the list has it.
- [ ] The rest of login: the list is at the end of `platform/auth/README.md`.
- [ ] `notifications`, a separate module. It is given a user and a message, asks auth which devices that person is logged in on, and sends. Auth knows people and devices; only `notifications` keeps push tokens (Firebase) and knows how to send. Security messages go to every device, reminders only to the one used last. No money details in a message.
- [ ] `tracking` (after the privacy page and consent), then `experiments`.
- [ ] **Before launch, for the visit count:** country and state come from Vercel's headers (`hosting.ts`), so check them on the test site (they are empty on localhost). Limit how many hits one address can send. A lawyer should confirm that the plain count needs no permission.
- [ ] Later, only after a yes: a visitor ID (do people come back?) and the link to their account.
- [ ] Agree what phase 1 includes (goal: about a month from 25 December 2026, two people). Suggested: one full module, not all 397 topics.

## Videos (mostly the teammate)
- [ ] The teammate's ideas of 26 December 2026 (from `Akash-TODO.md`, now deleted; the full notes are in git). Most have become the videos below; check what is still wanted:
  1. Welcome: who we are, our aim, how we are different, what we cover, and that there is no catch and we sell nothing. From the viewer's side: what they gain, why they need it, how we find the problem, how we help and which steps to follow, told through Arnav's missing salary.
  2. Demo: how to use the website, with Arnav, who earns ₹50,000 a month.
  3. Start the new year with better finances and a money resolution: “grow with us”.
- [ ] Short New Year video (2:48, wide): hook, content, year plan, six stops, Friday check, welcome, coin intro, then part-#4. Finished on 30 December 2026 with the logo top right: `videos/new-year/final/youtube.mp4`, subtitles in `09-subtitles/youtube.srt`, title and description in `final/publishing-metadata.md`, made by `08-editing/build.py`. To post by 31 December 2026: lesson 1 "How money works" must be ready for 1 January, the free guide it promises must be on the website, and each Friday recap should ask its three questions.
- [ ] **Module 01.1, video 1, "The ₹80,000 card"** (2:47, wide, Arnav and Meera): folder `videos/m01-1-financial-health/`. The user approved the words (`02-script/script-v3.md`) on 30 December 2026, and that module 1.1 is the first lesson instead of "How money works". The user approved the hook. The full video is made (2:47, `final/youtube.mp4`, checked in `12-quality-check/qa-report.md`; code `m01_1_full.py` in the worktree `m01-1-video`, not committed) and waits for the user's view. Then: title, description, thumbnail, and video 2, "Four boxes", which the ending promises. Also: the New Year and second Welcome videos still say "How money works" on 1 January; change that line and the "Watch next" picture if they are not posted yet. A finance expert checks the script and My Finance Check before posting.
- [ ] SIP vs lump sum video, "All in, or tin by tin?" (5:00, wide): folder `videos/sip-vs-lump-sum/`. The user approved the words (`02-script/script-v2.md`), the tiffin and toy train idea and My Finance Check as the ending on 29 December 2026. The storyboard (98 shots) and the first four drawings were approved the same day. Now: drawing fixes, the toy coach and the 10-second hook. Then, each after a yes: voices, the rest. A finance expert must check the script and My Finance Check before it is posted. A full 5:00 draft with free Mac voices is in `08-editing/draft-mac-voices.mp4` (29 December 2026), made by `sip.py` in the worktree `sip-video` (not committed). Waiting for the user's view. Then: fixes, the real voices, captions file, final check, and a finance expert before posting.
- [ ] "Fix the leak first: 7 small steps for your money" (2:47, wide, Arnav and Gurpreet): script draft 1 in `videos/seven-money-steps/02-script/script.md`, playable at `docs/design/v9/17-video-seven-steps.html` (words in `source/videos/seven-steps.txt`). Waiting for the user's yes to the words. Then the fact check, the storyboard and the 10-second hook.
- [ ] Lesson scripts as stories: all 397 measured, with a story idea for each of the 48 modules, in `docs/Lessons/Lesson_Scripts_Review.md`. Module 01.1 is written as a sample (five `_script_v2.md` files beside the first scripts, a money board game in five rounds). Waiting for the user's yes to the style, and their choice: 397 videos, or two or three small topics in one episode. Then Level 1, module by module.
- [ ] Rule of 72 video, the first with the 16 agents: folders are ready in `videos/rule-of-72/`, with the old lesson outline in `02-script/original-script.md`. Next: the brief and the facts. Ask before starting.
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
- [ ] "Who we are: five questions, five answers" (2:00), made with the video template: each friend asks a question, a two-second pause, then our answer. `docs/design/v9/17-video-who-we-are.html`, words in `source/videos/who-we-are.txt`. Waiting for the user's view on the words, and on whether they speak in it themselves. Then: record the voices and turn it into an mp4.
- [ ] The lesson videos

## Design, waiting for a yes or still to do
- **My Finance Check** (`docs/design/v9/My-Finance-Check.html`, made by `source/finance.py`): a friendlier, seven-part version of the money health check. The user wants it kept separate from page 19 and the playable version (25 December 2026). The landing page's Money Check is now called “Money Style Quiz”.
- **Playable finance check** (`docs/design/v9/20-finance-check-play.html`, made by `source/play.py`): the user approved the style on 25 December 2026. All seven parts are now scenes, ending in the money house. It has a start page, visible steps, plain questions and a page to check the answers. Savings is a tree that drops leaves, loans and investments are bricks with a slider and a box, and amounts start at ₹0. Waiting for the user: a look at the new scenes on a phone. It asks for age, health insurance is three numbered steps, the result page is the one from My Finance Check (shared in `source/report.js`), and it stays separate from page 19 and the form version (the user's decision). `docs/design/finance-check-play.html` is the user's backup of the approved page, for comparing: don't change, rebuild or delete it. Moved into v9 on 26 December 2026, and the v9 landing page opens it. Also in `apps/website` at `/finance-check`, live since 26 December 2026. A finance expert still has to check the questions and rules: urgent, as it is public.
1. **Lessons 2 to 5 of "Where does your salary go?"**, in the group chat story style, so one full module is complete. First ask: does the chat in lesson 1 (`docs/design/v8/10-first-lesson.html`) sound like real friends talking?
2. **More detailed characters.** A more detailed Arnav is drawn (`docs/design/arnav-polish.html`, made by `docs/design/source/arnav_detail.py`). Waiting for the user's yes before doing the other four or putting any on the pages.
- [ ] The v9 sign-up design still says "No password to remember". The real page is right; change the design when it is next touched.
- [ ] Decide which languages to offer. Hindi shows as coming soon.
- [ ] Quick checks for the other 47 modules (only "Understand the power of compounding" has one)
- [ ] Group chat story in the other lessons (only the first lesson has it)
- [ ] The other four starting lessons the Money Check can suggest
- [ ] The four extra challenges under "More to try" (listed, they don't open)
- [ ] The other 40 practice tools (the SIP calculator and Monthly budget builder are designed)
- [ ] A place for the roadmap's Observe and Execute stages

## Checks before the real product opens to people
- [ ] An expert checks all lessons and quiz questions
- [ ] The AI coach passes the checks in `docs/design/ai-coach.md`
- [ ] One pass mark everywhere: the designs use 70%, but the older pages in `docs/product-flow` say 80%

## Parked by the user, come back later
- [ ] Hindi: needed at launch? The brand guidelines include a Hindi font. Longer text may change some layouts.
- [ ] Community screen
- [ ] Resources screen

## Ideas, not decided
- [ ] Guest characters from the East, the Northeast and abroad

## Decided
- Anyone can look inside any level. Tests stay in order, except the scam test, which is always open.
- Everything is free. People create an account after the Money Check, when they have a result to save.
- The leaderboard is optional: nicknames only, weekly groups of 20, never based on money.
- The coach is AI, asks questions instead of giving answers, and follows `docs/design/ai-coach.md`. The design shows sample replies only.
- One leaderboard everywhere: the Challenges group, its five lists and nicknames.
- Five characters at most: Arnav (Delhi), Meera (Tamil Nadu), Farida (Hyderabad), Gurpreet (Ludhiana, Punjab), Thomas (Mumbai). They are friends, never strangers (the user's correction, 25 December 2026), and share a group chat. The train is them travelling together.

## Finished
The full story of each is in git, in this file before 31 December 2026.
- [x] **Live on Vercel** (31 December 2026): one project, `pfg`, with all three apps. The settings are listed in `readme.md`. The live database has every table file, up to `002_answers.sql`.
- [x] Public website in `apps/website`.
- [x] Privacy page and sharing picture.
- [x] `/road` rebuilt to look like v9's Learn page, without anyone's progress (27 December 2026).
- [x] YouTube and Instagram links in the footer, and YouTube on "Our story" (28 December 2026).
- [x] "Our story" page.
- [x] Website online.
- [x] Money health check on the website (`/health-check`), with the money house on the landing page and a new privacy page.
- [x] Links shared on WhatsApp and the like show the picture, now with the tagline (28 December 2026).
- [x] Agree the structure.
- [x] Skeleton, moved here from `../pfg-app` on 27 December 2026 (branch `new-platform`).
- [x] Database table files, one set per backend module (`apps/backend/src/modules/*/tables`).
- [x] Database on each computer with Docker.
- [x] **1. Sign-up**, from the page to the database.
- [x] **2. Login**, from the page to the database.
- [x] **Roles and permissions** from the user's spec.
- [x] **Closing auth** (28 December 2026).
- [x] **Change password page** at `/learn/change-password` (31 December 2026), from v9's page 18, opened from the account menu and the profile.
- [x] **Lesson content, the structure** (29 December 2026): all 48 modules as JSON in `packages/content/src/modules`, and the same in `packages/content/all-modules.csv`. One roadmap video = one lesson = Watch → Quiz → Play (if there is one) → Next. Add video links in either file, then run `python3 packages/content/sync.py`.
- [x] **Course overview** at `/learn/` (29 December 2026).
- [x] **Profile page** at `/learn/profile` (30 December 2026), from v9's page 17: change your name (`PATCH /api/v1/auth/me`), see your email, links to the quiz, progress and a new password.
- [x] **Course overview matches the live `/road`** (30 December 2026).
- [x] **Lesson page** at `/learn/lesson/ID` (29 December 2026).
- [x] **Menu when logged in** (29 December 2026).
- [x] Login, sign-up and forgot password have the road's scene and three promises (29 December 2026).
- [x] **Phone check of every page** at 360×640 and 390×740 (29 December 2026).
- [x] The app's logo opens your road, not the website (29 December 2026).
- [x] The road ends at place 6 on the website and in the app, in the page and in the bar on top (29 December 2026).
- [x] My Finance Check keeps the live page's layout on computers (one form in the middle, people a bit bigger) and uses the shared text sizes in `packages/brand/src/type.css`.
- [x] **Saved progress** (30 December 2026).
- [x] **How it works** at `/how-it-works` on the new website (30 December 2026), a public page made from v9's team page 15. Seven stops; the module test says “Coming soon”: change that when it is built. The pictures in `apps/website/public/how` are of the real app at 390 px wide (570 px tall, double size): take them again when the road or lesson page changes.
- [x] **Net worth lesson, the sample for the others** (30 December 2026), from v9 page 22: the friends' chat, numbers to tap through (until the video is ready), the quiz, then sliders to play with.
- [x] **Stories for all five lessons of 1.1**, words approved by the user, and sliders for cash flow (30 December 2026).
- [x] **Playable stories in all five lessons of 1.1** (30 December 2026).
- [x] **Progress on the road** (30 December 2026), from v9 page 02: the road on top fills up, each place has a bar, each module a ring with the percent in it (its number until the first lesson is done).
- [x] Coming back from a lesson, the profile or the menu opens the road at the module they are on, `/learn/#now` (30 December 2026).
- [x] My Progress looks and works like the road (30 December 2026).
- [x] **My Progress** at `/learn/progress` (30 December 2026), from v9 page 08: lessons done, right answers, days of learning, each lesson's result, one to look at again, and the whole road.
- [x] **One website** (30 December 2026, the user's choice).
- [x] **New order in all five lessons** (30 December 2026).
- [x] **Plain visit count** (29 December 2026): one row a visit in `pfg_tracking.visits`, sent by `components/Visit.tsx` in `apps/website` on the first page, and again only after 30 minutes away. Time, first page, where they came from, `utm_` words, device, country and state. No name, IP or visitor ID, so no yes/no bar. See it with `npm run visits`. No Google Analytics: the user chose our own.
- [x] Left side panel on every logged-in page (v8).
- [x] Profile (`docs/design/v8/17-profile.html`) and change password (`docs/design/v8/18-change-password.html`), opened from the account menu.
- [x] Learn road (`docs/design/v8/02-learning-path.html`).
- [x] Top bar on every logged-in page.
- [x] Learn: every place is a full section, finished ones too.
- [x] Learn starts with a Welcome stop before Home, a full section like the others.
- [x] Notifications restyled.
- [x] Learn's progress road winds, with uneven bends and stops at different heights.
- [x] The road icons on the lesson pages (Learn, Practise, Try it, Quiz) open the course view.
- [x] Desktop headers roomier again, about 330px (270px felt cramped).
- [x] My Progress and Practise show a new learner their own progress, and it follows them through the menu.
- [x] Course view (`docs/design/v8/16-course.html`).
- [x] The user approves the design.
- [x] Reusable video template that plays from a plain script, and a sample welcome video made with it (1:51, opens with "If your income stopped today, how long would you be okay?").
