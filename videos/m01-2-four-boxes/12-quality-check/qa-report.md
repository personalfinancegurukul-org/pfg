# Quality check: "The four money boxes", 31 December 2026

`final/youtube.mp4`, 3:46, 1920 x 1080, 30 pictures a second. Intro at 0:19, story from 0:27, ending from 3:12.

| Check | Result |
|---|---|
| Loudness | -16.0 LUFS, highest peak -2.9 dB |
| Black gaps, frozen picture over 0.7 s | none found |
| Silence | two, on purpose: 0.6 s before box four, 1 s after "He's ahead of me?" |
| Spoken words | a transcriber's text of the finished video matches the captions; no missing lines |
| Pictures | one still every 2 s looked at. After that the recap at 2:44 got more movement; six new stills of it were looked at |
| Sums | checked by the builder each time it runs |
| Notes | "For learning only", "The voices are made with AI", "Pretend money. Made-up example" are there |
| Subtitles | 106 lines, none overlap |

## Not checked

- How the voices, jokes and music feel to a person, and a real phone.
- "Do you know your four numbers?" at 2:55: a transcriber heard "phone numbers" in some tries. The caption and the big words are clear. Listen to it once.
- **A finance expert has not read it. Needed before posting.** See the list at the end of `02-script/script-v2.md`.

## Make it again

From `docs/design/source`: `python3 m01_2_boxes.py FILM.mp4` (about 2 minutes), then `08-editing/build.py` (its first lines say how).
