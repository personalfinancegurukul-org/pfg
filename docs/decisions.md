# Decision log

Where Claude disagreed or saw a risk, what it suggested, and what was decided. Newest first. **Open** means the user hasn't decided yet.

## 31 December 2026

| Topic | Asked for | Claude's concern or suggestion | Outcome |
|---|---|---|---|
| New script for 1.1 | An 11-minute script on the economy, banks and financial health, then with our own characters and made better | "The ₹80,000 card" is already approved and made as video 1 of 1.1, and both say that income alone isn't financial health. Suggested keeping both, with this one beside it as a longer video. Cut to about 7 minutes | **Open.** The user asked for the entire video without answering this; made on 31 December 2026, `videos/m01-1-economy-and-you` |
| Video 1.2, “Understanding Income, Expenses, Assets and Liabilities” | Make the video from the user's script (Rahul on ₹1 lakh, Amit on ₹50,000) | EMIs of ₹20,000 are too low for loans of ₹30 lakh and ₹5 lakh, and Rahul paid rent while owning a flat with a home loan. The opening question was never answered. Suggested the home loan EMI in place of rent (total still ₹80,000), net worth numbers for the second person, and our own friends in a “let's pretend” game. Told to the user before making it | Made with these changes, not yet seen by the user: **Open.** `videos/m01-2-four-boxes`; the original script is kept beside the new one |
| Its number | Call it 1.2 | On the roadmap this topic is the second one of module 1.1, and 1.2 is about spending and budgets. “The ₹80,000 card” already promises “Four boxes” next | Made as video 2 of module 1, folder `m01-2-four-boxes` |
| Hindi version of 1.2 with Chatterbox v3 | Use Chatterbox v3 and the character voices in `docs/voice` | The Narrator is the user's own voice, but the other five are ElevenLabs Library voices of real people. Its rules forbid copying a living person's voice without consent and don't clearly allow this. Suggested recording those five in Hindi inside ElevenLabs | Made as asked, only on the user's computer: `videos/m01-2-four-boxes-hindi`. Whether it may be posted with these voices: **Open** |

## 30 December 2026

| Topic | Asked for | Claude's concern or suggestion | Outcome |
|---|---|---|---|
| Seven pages for Google searches | Fix the review's four points, including pages on seven topics | Seven money pages at once could repeat one mistake seven times, and some need facts checked by an expert. Suggested one first | The user asked for all of them. Built, not published. Expert check: **Open** |
| Growth agents | Nine agents, as in a picture: strategist, research, SEO, writer, video, creative, social, publisher, analytics | Video and creative would repeat agents we have (script-writer, thumbnail-designer). Suggested seven new ones that work with those. The publisher checks and prepares but never posts, and analytics uses only YouTube, Instagram and Search Console, as the privacy page says we count no visitors | Seven made |
| `/health-check` in Google | Check for duplicate content | It is close to My Finance Check, so the two would compete. Kept out of Google; the page still works | Built, not published |

## 29 December 2026

| Topic | Asked for | Claude's concern or suggestion | Outcome |
|---|---|---|---|
| All 397 lesson scripts as stories | Update them all to be story and example based, like the SIP video | Rewriting all at once risks the same mistake 397 times. Suggested one module first, new files beside the first scripts, and joining small topics into fewer episodes | **Open.** Review, story plan and Module 01.1 are done as a sample |
| Video from a picture of Dave Ramsey's “7 Baby Steps” | A video script and its HTML page for the picture | The name, words and look belong to his company, the steps are made for the US, and “It works every single time!” is a promise. Suggested our own Indian version: own title, words and pictures, insurance added, costliest loan first | **Open.** Draft made that way: `videos/seven-money-steps/02-script/script.md`. Waiting for the user's yes |
| Channel plan in `.gitignore` | Take `docs/roadmap/PersonalFinanceGurukul_Channel_Roadmap.html` out of it | The repository is public, so once the plan is pushed anyone can read it, and it stays in the history. Suggested keeping it ignored | The user chose to publish it: out of `.gitignore`, committed and pushed |
| Sixteen video agents | An agent for every job, from producer to automation developer | All 16 on every video would be slow and costly, and some jobs overlap. Suggested the full team only for big videos and about five for the rest | All 16 made, as asked. Each has its own job, and `video-producer` suggests the small team first |

## 27 December 2026

| Topic | Asked for | Claude's concern or suggestion | Outcome |
|---|---|---|---|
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
