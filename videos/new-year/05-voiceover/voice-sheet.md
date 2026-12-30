# New Year video: voice sheet for the added narrator lines

30 December 2026. Narrator: the user's own cloned voice, "Jhamman" (`6W4PEA6RVgUPv4kYpI1a`), model `eleven_v4`, default settings, one take each. Files are in `docs/design/source/voice/`, with a copy in the `new-year-video` worktree.

| Line | Who | Exact words | Feeling | Reuse or new | File |
|---|---|---|---|---|---|
| 1 | Narrator | That's where we come in. Six stops, from the basics to making your own choices. | warm and sure, a small smile | New | `y45.mp3` |
| 2 | Narrator | And every Friday, a quick check. What did you learn? What did you try? What's next? | friendly, a pause after each question | New | `y46.mp3` |
| 3 | Narrator | Welcome to Personal Finance Gurukul. | happy, welcoming | Reuse: cut from `docs/Lessons/00 Welcome/v0/PFG_Channel_Intro_Jhamman_16x9_1080p.mp4`, 29.75 to 32.15 s, made 3.8 dB quieter | `y47.mp3` |

## Timings, in seconds from the start of each file

| File | Length | Speech starts | Speech ends | Each sentence starts | Loudness | Peak |
|---|---|---|---|---|---|---|
| `y45.mp3` | 5.76 | 0.12 | 5.64 | "That's" 0.12, "Six stops" 1.80 | -18.9 LUFS | -2.0 dB |
| `y46.mp3` | 6.16 | 0.10 | 5.96 | "And every Friday" 0.10, "What did you learn?" 2.36, "What did you try?" 3.74, "What's next?" 5.32 | -19.2 LUFS | -1.5 dB |
| `y47.mp3` | 2.40 | 0.16 | 2.06 | "Welcome" 0.16 | -18.8 LUFS | -5.6 dB |

- Speech is counted where the sound is above -40 dB. The pauses after the first two questions in `y46` are about 0.7 s each.
- Other narrator lines, `y31` to `y44`, measure -16.7 to -19.4 LUFS.
- `whisper-cli` heard every word right, "Gurukul" included. It put a comma before "Gurukul" in `y47`.
- **Characters:** 162 new, without the feeling notes. **Credits shown:** 55.49 + 60.99 = 116.49.
- **A person must still listen**, mostly to whether `y47` sounds like the same person and room as `y45` and `y46`.
