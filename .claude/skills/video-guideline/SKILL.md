---
name: video-guideline
description: How every Personal Finance Gurukul video is planned, written, drawn, voiced and checked. Use it BEFORE planning, scripting, making or changing any video, reel, short, intro, end screen or thumbnail for PFG, including "let's create a video", "write a script" and feedback such as "it's boring" or "the font/animation is missing".
---

# PFG video guideline

**The model is the Welcome video, "The case of the missing salary"** (`docs/Lessons/00 Welcome/v2/welcome-video.mp4`, made by `docs/design/source/welcome.py`). The user approved its style. Watch stills of it before you start.

**The one rule: act it out, don't tell it.** If a scene is a person standing beside a card of text, it isn't finished. The New Year video was first made that way and the user rejected it: "the font and animation and engaging thing are missing".

| | Welcome video (liked) | First New Year video (rejected) |
|---|---|---|
| Length and words | 2:02, 194 words, 21 lines | 3:10, about 390 words, 44 lines |
| Sound effects | 189 | none |
| What moves | camera, props, numbers, faces, whole background | text fading in on a card |
| Story | a mystery: where did the salary go? | a list of advice |

## 1. Before you write

1. Look for a script the user already wrote or changed, in the **main folder** under `videos/` and `docs/Lessons/`, not only in your worktree. **The user's words win.** Never overwrite their script. If the words are too long or hard, say so and suggest a cut; don't cut quietly.
2. Settle these five. Take them from the request or the roadmap, and ask only what you can't work out:
   - **One idea:** "After this, the viewer can ___." Two ideas means two videos.
   - **Who leads**, and who helps (section 5).
   - **The example:** one person, one everyday object, one amount in ₹.
   - **Where it goes:** YouTube (1920x1080) or Reels, Shorts and WhatsApp (1080x1920).
   - **The one action** at the end.
3. Show the script and a scene table (section 9) and get a yes. Then make **the hook only, about 10 seconds**, and get a yes on that. Then make the rest. That's how the Welcome video was made.

## 2. The shape: hook, intro, story, end

Timings are from the 2-minute Welcome video. Stretch the story for a longer video, never the hook.

| Part | Time | What happens |
|---|---|---|
| **Hook** | 0:00 to 0:08 | No logo, no hello, no talking. Something happens to someone's money. Welcome: ₹30,000 arrives and six things grab it, one on every beat, until ₹0 |
| **Problem** | 0:08 to 0:22 | The lead says it in one line ("My salary is gone. Again!"). A friend says it happens to everyone |
| **Intro / title** | 0:22 to 0:25 | 3 to 4 seconds, title as a story ("The case of the missing salary"), never "Lesson 3: Budgeting" |
| **Story** | 0:25 to 1:42 | Three or four short scenes: clue, surprise, why, how. Each ends in a small win or a new question |
| **Payoff** | 1:42 to 1:53 | Return to the hook and show it changed. Same calendar, 20th, ₹8,000 left. End on a joke |
| **End** | last 6 to 9 s | "Learn. Experiment. Grow.", one action, logo, the learning-only line |

- **Hook types:** a number that drops or jumps; a question about the viewer ("If your income stopped today, how long would you be okay?"); a common mistake acted out; two people with the same money and different results; a surprising sum (₹150 a day is ₹54,750 a year).
- **The intro never cuts a story in two.** Play it only where one part has ended: after the hook if a new part starts there, or after the whole story if the hook and story are one conversation (New Year video, 30 December 2026). Say the welcome just before it.
- **Never open with** "Hi guys", "Welcome back", "In this video", a definition or the logo.
- **Plant and pay back:** whatever object is in the hook must return at the end.
- For the standard YouTube intro and end screen, use `Basic/youtube-intro.mp4` (6.5 s, after the hook) and `Basic/youtube-end.mp4` (20 s). The user likes the picture; check whether the voice and music have been approved.

## 3. Words

- **About 95 to 120 spoken words a minute**, counting pauses. Short video: 60 to 90 s. Welcome or topic: 2 to 3 min. Lesson: 5 to 15 min, split into chapters of about 90 s, each with its own small hook.
- One line is one breath: about 16 words at most. In the script player the limit is 110 characters.
- Simple English a teenager understands. Say "money for a bad day" before "emergency fund". Explain a hard word by showing it, or drop it.
- People talk like friends: short, a little teasing, never a lecture. The one who knows helps; nobody is made to feel stupid. "It's not your fault. And you can learn it."
- One joke or surprise at least every 20 to 30 seconds. The humour comes from the situation, never from religion, region, gender or being poor.
- **If the picture shows it, the voice doesn't read it out.** On-screen text is one to five words.
- Ask the viewer something they can answer in their head, then wait 1.5 to 2 seconds.

## 4. Look

**Font: Manrope only.** Hindi text: Mukta. Before rendering, check in a still that Manrope loaded and isn't a system font.

Sizes are real pixels in a 1920x1080 picture. In `welcome.py` the drawing is 1600x900, so divide by 1.2.

| Use | Size | Weight | Letter spacing |
|---|---|---|---|
| Hero number (₹30,000), one a video | 160 to 180 | 800 | -0.04em |
| Title words | 120 to 135 | 800 | -0.05em |
| Key phrase | 90 to 105 | 800 | -0.04em |
| Board, sign or card heading | 54 to 86 | 700 | -0.035em |
| Labels, tags | 28 to 42 | 600 | -0.03em |
| Captions | 38 | 600, speaker's name 800 in mint | normal |
| Small print | 28 at least | 600 | normal |

- **These are the sizes since 28 December 2026.** The user found the older ones (hero 240 to 400, title 180 to 230, key phrase 120 to 180) too big. The brand guideline asks for light, spacious and calm: extra bold only for the main line, bold for headings, semi-bold for labels.
- **Drawings:** a character is about 40% of the picture's height (scale 1.12 in the 1600x900 drawing), the coin 75 units, an icon 60 to 110 units. Leave about a third of the picture empty.
- **Backgrounds:** light by default (cream, sand, mint wash, sky) with a mint ground. Navy only for one strong moment or a card. Gold for one thing in a scene. Movement is soft: small hops, little shaking.
- Tall video (1080x1920, sizes not yet reviewed by the user after this change): hero 200 to 240, key phrase 100 to 130, captions 54 to 60. Keep the top 250 px and bottom 400 px free of important things: the apps cover them.
- Lines sit close: line height 1.03 to 1.1 for big text. Two lines at most. No single word left alone on a line. Numbers use equal-width digits (`tabular-nums`) so they don't shake while counting.
- **Two-colour headlines, as on the website:** one part white or navy, the part that matters in mint (on navy) or Teal Dark (on light).
- **Test:** shrink a still to 360 px wide. If you can't read it, it's too small.

**Colours**

| Name | Code | Use |
|---|---|---|
| Midnight Navy | `#0B1B32` | text, captions, night and title scenes |
| Deep Blue | `#122945` | depth on navy |
| Growth Teal | `#0B9B91` | full backgrounds, big text only |
| Teal Dark | `#087F78` | signs, ticks, buttons, highlight on light |
| Fresh Mint | `#75DDB8` | highlight on navy, speaker names, good news |
| Guru Gold | `#D7A94B` | coins, one highlight per scene |
| Finance Gold | `#B8862B` | shadow side of gold, readable gold |
| Cream | `#FFF3D6` | warm background |
| Sand | `#F8E3B0` | morning, market |
| Mint Wash | `#E7FAF1` | home, learning |
| Sky | `#CFE3EA` | rain, empty or sad moment |
| Alert red | `#D9684A` | small only: crosses, "No class!", money leaving |
| White | `#FFFFFF` | cards, paper |

- **One flat, full-screen colour per scene, and change it with each beat of the story.** Most scenes light; navy for the title, night, the big sum and the end. No gradients, glow or glass.
- Shapes: solid, rounded, with a light half and a dark half. Wavy ground. Big props, few boxes.
- One focus at a time. Faces go closer only for a strong feeling.
- Logo: the approved artwork, unchanged. On navy use the reversed mark with "Personal" in mint.
- **Watermark, on every video, start to end** (wide video, 1920x1080). The same size and place in every scene of every video, in the same corner as on the thumbnails (the user, 30 December 2026). Plan each scene around it: words, faces and props make room for the logo, the logo never moves. Copy `logo()` from `docs/design/source/what_you_get.py` (on 28 December 2026 still only in the worktree `.claude/worktrees/how-we-help-script`).

| Part | Value |
|---|---|
| Place | Top right: 60 px from the right and 60 px from the top, always the same gap. YouTube's info button can cover it for a moment |
| Box | 68 px high, about 420 px wide, corners 18 px, navy `#0B1B32` at 90% |
| Lotus | reversed mark, 50 px high (never under 24 px) |
| Name | PersonalFinanceGurukul, Manrope 800, 30 px, letter spacing -0.045em: "Personal" mint, "Finance" gold, "Gurukul" teal |
| Tagline | Learn • Experiment • Grow, Manrope 600, 18.5 px, letter spacing 0.03em, white with gold dots |
| In and out | fades in at 0.3 s for 0.4 s, and out in the last 0.6 s |

  - Keep the top right 520 x 145 px of every scene empty: no words, faces or props there. Headlines at the top end before x = 1400.
  - Over the coin ending's night part (from 13.35 s of `youtube-end-coin.mp4`) the headlines sit left of the logo, centred on x = 750 (`coin_end.py v2` does this since 30 December 2026).
  - The tagline is still very small on a phone. The user saw a bigger logo and chose this size.
- For the feel, open `docs/design/v9/00-landing-home.html`: night street, train, money house, road with six places.

## 5. Characters and voices

Only these five, drawn as in `docs/design/characters.html`. They are **friends**, not strangers. One lead and one helper per video; all five only for big moments.

| Friend | Place they lead | Nature | Acts like | ElevenLabs voice |
|---|---|---|---|---|
| **Arnav**, Delhi | Home | Free Spirit; asks what the viewer is thinking | big faces, both arms, panics, jumps | `Jp6Sc29HkPu0kkFkq5bP` |
| **Meera**, Tamil Nadu | Market | Steady Keeper; does the sums | quick, teasing, magnifying glass | `mMcCLwaDQUSVP7qt0uCP` |
| **Farida**, Hyderabad | Bank Street | Bold Builder; compares before acting | confident, notebook and pencil | `Rs8TsMiKWMBhFhGSEQIx` |
| **Gurpreet**, Punjab | The Shelter | a mix; income changes each month | warm, leans in, waves, toolbox | `uMLEXQ5wQsPNBV2zP5Gz` |
| **Thomas**, Mumbai | Family House | Long Planner; retiring soon | calm, dry humour, few words | `bbGyqGAEIg7zLT7U2n9A` |
| **Narrator** | anywhere | the user's own cloned voice, "Jhamman" | says little; opens and closes | `6W4PEA6RVgUPv4kYpI1a` |

- Friends carry the story. The narrator gets a third of the lines at most.
- Model `eleven_v4`, one take. Put the feeling in front: `[worried, whispering]`, `[teasing]`, `[laughing]`. Write numbers as words ("fifty-four thousand rupees"). Use the user's cloned voice only for their own PFG videos.
- **Save ElevenLabs credits: look on the computer first.** `docs/voice/` has a sample of every voice, named after the character (`Arnav.mp3`, `Meera.mp3`, `Farida.mp3`, `Gurpreet.mp3`, `Thomas.mp3`, `Narrator.mp3`). `docs/design/source/voice/samples/lines.md` lists every recorded line. Listen to a sample there instead of asking ElevenLabs for one, and reuse a line that is already recorded. New words still need a recording: make each line once, save it in `voice/`, and add it to `lines.md` straight away. Never record a line again unless its words change or the user dislikes it. Try out timing with the computer's own voice (`say`), not ElevenLabs.
- Record after the words are approved. Changing a line means recording that line again.
- Every line needs a face: brows, eyes, mouth moving with the loudness of the voice, blinks, a lean or a hop. Listeners react too. Nobody stands still.

## 6. Animation

Everything is worked out from the time, in `frame()`. Reuse from `welcome.py`: `key`, `back`, `out`, `inn`, `hit`, `face`, `armTo`, `raise`, `wipe`, `jump`, `put`.

- **Something new to look at every 1 to 3 seconds**, and a new background or camera position every 4 to 8.
- **Text moves with the voice:** a word lands as it's said. Pop: from 0 past full size and back, 0.13 to 0.35 s. Slam: falls in 0.09 s, squashes, the screen shakes. Never a slow fade for a key word.
- **Numbers count, never just appear:** 0.3 to 0.6 s, and they bump when something is added or taken.
- **Things swoop in, grab, stack, fall and shake** with a small squash on landing.
- **Scene changes:** a circle of the new colour growing (0.4 s), through the magnifying glass, or a fast pan with blur. No plain cuts to a new card and no slide shows.
- **Camera:** push in for a feeling, pull out for the joke, pan to whoever speaks.
- **One still moment:** after the biggest surprise, stop everything for about a second. No music either.
- Lively, but readable: a key phrase stays at least 1.5 s, and nothing flashes more than 3 times a second.
- 30 frames a second.

## 7. Sound

- **Music:** light and steady, 96 beats a minute (`voice/welcome-music.mp3`, one beat is 0.625 s). Land the hook's hits on the beat. Quiet under voices, up between them, dead silent at the shock.
- **Effects on almost every movement**, soft and short: pop (word or object), whoosh (scene change), thud (slam), ding rising in pitch (good news, steps), boing (joke), shake (empty wallet), buzz and message tone (phone), rain, train horn. All are made in code at the end of `welcome.py`: reuse them.
- Voices all equally loud. Whole film **-16 LUFS, within 1**, peaks below -1.5 dB.
- It must also work **with the sound off**: captions for every line, and a picture that tells the story.

## 8. Explaining an idea

Work in this order: **feel it, see it, name it, try it.** The proper word comes third.

| Idea | Act it out |
|---|---|
| Budget | jars filling with coins; whatever isn't given a jar runs away on little legs |
| Small spends | one chai glass becomes a wall: ₹150 × 365 = ₹54,750 a year |
| Emergency fund | a water tank on the roof, counted in months, when the tap stops |
| Card dues | a leaking pipe that nobody hears; ₹10,000 at 3.5% a month drips ₹350 in the first month |
| Loan or EMI | a sack on the back; each new one slows the walk |
| Insurance | an umbrella, bought before the rain |
| Prices rising | the same ₹20 buys a smaller glass of chai each year; at 6% a year, ₹20 becomes about ₹40 in 12 years |
| Compounding | a tree that drops seeds, and the seeds grow trees too |
| Risk | a train that is fast but shakes; how long can you stay seated? |
| Spreading money | five friends, five umbrellas; one breaks, nobody is soaked |
| Goals | kites with a price and a date on the string |
| NAV, CAGR, XIRR | huge blocks that fall on Gurpreet, then become steps he climbs |
| Scams | a loud "BUY!" tag chasing Arnav; he asks one question and it shrinks |

- Bring one idea to life for the whole video, instead of five small comparisons.
- Good tricks: a detective case, the same day twice (without and with the habit), a race, a "guess first" pause, an object that talks, a rewind, a group chat.
- **Check every sum in code or by hand.** Show the assumption on screen: "Assumed 8% a year".

## 9. Script format

**Folders.** Since 29 December 2026 each new video has one folder, `videos/<name>/` in the main folder, with a short name like `rule-of-72`. Older videos and lesson outlines stay in `docs/Lessons/`.

| Folder | What goes in it | Agent |
|---|---|---|
| `01-research/` | `brief.md`, `facts.md` | content-strategist, financial-researcher |
| `02-script/` | `script.md`; the user's own or older script as `original-script.md`, never changed | script-writer |
| `03-review/` | `script-review.md`, `creative-review.md` | script-reviewer, creative-director |
| `04-storyboard/` | `storyboard.md` | storyboard-director, visual-director (the "Look" section) |
| `05-voiceover/` | `voice-sheet.md`. The recordings stay in `docs/design/source/voice/`, where the builders read them | voiceover-director |
| `06-visual-assets/` | sample pictures of new drawings, for the user's yes | visual-director |
| `07-motion-graphics/` | `hook.mp4`, drafts, stills. The code stays in `docs/design/source/` | motion-graphics |
| `08-editing/` | `edit-notes.md`, working cuts | video-editor |
| `09-subtitles/` | `youtube.srt`, `reel.srt` | subtitle-caption |
| `10-thumbnail/` | the choices | thumbnail-designer |
| `11-publishing/` | drafts of titles and descriptions | seo-publishing |
| `12-quality-check/` | `qa-report.md` | video-qa |
| `final/` | only what is ready to post: `youtube.mp4` (wide), `youtube-short.mp4` and `instagram-reel.mp4` (tall), `thumbnail.png`, `publishing-metadata.md` | video-editor, thumbnail-designer, seo-publishing |

Start one with `mkdir -p videos/NAME/{01-research,02-script,03-review,04-storyboard,05-voiceover,06-visual-assets,07-motion-graphics,08-editing,09-subtitles,10-thumbnail,11-publishing,12-quality-check,final}`. Agents that can't write files give a report, and the main session saves it in their folder. A new version gets a number (`script-v2.md`); nothing is overwritten. Videos in these folders stay out of git, as the repository is public.

**The script** is `02-script/script.md`. Start with the one idea, lead, length, size and action. Then, for each scene:

| Time | Voice (who, feeling, exact words) | Picture (what happens) | Words on screen (1 to 5) | Sound |
|---|---|---|---|---|

End the file with the sums used, the assumptions, and what a finance expert should check.

## 10. Always and never

**Always:** "For learning only. Not investment advice." and "The voices are made with AI." at the end. ₹ with Indian commas (₹1,00,000). Made-up examples marked as examples.

**Never:** promised returns or big life promises, product or stock tips, invented testimonials, fake urgency, rockets, cash piles, get-rich talk, stock photos, new characters, or new drawings in a finished video that the user hasn't seen.

## 11. Making and checking it

1. New file `docs/design/source/<name>.py`, starting with `from film import *`, in the way of `welcome.py`. The script player (`video.py`, `newyear.py`) is for quick drafts only, not finished videos.
2. Work in a worktree. Look at stills while you build, not after.
3. Before you say it's ready, check each of these and report the results.

   **Meaning and purpose** (check on the script first, before anything is drawn, and again on the finished video):
   - [ ] **The story is whole.** Write it in one line for each step: the problem, what the friend learns, how, what changes, what the viewer does next. A step you can't point to in the video is missing. Joining good clips doesn't make a story.
   - [ ] **It shows how, not only that.** If the video is about the channel or a plan, the viewer sees how we help: the steps, the way from basics to advanced, and what keeps them on track (the Friday check).
   - [ ] **The intro is in the right place:** it interrupts no story or conversation, and the welcome comes just before it (section 2).
   - [ ] **It fits its place in the roadmap.** Name the level, module and topic from `docs/design/source/roadmap_text.txt`. The video teaches that topic at that level, uses no idea from a later level without explaining it, and leaves out nothing the topic promises. A video outside the roadmap (welcome, festival, channel) says so and names its purpose instead.
   - [ ] **Title, thumbnail, description and video say the same thing.** The video answers the title, and everything in the description and chapters is really in it.
   - [ ] **Every promise is real:** dates, guides, links and weekly checks the video mentions exist, or the user is told.

   **Picture, sound and safety:**
   - [ ] The hook works with no sound and no introduction.
   - [ ] One still for every 2 seconds: no two neighbours look the same, nothing is cut off, no caption covers a face or key words.
   - [ ] The main line of every scene readable at 360 px wide; Manrope loaded.
   - [ ] Beside stills of the Welcome video, it looks like the same family.
   - [ ] Spoken words match the script (transcribe the joined recordings). Every sum is right.
   - [ ] Size, frames, length; no black gaps; loudness and peak.
   - [ ] The learning-only line, the AI voices note, the logo, the watermark (size and place as in section 4).
   - [ ] **Nothing overlaps the watermark**, in any second: no words, faces, props or signs under it or touching it. Look at the top right corner on a sheet of stills, at least two a second, and look closer at headlines and signs that pop in. Move the content, never the logo. Joined clips and shared endings count too, and there is only one watermark on screen.
4. Copy the mp4 into the video's `final/` in the main folder and open that folder. Say what you couldn't check: how the voices sound to a person, and a real phone.
5. Offer a thumbnail: 1280x720, light (cream, as `videos/new-year/final/thumbnail.png`; the user, 30 December 2026), one face with a strong feeling, two to four words, and always the logo, name and tagline together, small, in the top right corner, 72 px from the top and the right (the user, 30 December 2026; `thumb.py` does it).

## Keep this guide alive

When the user likes or dislikes something in a video, add it here in one line with the date.

- 24 to 25 December 2026: liked the acted-out opening and the phone message tone before the money goes. No butterfly or moth. The five are friends, not strangers.
- 26 December 2026: disliked people standing beside text cards, small lettering and no real movement. The style must come from the website and the Welcome video.
- 27 December 2026: approved the New Year opening (`new-year-opening.mp4`, made by `newyear_film.py`): a joke told only with movement, a new background colour on every beat, one or two funny words a day, silence at the slam, then a question landing word by word.
- 27 December 2026: the full New Year video (`newyear_full.py`) builds on the Welcome video and reuses its movements. Copy its way of working for the next one: a `LINES` table with where each voice really starts and ends, captions of one sentence at a time, a check that no drawing name repeats, and pictures at any second with `python3 newyear_full.py FOLDER 12 30`.
- 28 December 2026: asked for a watermark (logo, name, tagline) top left on videos, visible in YouTube's player. 1.35 times the size used then was too big. Later the same day: a bit lower, 40 px from the top. **Replaced on 30 December 2026, next line.**
- 30 December 2026: move the logo to the top right on thumbnails and videos, and move the scene's content out of its way. Of three sizes for videos the user chose the middle one, 1.3 times the old size (section 4 has the numbers).
- 30 December 2026: from the New Year video. The intro cut the story in two; the first cut never showed how the channel helps Arnav through the year; headlines and cards ran under the logo. All three are now checks in section 11.
- 28 December 2026: “too big” for the words, icons and drawings of “What you get”: follow the brand guideline. `what_you_get.py` is the model for sizes.
- 28 December 2026: in the ending, show the next video's thumbnail in the “Watch next” box and the channel's mark in the Subscribe circle: `coin_end.py v2 THUMB.png`.
