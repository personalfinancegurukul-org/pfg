# Quality check: "पैसों के चार डिब्बे", 31 December 2026

`final/youtube-hindi.mp4`, 4:02, 1920 x 1080, 30 pictures a second. Intro at 0:19, story from 0:27, ending from 3:28.

| Check | Result |
|---|---|
| Loudness | -16.0 LUFS, highest peak -1.9 dB |
| Black gaps, frozen picture over 0.8 s | none found |
| Silence | two, on purpose: before box four and after "ये मुझसे आगे है?" |
| Voices | all 45 lines found in the finished sound, within 0.01 s of their place |
| Words | each recording was compared with the script by a Hindi transcriber; unclear lines were recorded three times and the clearest kept |
| Pictures | one still every 2 s looked at; the words in the pictures are Hindi |
| Subtitles | 106 lines, none overlap |

## Not checked

- **No Hindi speaker has listened yet.** In lines 18, 19, 21, 25, 28 and 35 the transcriber heard "लाक" or "लाग" for "लाख". Also listen to "तराज़ू पर रखिए" (line 30).
- A finance expert, and a real phone.
- The right to use the five characters' voices: see `05-voiceover/voices.md`.
- "आगे देखिए" shows the English video "Financially healthy?", as there is no other Hindi video yet.

## Make it again

From `docs/design/source`: `python3 m01_2_boxes.py FILM.mp4 --hi`, then `08-editing/build.py`.
