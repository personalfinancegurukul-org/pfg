# Edit notes: New Year video, short version

Made with `python3 videos/new-year/08-editing/build.py` (ffmpeg, about half a minute). It never overwrites: for a new version give a new name, such as `build.py ../final/youtube-v2.mp4`. Only finished films are used; none is changed. `watermark.png` is drawn once by `logo()` of `what_you_get.py` in the worktree `how-we-help-script`, then kept here, so the build no longer needs that worktree.

## Parts (30 frames a second, 3,622 frames, 2:00.73)

| Part | Starts | Final frames | Taken from |
|---|---|---|---|
| Hook | 0:00.00 | 0 to 314 | `new-year-video.mp4` 0 to 314 |
| Intro | 0:10.50 | 315 to 557 | `youtube-intro-coin.mp4`, all 243 |
| Content | 0:18.60 | 558 to 1302 | `new-year-video.mp4` 320 to 1064 |
| Hold on "Easy!" | 0:43.43 | 1303 to 1314 | see below |
| Part-#4 | 0:43.83 | 1315 to 3621 | `part-#4.mp4`, all 2,307 |

## Joins

- **Hook to intro:** straight cut. Sound fades 0.02 s out, 0.005 s in.
- **Intro to content:** a circle of content frame 320 (Arnav peeking up, still) grows over the intro's last 0.4 s. The content's own whoosh, from frame 315, starts 0.17 s early under the quiet end of the intro, so it isn't cut in half.
- **Hold, 0.4 s:** not a dead freeze. Frames 1063 down to 1055 play backwards (the jar sways, Arnav blinks), then 1055 stays 0.1 s more. The sound is the film's own next 0.4 s, fading to nothing.
- **Hold to part-#4:** straight cut, sound in over 0.005 s.
- **Loudness:** nothing was turned up or down.
- **Watermark:** fades in from 0:02.6 to 0:03.0 and stays. For part-#4's first 0.8 s (24 frames) its own finished mark, from its frame 24, covers its fade-in. A second mark on top would have made the box darker, then lighter. After that, part-#4 is on its own.

## Voices, for the subtitles

Found by matching each recording with the finished sound. Intro lines marked * come from its builder, `coin_intro.py`. "Next sentence" is where a second or later caption can start.

| Start | End | Who | Words | Next sentence |
|---|---|---|---|---|
| 0:08.03 | 0:10.20 | Voiceover | What did you promise yourself last New Year? | |
| 0:10.52* | 0:11.82* | Arnav | My money! Come back! | |
| 0:11.83* | 0:12.50* | All five | Catch it! | |
| 0:13.18* | 0:16.06* | Narrator | Stop chasing money. Start understanding it. | about 0:14.4* |
| 0:16.21 | 0:17.90 | Narrator | Personal Finance Gurukul. | |
| 0:18.80 | 0:21.95 | Arnav | This year, I’m going to fix all my financial problems. | |
| 0:22.29 | 0:26.29 | Meera | Sounds familiar. That’s exactly what you said about the gym! | 0:23.78 |
| 0:26.90 | 0:28.95 | Arnav | So, what should I do? | |
| 0:29.27 | 0:34.35 | Meera | Start small. Understand your money first. Then take one step at a time. | 0:30.48, 0:32.34 |
| 0:34.71 | 0:40.11 | Meera | Even saving ₹1,000 every month can add up to ₹12,000 in a year. | |
| 0:40.66 | 0:43.34 | Arnav | Now that’s something I can actually do! | |
| 0:44.66 | 0:49.57 | Narrator | Our focus is India first. Practical rules, with examples in rupees. | 0:47.12 |
| 0:50.95 | 1:10.01 | Narrator | So, what is Personal Finance Gurukul, and what do you get? Think of it as your personal finance classroom. A short, focused lesson every third day. One concept. One video. One experiment. A Friday recap, with the key takeaways from the week. And a free guide on our website, to help you get started. | 0:54.97, 0:57.86, 1:00.85, 1:04.26, 1:07.45 |
| 1:11.27 | 1:15.05 | Narrator | Let’s make money feel less like studying, and more like levels in a game. | 1:13.61 |
| 1:17.63 | 1:25.45 | Narrator | Our first lesson goes live on the first of January: How money works. Banks, interest and the economy, in plain English. | 1:20.70, 1:22.13 |
| 1:29.33 | 1:35.04 | Narrator | If you found this video helpful, don't forget to like, share and subscribe to Personal Finance Gurukul. | |
| 1:35.60 | 1:40.32 | Narrator | Have a question? Or want us to cover a specific topic? Drop it in the comments below. | 1:36.69, 1:39.11 |
| 1:41.37 | 1:48.75 | Narrator | Remember, your financial journey starts with learning, grows with experimentation, and succeeds with better decisions. | |
| 1:49.38 | 1:51.97 | Narrator | This is Personal Finance Gurukul. | |
| 1:52.63 | 1:55.12 | Narrator | Learn. Experiment. Grow. | |
| 1:55.67 | 1:58.37 | Narrator | Learn Today, Secure Tomorrow! | |
