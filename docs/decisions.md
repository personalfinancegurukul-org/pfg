# Decision log

Where Claude disagreed or saw a risk, what it suggested, and what was decided. Newest first. **Open** means the user hasn't decided yet.

## 30 December 2026

| Topic | Asked for | Claude's concern or suggestion | Outcome |
|---|---|---|---|
| Progress on the road | Close to v9 page 02, and “challenge me” | Three differences: under 1% the header shows “2 of 397 lessons”, not “0%”. The rings count lessons, because there are no test scores yet. No row of lamps, as the ticks below say the same | The user showed v9's partly done card, so the lamps and the gold ring are in. The first two stay |
| Help on each screen | Something like a tour, but simple. After seeing it: only a highlight when someone is stuck | Built a short tour first. Agrees that the highlight is better: nobody has to tap a tour away | No tour. After 4 still seconds, one outline and “Tap here”. The rule is in `CLAUDE.md` |
| Lessons as games | Interactive, tied to real life, not only questions and answers | Agrees, but without timers, lives, coins or leaderboards: money worries are stressful enough | Five stories, each with a small game and a choice |
| Check my answer | One tap less between questions | Took the button away for pick-one questions, but kept “Next question”, so there is time to read the reason | Built |

## 29 December 2026

| Topic | Asked for | Claude's concern or suggestion | Outcome |
|---|---|---|---|
| Counting visitors | Google Analytics (GTM) on every page, then our own: one hit a visit with device, user, IP and place. In the end: no personal details, only visits by place and time | Advised against Google: that container also collects emails and phone numbers people type, and the finance check promises privacy. Agrees on our own, one hit a visit. Changed: every website page, not only the landing page, and a 30-minute flag shared by all tabs. Left out the IP and any ID, so no yes/no bar is needed. A lawyer should confirm | Built, `modules/tracking` |
| My Finance Check looked shrunk | Use the design of `My-Finance-Check.html`, then “something better, both of the world” | Agrees: on a computer everything sat in a thin column with a tiny drawing. Mixed them: the playable scenes stay, and the steps, question and answers sit in a white card. Filling the whole page with the scene came first, but the user found the people too large and the rest empty, then one centred card, which felt like a small box. Then answers side by side under a full-width scene, which made the mouse travel too far. On 30 December 2026 the user chose the live page's layout again: one 560px form in the middle, straight down to Next. People are bigger only where the form doesn't move. Text sizes follow one known standard, as the user asked: Google's Material Design 3 scale, in Manrope with the brand's thickness (`packages/brand/src/type.css`). My Finance Check uses it first, the other pages after the user has seen it. On phones only the start page changes, with the house kept on top so Start stays near the thumb. The live site keeps its look until `website-new` replaces it | Built, in v9 page 20 and `website-new` |
| Steps in a lesson | Watch, then quiz, then playground, then next | Agrees, it is simpler than the four steps Claude had suggested (See, Sort, Try, Check) | Data built this way; the two sample pages still have four steps |
| Lesson data | One JSON with levels, modules, topics and stages | Same shape, but one file for each module, because one file would be very long and two people would clash in it. IDs are names, not numbers | Built, with one CSV of everything |
| Privacy page | Asked why we have it; hide it or put it in the to-do list | Hide it only until launch: sign-up saves names and emails, so people must be told before they join, and Indian law asks for it | Links hidden in the new site and the app, page kept, in `TODO.md` as a must before launch. The live site keeps its page |
| Supporting videos | The channel videos listed under a module are extras | Agrees: optional, and not counted in progress | In the data as `supportingVideos` |

## 28 December 2026

| Topic | Asked for | Claude's concern or suggestion | Outcome |
|---|---|---|---|
| Folders in the auth module | NestJS or Spring Boot style folders instead of a flat list | Agrees with one folder for each feature, as in NestJS. Not Spring's folders by layer (one change would open three), not the NestJS framework, and no repository, DTO or entity files | Built: `login`, `sessions`, `roles`, `activity` |
| One id for each user | A `uuid` as `user_id`, and no `public_id` | Agrees: nothing to mix up, and it was free to change before anyone signed up. Roles and permissions keep numbers, as in the RBAC spec | Built |
| `additional_info` in `user_devices` and `sessions` | JSON for anything extra | Agrees, with the same limits as in `users`. The security log stays without JSON | Added |
| Activity log and security audit | Five tables, a service with 11 methods, JSON details, coordinates, and every device detail | We had four of the five tables under other names. One log, not two. One function, not 11. No JSON (a secret would end up in it) and no coordinates. Wait with SMS events, alerts, request ids and automatic clean-up until something uses them. Suggested waiting with manufacturer, model, build and platform too | Built that way, but the user keeps manufacturer, model, build and platform, empty for now, and country, region and city beside the IP |
| `additional_info` in `users` | Keep it, for data loaded once at the start | Suggested leaving it out: anything can go in, so it is hard to check, search or explain on the privacy page | Added as a small JSON object that no address reads or changes |
| Mobile number in `users` | Keep the mobile and whether it is verified | Suggested waiting until OTP login or WhatsApp needs it | Added: `mobile`, with the country code inside, and `mobile_verified_at`. Both can be empty, and nothing asks for them yet |
| Fixed list for a permission's module | An enum for `permissions.module` | Not a Postgres enum in auth: the names belong to PFG, and auth is reused elsewhere. The cost: SQL typed straight into the database isn't checked | A list in PFG's backend settings, `permissionModules`: `USER`, `LESSON`, `REPORT` for now |
| Roles and permissions in tables | Apply the user's RBAC spec: one role for each user, codes, number ids | Suggested a short list in code until there are admin screens. One role per user means nobody can have different roles in two products that share a database. The spec didn't say who may give roles, so rules were added: nobody can raise themselves or give more than they have | Built as in the spec. `users.role_id` replaces `user_roles` |
| JWT instead of only sessions | Use JWT, so the database isn't asked on every request | Suggested sessions only: the lookup is small, and a JWT can't be cancelled once it is given out | JWT, for 10 minutes, with the session kept behind it. A device logged out from elsewhere can stay in that long. Built |
| Devices and notifications | Save as much as possible about devices, and send notifications to people with several devices | Save only what has a use: no GPS, IMEI or advertising ID. Give each device its own random ID, so ten logins on one phone are one device | Notifications will be a separate module that asks auth for a person's devices: decided, for later. A `user_devices` table in auth: built with login |
| Another team's login tables | Compare them with ours | Same core. Take one idea, a single `uuid` for each user; not their general `constants` table, birth date, gender or number type for mobiles | First kept both ids; one `uuid` since the row above |
| Auth as an independent module | First asked for a microservice, with no business logic in auth | A service is one more thing to host, and every app stops if it is down. PFG examples in its notes were a mistake | An independent module, not a service: own tests and build, reusable in other projects. PFG words removed. Built |
| Our own login first | Email and password first, Google later | Suggested Google first: passwords also need email checks, resets, locks and an email service. For it: everyone can join, also without a Google account | Email and password first. This replaces “Google only” below, and the three-wrong-passwords rule is back. Built in `platform/auth`, not connected to the backend yet |
| Copy an older marketplace login | Whether to follow an older private login project and the login spec beside it | No to the whole: the code is private, old and tied to another company's server, and the spec is for merchants with staff. Take only its safety rules, written for PFG in our own words | Rules saved in `platform/auth/README.md`, for both people and Claude |
| Smaller login | Don't over-engineer at the start, and suggest tables | Suggested 5 tables instead of 11, and Google only at launch, because passwords need reset emails, locks and more. The cost: people without a Google account can't join at first | The user agreed to both. This replaces “Google or a password” and puts the three-wrong-passwords rule on hold. The 11-table version is kept in `platform/auth/later.sql` |
| Fields from the old user object | Whether to take any | None new now. Mobile, email reminders and a nickname when a feature needs them; no gender or date of birth. Take the idea of one place that turns Google's reply into our own format | Added to the plan |

## 27 December 2026

| Topic | Asked for | Claude's concern or suggestion | Outcome |
|---|---|---|---|
| Own login, not Supabase | Our own users table with a number `user_id`, `password_hash` and Google sign-in, because the plan is to move to AWS | Suggested Supabase with email codes: safer and less work for two people. With our own, we must handle password resets, email sending, sessions and limits on wrong tries | Own login on plain Postgres. Table files built |
| Device, place and visitor data | Save anything we can get, and a pulse of where visitors go | Save only what has a use. IP only for login and security, emptied after one year (first suggested 90 days, but Indian security rules ask for longer logs). No GPS, no typed values, no money amounts. The privacy page and consent come first | Table files built this way. A lawyer should confirm the one year: **Open** |
| Three wrong passwords | Three tries at most, and log the IP and device of failed tries | Agrees, but lock for 15 minutes, not forever: otherwise anyone can lock out a person whose email they know. Google and a password reset still work. Limit each IP too, with a higher number, because many Indian phones share one IP | Table files built. The 15 minutes: **Open** |
| User types and A/B tests | Turn things on for some types of users | Agrees. Kept apart: roles say what someone may do, and the new `experiments` module says what they see | Table files built |
| Auth for every product | A standalone auth platform that other products can use, kept separate in this repo but running inside the backend for now | Agrees. A separate service now would be extra hosting for no gain. Before building a full login platform, compare Keycloak and AWS Cognito. One account for all products, with roles in each | `platform/auth`. Money style, 18+ and the privacy agreement moved to the `profile` module. One shared account for every product, like a marketplace: decided |
| One folder | Build the new version in this repo, not in `../pfg-app` | Suggested keeping them separate, because a push to `master` here publishes the live site. One repo is simpler for two people | Moved here on the branch `new-platform`. The old site stays in `apps/website`, the new one is `apps/website-new` |
| Independent backend modules | Each module has its own tables, like a separate block | Agrees. The cost: the database no longer clears the other modules when an account is deleted, so each module needs its own way to remove a learner | Table files built, with a test that keeps them apart |
| Welcome video v3 | Make the final video from the new script | The script is 793 words, all narrator, about 7 minutes. Suggested about 3 minutes, acted by the five friends, with subscribe and the tagline said only once, in the ending clip | Agreed. The user's script is unchanged; the short one is a separate file |
| Footer | Improve it, it looked off | Agrees: logo and one line, two groups of links, small print under a line. YouTube, Instagram and email are still missing | Built |
| Tagline with the logo | “Learn • Experiment • Grow” wherever the logo is | Agrees: the brand guidelines show the logo this way. Left off the app's narrow side panel, where it would be too small to read, and the finished videos | Built on the website, My Finance Check and v9's public pages |
| Menu stays on screen | Keep the header menu sticky | Agrees, on every page with the menu. The risk: `/road` already has a bar that stays, so both were made slimmer. If it feels crowded on a phone, let only the road bar stay there | Built |
| `/road` like v9's Learn page | Use the content of `02-learning-path.html`, without the app's side panel | The page shows Arnav's progress (17%, Continue), but the website has no accounts or lessons. Suggested the same design without progress, with buttons that work today. The video opens YouTube in a new tab, so the privacy page stays true | Same design, for visitors. Built |

## 26 December 2026

| Topic | Asked for | Claude's concern or suggestion | Outcome |
|---|---|---|---|
| Demo video | Arnav tells how the check helped him | Close to an invented testimonial, which the design rules don't allow, so every frame says Arnav is made up and his numbers are examples. Suggested posting it only after the finance expert's check | Built. When to post: **Open** |
| My Finance Check as a React route | A React route, not an `.html` file | Agrees on the route. Suggested keeping the scenes as `play.py` makes them, not rewriting them as React components: a big job with no visible gain, and the site is moving to `pfg-app` | `/finance-check` is a real route. Rewriting the scenes: **Open** |
| Playable check in v9 | Move `finance-check-play.html` into v9 | Agrees. It is now `v9/20-finance-check-play.html`. The landing page opens it and says “seven short parts”. Page 19 and the form version stay | Built |
| Publish now | Publish | v9 is a design folder with made-up learners and a pretend login, so publish the real website, not v9. No finance expert has checked the rules yet, and nobody has tried it on a real phone. The Netlify address says “site not found” | Live at https://pfg-beta.vercel.app, which the user chose as the main site on 26 December 2026. The expert check and a real phone test are still to do |
| Loan years left, and yearly amounts | Ask how long a loan has left, and allow amounts per year | Argued against both: more to answer, and the advice rarely changes. Suggested three small lines of text instead. The gap that stays: a big home loan isn't counted when we say life insurance “looks enough” | Left out, the user's decision |
| Main button words | Better words than “Start my finance check” | Suggested “Check my finances”, then “Check my money” as easier, with the quiz renamed “Money Style Quiz” | “Check my finances”. Built. The quiz is now “Money Style Quiz” too |
| My Finance Check in `apps/website` | Add it there, exactly as it is | The rule was to add nothing new to the old website, but `pfg-app` is still empty. Suggested an “Early version” note; left out because the user wants the check unchanged. The old health check stays at its address, with no links to it | Built, not published |

## 25 December 2026

### Project structure (`docs/architecture.html`)

| Topic | Asked for | Claude's concern or suggestion | Outcome |
|---|---|---|---|
| Framework | TanStack instead of Next.js | Suggested keeping Next.js with TanStack Query: the site works, and moving uses time learners won't notice. If moving, do it now while the site is small | TanStack (Start, Router, Query). Decided |
| Monorepo | Clear separation: website, web app and backend as separate folders, shared things in their own place | One app is less work for two people. But the user asked for separation more than once, and it's cheapest to change now. Limits: no `utils` folder, no separate repos yet, share only what must match | Direction decided: monorepo. Replaces the one-app rows below. `pfg-app` skeleton rebuilt after the user said yes |
| Reasons | Every addition has a clear reason and doesn't disturb older parts | Agrees: a `WHY.md` and import tests. Warned that a change to a shared package can still reach every app | Built into `pfg-app` |
| New folder | A new project one level up, skeleton first | Agrees, since nobody uses the site yet. The risk: designs and notes stay in the old folder, so both are needed | Built: `../pfg-app` |
| Starter template (paras594/react-starter-template) | Look at it | Don't start from it: no prerendering for Google, no backend, no tests, and Tailwind with DaisyUI would replace the approved CSS. Borrow ideas later: PWA plugin and Biome | Suggested. **Open** |
| Backend | In phase 1, with tracking from day one | First suggested building it after the app. Agrees now, if it stays small: tracking, login, progress | Decided |
| Tracking | Know who visits and what they do | Track actions, never money amounts. Change the privacy page and ask consent first | Decided |
| Website and learning app | Keep them separate | First suggested two apps with shared parts, then one app with separate `site` and `learn` areas, because it's less upkeep for two people | One app, after the user confirmed a team of two. Decided |
| Backend's place | Lean, and easy for a person to manage | Inside the same app. With separate frontend and backend developers, its own app is better | Same app, one module per feature (`auth`, `progress`, `tracking`), as the user asked. Decided |
| One month | Finish phase 1 within a month, two people using AI | The software is a fair target if the scope stays small. Writing and expert-checking all 397 topics is not. Suggests launching with one full module | **Open** |

### My Finance Check (`docs/design/v9/My-Finance-Check.html`)

| Topic | Asked for | Claude's concern or suggestion | Outcome |
|---|---|---|---|
| Partners | More than one is possible | Agrees. No limit of one any more. The page doesn't say why, so nobody is singled out | Built |
| Savings and age | Something other than − and + | Agrees. Both are sliders now, like the amounts. Age can also be typed. − and + stay only for counting people and goal years | Built. **Open** |
| Health cover | People can't tell that a plate must be tapped | Agrees. Three numbered steps with a button for each kind of person. The plates only show the result. One tap covers all of that kind, the next takes one away | Built. **Open** |
| Income | Add a bar | Agrees, it now works like every other amount. The wheel stays as the playful way | Built |
| Yes and No answers | Radio or buttons, whichever looks cleaner | Both: a radio circle inside a box that's easy to tap. A circle means pick one, a square means tick any | Built |
| Tap to choose | Light it up at once and keep it lit, even with no amount | Agrees for loans, investments and goals. But an empty amount would make the result wrong, so Next asks for it once, or the person can take it off. A goal comes off only with Remove, so a second tap can't lose it | Built |
| Message for a missing amount | It covered the goals | Moved above the panel, over the drawing only, with a gold ring on the amount it means | Built |
| Result page, again | Likes the one from My Finance Check | Agrees, it's clearer: one headline, one thing first, a friend who explains, and links to a lesson and a tool. Both pages now use the same file, `report.js`, so they can't drift apart | Built |
| Start page | Compare it with My Finance Check | The playable one was only a list. It now has the logo, the money house and a sample result. On a computer the house grows with each part | Built. **Open** |
| Website landing page | Compare it with My Finance Check | It still describes page 19: “ten short steps” and “Check my money health”. Left as it is until one check is chosen for visitors | **Open** |
| Result page | Looks dull; add “shuttle navigation” | Read as subtle navigation and animation. One topic at a time, most urgent first, with an icon for each topic and a Next button, on a light page | Replaced, see above |
| Age | Add it if it helps | It does. It changes how much life insurance a family needs, what we say about investing after 60, and how urgent health insurance is. A slider and a birthday cake, on its own screen in the Family part | Built |
| Three finance checks | Don't replace the others, keep them separate | Followed. Page 19, the form version and the playable version all stay. The risk: a rule changed in one can be forgotten in another. The shared sums are in the first half of `health.js`; each version also has rules of its own | Decided |
| Savings tree | A tree that loses leaves as the number goes down | Agrees. Twelve numbered leaves, one for each month. It replaces the water and the 12-month bar, because two pictures of one number confuse. Gold outlines mark the person's own aim, and the months are also shown in rupees | Built. **Open** |
| Loan bricks | Amounts start at ₹0, six bricks with a bar or a text box each | Agrees, and uses both: a slider for a rough amount, a box for the exact one. No choosing first, no removing. Investments work the same way. Savings policies moved into Other so the list fits a phone | Built. **Open** |
| “Is this right?” question | Don't ask at the end | Agrees, and removed everywhere. Amounts start at ₹0. Where an untouched picture could count as an answer, the button says it: “Yes, by the 20th”. Something chosen with no amount still gets asked for one | Built. **Open** |
| Limits | More than 7 people, and more in other parts | Family goes up to 15 and goals from three to all six. Above eight people, health cover shows one stack for each kind of person, with “Cover all” | Built. **Open** |
| Plates | A stack for several people, and a clearer way to add more | Agrees. One stack per kind of person, with − and + beside a number. Tapping a plate to remove it is gone, because nobody would find it | Built. **Open** |
| “Gone by the 28th” | What do we take from it? | A fair challenge: it is only a guess at monthly spending. The page now shows the guess (“So you spend about ₹32,000 a month”) and people can type the real amount | Built. **Open** |
| Loans and investments | The amount should reset, and never be ₹0 | Goes further: each loan, investment and goal keeps its own amount, shown on its button. Removing one forgets its amount. This also lets us ask for card dues properly | Built. **Open** |
| Savings question | Why do we ask, clearer 3 and 6 month marks, + and − | Agrees. − and + are the main way, dragging is an extra. A 12-month bar marks the person's own aim. “Why we ask” is on every question, not only this one | Built. **Open** |
| Life insurance | “None”, so it differs from ₹0 | Agrees, and adds “Not sure”, which gets different advice. Elsewhere the button says what an empty answer means, such as “I have no loans” | Built. **Open** |
| Clear before playful | People must always see which part they are in, all the parts, and what they are filling in. Playful comes second | Agrees: headings such as “What are you flying towards?” made people guess. Now: a start page with all seven parts, icons with “Part 3 of 7” on every screen, plain questions with one line on how to answer, a label on every amount, and “Check your answers” before the result | Built. **Open** |
| Example amounts | | A slider nobody touched would count as an answer. The page now asks once, “Is ₹30,000 a month right?”, before moving on | Replaced by “Is this right?” above |
| Playable version | "Looks awesome to me" (after seeing three scenes) | Built all seven parts as scenes in `docs/design/finance-check-play.html`. Loans get their own scene, because they are often the most urgent problem. Where the exact amount matters, people can type it into the big number | Style **approved**. The four new scenes and replacing page 19: **open** |
| What the playable version leaves out | | Age (added later, see above), a parent over 60, the total still owed on loans, the amount of card dues, and money already saved for goals. Each would add a form-like question. Age is now in; the rest is still left out | **Open** |
| Creativity | The user finds the seven-part form uncreative | Agreed: it was a tidied form. Tried making the whole screen the question on three parts first | Led to the playable version |
| Tooltips | Use them where people need information | Agrees for meanings and “where do I find this”. Words people need to answer stay visible, because many never open a tooltip | Built on both pages |
| Combo boxes | Choose from a list or type your own, wherever it fits | Agrees for goals, when, loans and investments. Not for short choices such as Yes/No, how you pay your card or who is covered: buttons show every choice at once and need one tap, a list needs two | Built that way. **Open** |
| Expert review | Questions rewritten as by someone with 20+ years in finance | Claude can draft from that viewpoint but isn't a qualified adviser. A real expert must check the questions, the amounts and the advice before launch | On `TODO.md` |
| Length | Ask about each cover, who has it and who bought it | Better advice, but Insurance is now the longest part. Extra questions only open when a cover is ticked. Test it with five people on their phones | **Open** |
| Short amounts | ₹10k, ₹1L on the buttons | Agrees. The box below still shows the full number so nobody misreads it | Built |
| Loans and card dues | Not on the user's list of parts | They are often the most urgent problem, so they sit inside Expenses | Built. **Open** |
| Name | "My Finance Check" | Agrees, but it's easy to mix up with the landing page's Money Check. Suggests renaming that one "Money Style Quiz" | Renamed on 26 December 2026 |
| Playful questions | "Think out of the box" | Suggested a calendar for spending, a tank to fill and a rainy-day question, tried on three parts first | **Open** |

### Structure of the project

| Topic | Asked for | Claude's concern or suggestion | Outcome |
|---|---|---|---|
| Nx, Storybook | In the pasted guidelines | More upkeep than help for two people. Use pnpm workspaces and ESLint rules, add these later if needed | Suggested. **Open** |
| Astro, Tailwind | In the pasted guidelines | The Next.js site works and has the approved CSS. Moving is rework learners won't notice | Suggested. **Open** |
| Own API | A separate backend | Supabase covers login, data and access rules for now. Add an API when XP, leaderboards or payments need protected logic | Suggested. **Open** |
| Editing content straight in the database | Yes, no admin app | One wrong cell goes live with no undo. Needs draft and published states, history, checks and preview | No admin app: decided. The four safeguards: **open** |
| Supabase free plan | Start free, pay later | It pauses after a quiet week and has no automatic backups. Move to the paid plan before real learners save progress | Start free: decided. When to move: **open** |
| Health check answers | Save them to recommend lessons and track progress | Save the results only, not salary or loan amounts, so a leak does less harm. The privacy page and consent come first | **Open** |
