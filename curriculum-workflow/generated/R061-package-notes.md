# R061 Production package

Status: asset-complete-package

Claim 13c1879c. Started at L493 / R060; current origin/main 3b2117d43d51e0e917a0809c5cba8f9001799bd1 has L495 and all 499 allowed Han. Pair runs after L495, coverage 30/30 across ten sentences: 顆 and 而 twice, all other targets once. Both prerequisite lessons are integrated. No introduced characters or standalone character-card audio.

## Images

Built-in ImageGen. The prompt set is saved in R061-R062-image-prompts.json. Final exports compared alongside all L058 style examples and the refined family and classmate references. S01 style-lock PASS, cast PASS; S02 style-lock PASS, cast PASS; S03 style-lock PASS, cast PASS; S04 style-lock PASS, cast PASS; S05 style-lock PASS, cast PASS.

## Audio and checks

Nine independently generated M4A audio files. All nine transcriptions and timings were checked against the approved speech after script normalization. Five AAC sentence recordings, two independent G02 segments and two independently generated whole-sentence G05 distractors. Asset folder 1392250 bytes, G05 mean volume spread 1.2 dB.
TTS defaults to coral. S03 and G02 suffix were re-rendered in nova. For S02 and the G02 suffix the TTS input uses phonetic cues 達案英該 and 英該, respectively; approved text remains 答案應該 and 應該. No speech splice. Corrected the supplied 長 override from index 4 to Han index 5 in S05 and all G05 options (approved reading ㄔㄤˊ).
Whisper alignment and AI phonetic spot checks are recorded separately. AI phonetic outputs can vary, especially on short excerpts.

## Browser QA

390×844 isolated two-review fixture. Both modules displayed two review stages, all five sentence playback controls exercised per module, G01/G03/G04 correct answers accepted, and all three G05 readers played per module. Observed R061-to-R062 navigation. Explicit overrides displayed for 答、應、長、興. G02 targets rendered and skip path worked; true microphone press-and-hold, cue and recorded-character concatenation remain unverified on physical devices. Isolated fixture used only to verify review play and was restored.
