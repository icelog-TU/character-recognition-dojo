# L489 Production QA

Package status: dependency-blocked-asset-complete

- 493 locked Han characters, five approved sentences and five canonical Stage 4 games. Allowed characters, coverage, displayLines, G02 split and game indexes PASS. G05 spokenText stores Han-only text and TTS retains the punctuation cue.
- S01 style-lock PASS, cast PASS: fixed protagonist and distinct clerk at stationery counter. S02 style-lock PASS, cast PASS: fixed girl and embroidered coin purse close-up. S03 style-lock PASS, cast PASS: fixed girl smells strawberry cookies. S04 style-lock PASS, cast PASS: fixed father and girl watch a separate TV news scene. S05 style-lock PASS, cast PASS: recurring mother and girl, with separate classroom recall. ImageGen output compared as exported WebP against L058, refined style and cast references.
- AI listening against final file SHA256 checked 零 ㄌㄧㄥˊ, 著火 ㄓㄠˊ and 零分 ㄈㄣ. S04 is a whole-sentence voice take generated with a zhuyin cue after early candidates had the wrong reading. G02 fragments and G05 distractors were generated independently. G05 mean-volume spread: 0.7 dB.
- Nine tracks AI-aligned. Reviewed S02 and S04 against the audio envelope and moved selected highlight boundaries off marked pauses. S04 correct-option audio uses the same timings.
- Chrome media playback smoke PASS at 390×844: five images decoded and ten M4A files played to completion. In-app Stage 4 interaction and physical microphone recording/replay were not covered.
- L484–L488 precede this package in playable order.

Folder size: 1476018 bytes.
