# L507 鐘 · Production D

`dependency-blocked-asset-complete`

Source main 5a43ff2a39e3ec341216b0279e1b4491250f9881 (L505「吵」 / R062, 509 learned Han). 511 allowed Han, including provisional L506「鬧」 and new 鐘. L506 is the only known main integration dependency. Claim commit 2dc1461d.

Audited exact text, display lines, allowed characters, coverage 鐘3、鬧3、吵2、清2、醒1、夢1, Stage 4 indices, option order and G02 split. 1650171 total asset bytes. G05 mean-volume spread 1.3 dB.

## Images

Built-in ImageGen. The final exported square WebPs were checked against the L058 style set, later refinements and protagonist-family anchors. See L507-image-prompts.json for prompts. The first S04 draft was wide and was not shipped.

- S01 style-lock PASS, cast PASS. Fixed girl wakes next to the ringing twin-bell alarm with a fading candy dream.
- S02 style-lock PASS, cast PASS. Fixed girl and father at a busy copier with a distinct clerk.
- S03 style-lock PASS, cast PASS. Generic boy and mother are visually distinct from the recurring cast.
- S04 style-lock PASS, cast PASS. Matching geometry and awnings show the same market in quiet daylight and at busy night. The recurring girl and mother match across both halves.
- S05 style-lock PASS, cast PASS. The girl looks toward a small distant classroom clock with abstract tick marks.

## Audio

Ten AAC files from gpt-4o-mini-tts, Coral by default; Sage on regenerated S01, S03 and G05 wrong-one. S02 was subsequently regenerated with Coral. 鐘 is standalone ㄓㄨㄥ. The first S01 take said 鬧鈴 and was replaced before packaging. 一 in 一分鐘 and 一聽 has the connected-speech falling fourth tone, verified through final-file F0 tracks. S05 數 is ㄕㄨˋ. The two exact G02 segments and both complete distractors were separately generated. Nine word alignments were adjusted where syllable onsets or tails differed. See timing review and final-file diagnostics. Audio-model tone labels are supplementary to measured pitch.

## Browser QA

Browser QA against local L507 fixture: all five images rendered and all five sentence controls entered and left the playing state. G01, G03 and G04 accepted the approved answers. G02 showed 鐘 and was skipped; hold-to-record, cue and stitched playback were not exercised. All three G05 options played to ended. Manual listening was not performed.

## S02 pronunciation correction

Teacher reported 印 sounding like 硬. Regenerated the full approved question with a clear tongue-tip nasal ending on 印 ㄧㄣˋ. Final M4A transcription matched the entire approved sentence, and the phonetic check identified yìn. Waveform pitch checks verified falling tones on 一 and 印. Updated all 12 character timings. The G02 suffix, which was separately generated, also transcribed as 能印幾張紙 and the phonetic check identified yìn. The replacement has not received teacher listening approval.
