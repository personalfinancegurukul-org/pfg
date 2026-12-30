# The ₹80,000 card: check of final/youtube.mp4, 30 December 2026

2:47, 1920x1080, 30 frames a second, -16.0 LUFS, peak -1.9 dB, no black gaps. Hook 0:00, scene 2 0:09, coin intro 0:23, Arnav's month 0:31, Meera's month 0:55, surprise card 1:07, six things 1:23, map 1:43, your turn 1:51, crown 2:01, ending 2:14.

- Hook compared with the approved hook.mp4, frame by frame: same picture.
- A picture every 2 seconds looked at on draft 1; 24 pictures looked at on the final, after the last fixes.
- Sums checked by the program (m01_1_full.py stops if one is wrong).
- Words transcribed on draft 1 match the script. **Listen to 1:11:** the checker heard "I can pay with" once and "I can't pay with" once.

Still open: a finance expert's view, a person listening to the voices, a real phone. The "Four boxes" picture in the ending is a stand-in until video 2 has its thumbnail.
Small flaw: at 1:03 the box lid touches the ₹29,000 for about half a second.

Remake: `m01_1_full.py FILM.mp4` (worktree m01-1-video, docs/design/source), then `08-editing/build.py FILM.mp4 OUT.mp4`.
