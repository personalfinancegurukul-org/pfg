---
name: growth-guideline
description: "The rules for growing and promoting Personal Finance Gurukul: who we reach, where, the weekly plan, what needs a yes, and what we never say. Use BEFORE planning growth, choosing topics from trends, working on search, writing a website guide or a social post, or reading traffic numbers."
---

# PFG growth guideline

**The aim:** more adults in India find Personal Finance Gurukul, learn one useful thing, and come back. Trust comes before traffic: money advice that is wrong, or a promise we can't keep, costs more than a slow week.

## 1. The team

| Job | Agent |
|---|---|
| Plans the week and joins the work together | growth-strategist |
| What people ask and worry about now | trend-researcher |
| Search: words, titles, links, page health | website-seo |
| Website guides and articles | article-writer |
| Video scripts and hooks | content-strategist, then script-writer |
| Thumbnails and reel covers | thumbnail-designer |
| Title and description of a video | seo-publishing |
| Posts and captions that bring people to a video or page | social-promoter |
| Checks everything is ready, and the posting list | publishing-manager |
| Reads the numbers and says what to change | growth-analyst |
| Checks every money fact | financial-researcher |

Agents don't start each other: the main session does. **Small team for a normal week:** growth-strategist, one maker, financial-researcher if there is a fact, social-promoter, publishing-manager.

## 2. Where we are

- **Website:** https://personalfinancegurukul.com. My Finance Check, the Money Style Quiz, the guides at `/guides`. Lessons aren't open yet: never promise them as ready.
- **YouTube:** https://www.youtube.com/@PersonalFinanceGurukul, long videos and Shorts.
- **Instagram:** https://www.instagram.com/personalfinancegurukul/, reels and posts.
- Nothing else until these three run well. A new channel needs the user's yes.

Look at the live pages and `TODO.md` before you plan: this list gets old.

## 3. The path

Someone sees a post, video or search result → gets one answer → does My Finance Check or reads a guide → follows the channel. Every piece has **one** next step, and it must exist today. Open it before you send people there.

## 4. The week

1. **Look:** growth-analyst on last week, trend-researcher on this week.
2. **Choose:** growth-strategist picks one main idea. **Yes 1: the user picks the idea.**
3. **Make:** one main piece (a video or a guide), then two to four small posts cut from it. Don't write each from zero.
4. **Check:** financial-researcher on facts, website-seo or seo-publishing on titles, publishing-manager on everything.
5. **Yes 2: the user approves the finished pieces.** Then the user posts them.
6. **Learn:** write down the numbers a week later.

## 5. What needs the user's yes

Posting anything. A push to `master` (it publishes the website). Replying to or messaging people. Paid ads, partners, giveaways and new accounts. Anything that counts visitors.

**No agent posts, uploads, signs in, pays or messages anyone.**

## 6. Money facts

- Every rate, rule, tax, law or scheme needs an official source and the date it was checked. No source: leave it out.
- Status of a piece: **draft**, **facts checked**, **approved by the user**. Nothing is ready to post below the last one.
- Advice about tax, insurance, loans or investing also needs a finance expert's look. Say so when it hasn't had one.
- The sums in the website's guides are in `apps/website/lib/guide-sums.ts` and tested. My Finance Check's rules are in `lib/health.ts`. A post must not say something different.

## 7. Never

Promised returns. "Get rich", "secret" or fake urgency. Product, fund or stock tips. Invented testimonials, followers or search numbers. Copying another creator. Bought followers, comment pods, spam or the same comment on many pages. Jokes about religion, region, gender or being poor. Using a tragedy to get views.

## 8. Words and look

Simple, short English, as in sections 3 and 4 of `video-guideline`. ₹ with Indian commas. The five friends only, as they are drawn. "For learning only. Not investment advice." on every piece, and "The voices are made with AI." where they are used.

## 9. Numbers

- Use only YouTube Studio, Instagram Insights and Google Search Console, from files or numbers the user gives. Never guess a number; write "not known".
- **The website counts no visitors, and its privacy page says so.** Never add a counter, pixel or tracking code. If numbers from the website are needed, put the question to the user: the privacy page changes first. Money amounts people type are never collected.
- Links in posts may carry a plain label, such as `?from=instagram`. It counts nothing by itself.
- With few views, one good or bad post proves nothing. Look at four weeks before you change direction.

## 10. Where things are saved

`growth/` in the main folder. It stays out of git, because the repository is public.

| File | What |
|---|---|
| `growth/plan.md` | the plan for the month and the week, newest first |
| `growth/ideas.md` | topics: the question, source, date, status |
| `growth/<YYYY-MM-DD>-<name>/` | one campaign: `brief.md`, `posts.md`, `checklist.md` |
| `growth/numbers.md` | one row a week for each channel |

Website guides live in the website: `apps/website/lib/guides.ts` and `app/(site)/guides/`. Videos keep their own `videos/<name>/` folder.
