---
name: publish-kit
description: Makes the title, description and thumbnail for a finished Personal Finance Gurukul video, ready to paste into YouTube or Instagram. Works for a long YouTube video and for a reel or Short. Use when the user types /publish-kit or asks for a title, description, caption, hashtags or thumbnail for a video.
argument-hint: "[video file or name] [long | reel | both]"
---

# Publish kit

Asked for: $ARGUMENTS

Makes the words and the picture. It never uploads anything.

## 1. Find the video and learn what is really in it

1. Find the file under `videos/*/final/` or `docs/Lessons/` in the main folder. No name given: take the newest finished video there and say which one. If two fit equally well, ask.
2. Wide (1920x1080) means **long**, tall (1080x1920) means **reel**. Check with `ffprobe`. "Both" or a type that doesn't match the file: write that kit too, and say that a video of that shape still has to be made.
3. Read its script (beside it, or in `02-script/`) **and** check it against the video: a transcript (`whisper-cli`, on parts of about 45 seconds, as it skips lines in long files) and a few stills. Where they differ, the video wins.
4. Read `.claude/skills/video-guideline/SKILL.md`, sections 3, 4 and 10. The same words and rules apply here.

## 2. Title

Write three, put your pick first and say why in one line. The user decides.

- **Long:** at most 100 characters (YouTube's limit), best under 60, as phones cut off the rest. The words people would search for go first.
- **Reel:** at most 100 characters for a Short, best under 40. On Instagram the first line of the caption does this job, and only about 55 characters show.
- Say the viewer's problem or question in their own words: "Where does my salary go every month?", not "Budgeting basics".
- The video must answer what the title asks. No promised returns, no "get rich", no fake urgency, no ALL CAPS, at most one emoji.

## 3. Description

**Long** (at most 5,000 characters):

1. Two lines that say what the viewer gets. Only these show before "more".
2. Two or three short sentences on what is in the video.
3. The one action, with the full link (`https://personalfinancegurukul.com` or the page the video talks about).
4. Chapters: the first is `00:00`, at least three, each 10 seconds or longer, in order, with simple names. Take the times from the video, not from memory.
5. Follow: `https://www.youtube.com/@PersonalFinanceGurukul?sub_confirmation=1` and `https://www.instagram.com/personalfinancegurukul/`
6. "For learning only. Not investment advice." and "The voices are made with AI." If numbers are used: "Numbers are examples."
7. Three hashtags at most.

**Reel** (one caption for Shorts and Instagram, at most 2,200 characters, best under 400):

1. First line: the hook, under 55 characters.
2. Two or three short lines, then one question or action.
3. "For learning only. Not investment advice. AI voices."
4. Three to five hashtags. Instagram may allow only five.
- Don't put a web address in the caption: people can't tap it there. Say "link in bio".

Also write one comment to pin: a question people can answer in a line.

## 4. Thumbnail

Run in `docs/design/source` of the main folder:

```sh
python3 -B thumb.py OUT.png "Where did my" "salary go?" --who meera --mood shocked --tag "Lesson 2" --place home --coin          # long, 1280x720
python3 -B thumb.py OUT.png "Where did my" "salary go?" --who meera --mood shocked --tag "Lesson 2" --place home --coin --reel   # reel, 1080x1920
```

- **Words:** two to five in all, on one to three lines. The last line is teal. Don't repeat the whole title: the two are read together.
- **Who:** the friend who leads the video. `arnav`, `meera`, `farida`, `gurpreet` or `thomas`.
- **Mood:** `happy`, `worried`, `shocked` or `curious`. Match the video's opening.
- **Extras, two at most:** `--tag` (lesson number or short label), `--sub` (one short line), `--place` (`home`, `market`, `bank`, `shelter`, `family`, `hill`), `--coin`.
- **Light look, always** (the user, 30 December 2026): cream background, navy words, the last line in Teal Dark, a teal hill. `thumb.py` does this by itself. `--navy` gives the older dark look: only if the user asks. The model is `videos/new-year/final/thumbnail.png`.
- **Logo, name and tagline together, always** (the user, 30 December 2026): the lotus, PersonalFinanceGurukul, and "Learn • Experiment • Grow" under it, small, in the top right corner, 72 px from the top and the right. `thumb.py` draws all three; never cover or remove one.
- **Never like another thumbnail of ours** (the user, 30 December 2026: New Year and the welcome video had the same Arnav). Put it beside all the others (`find videos docs/Lessons -iname "*thumb*.png"`). Pose, prop and picture must differ, not only the words. Use an object from this video's own story: `--sack ALL` (Arnav holds a heavy sack), `--day 1` (a January page), `--glass` (Meera with the magnifying glass), `--board "Money = ?"` (Arnav with a hand up beside a blackboard).
- **Look at the picture**, also shrunk to 360 px wide (long) and cropped to the middle 1080x1440 (reel, as the Instagram grid shows it). Nothing cut off, touching or too small.

## 5. Save and check

A video in `videos/<name>/`: save `publishing-metadata.md` and `thumbnail.png` in its `final/` (a reel's cover as `reel-cover.png`). Any other video: save beside it, named after it: `NAME_publish.md`, `NAME_thumbnail.png` or `NAME_reel_cover.png`. In the `.md`, put the title, description and pinned comment in code blocks so they can be copied as they are. If files with these names are already there, read them first and keep what the user changed.

Check, and report what you found:

- [ ] Title, thumbnail and description match what the video really teaches, and its level, module and topic in the roadmap (`docs/design/source/roadmap_text.txt`). For a lesson, name them in the `.md`. Outside the roadmap: name the video's purpose instead.
- [ ] Characters counted for each title and description.
- [ ] Each chapter time looked up in the video, none under 10 seconds, all inside its length.
- [ ] Every link opens (`curl`).
- [ ] Everything promised exists. If the video mentions something that isn't on the website or a date that has passed, tell the user.
- [ ] No promised returns, product tips or invented numbers.

End with what to do when uploading:

- **Long:** upload the thumbnail; put the end-screen video and Subscribe button over their places in the picture; choose "not made for kids"; answer YouTube's question about altered content for this video.
- **Short:** a custom cover can only be added in YouTube Studio on a computer, with a verified account. On a phone, choose a frame.
- **Instagram:** choose the cover when posting.

(YouTube and Instagram limits checked on 28 December 2026. They change, so look them up again if one is refused.)
