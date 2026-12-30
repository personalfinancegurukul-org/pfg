# Quality check: "The ₹300 that shook the street", 31 December 2026

`final/youtube.mp4`, 7:13, 1920 x 1080, 30 pictures a second. Intro at 0:18, story from 0:26, ending from 6:40.

| Check | Result |
|---|---|
| Loudness | -16.0 LUFS, highest peak -2.9 dB |
| Black gaps, frozen picture over 3 s | none found |
| Silence | one, 1.5 s, on purpose, just before "₹4.2 lakh more" |
| Spoken words | each recording matches the script; in the finished video no caption is missing from what a transcriber hears. Numbers were compared only in the recordings |
| Pictures | one still every 2 s of the film looked at (196). Nothing cut off, no caption over a face. The two last fixes (the words "Four checks" and the size of the savings amount) were not looked at again in every picture |
| Sums | checked by the builder each time it runs |
| Notes | "For learning only", "The voices are made with AI", "Pretend money. Made-up example" are there |
| Subtitles | 180 lines, none overlap |

## Not checked

- How the voices, jokes and music feel to a person, and a real phone.
- **A finance expert has not read it. Needed before posting.** See the list at the end of `02-script/script-v2.md`.
- RBI's own page was not opened for the repo rate; published reports were used. The 40% EMI guide, the 3 to 6 months guide and the loan choices come from the user's script and were not checked again.

## Make it again

From `docs/design/source`: `python3 m01_1_street.py FILM.mp4` (about 4 minutes, 3 GB of free space), then `08-editing/build.py` (its first lines say how).
