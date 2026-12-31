# Voices

Made on this computer with Chatterbox Multilingual **v3** (Resemble AI, package 0.1.7), language `hi`, from the samples in `docs/voice/`. Chatterbox puts an inaudible AI watermark in every recording.

- Finished voices: `box-hi-*.mp3`, beside this file in the main folder and not in git (the repository is public). To make the video again, copy them to `docs/design/source/voice/`; when each line starts: `docs/design/source/m01_2_boxes_hi.json`.
- `lines.py` the words, `gen.py` records, `check.py` compares them with a Hindi transcriber, `pack.py` joins the best takes, `coins.py` puts the Hindi into the intro and ending. They ran in one temporary folder and have its paths in them: change those before using them again.
- Settings: `cfg_weight` 0.5, `temperature` 0.7. One recorder at a time: two fill the memory.

## Settle before posting

The Narrator is the user's own voice. Arnav, Meera, Farida, Gurpreet and Thomas are ElevenLabs Voice Library voices, so real people. ElevenLabs' rules forbid copying a living person's voice without their consent, and don't say whether a Library voice may be copied in another tool (read on 31 December 2026). Safe ways: ask ElevenLabs, or record these five in Hindi inside ElevenLabs.
