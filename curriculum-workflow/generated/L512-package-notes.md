# L512 鈴 · Production D

`dependency-blocked-asset-complete`

Source main 374ab04ed97fb19c0e61a747dbd725b72db1dee5 through L510「響」 and R064. 516 allowed Han, including provisional L511「按」 and new 鈴. Claim commit 998f2a0a.

Audited exact text, display lines, allowed characters, coverage 鈴3、按2、響2、梯2、樓1、鐘1, all Stage 4 indices, option order and G02 split. 1578002 total asset bytes. G05 mean-volume spread 0.8 dB.

## Images

Built-in ImageGen. The final exported square WebPs were compared with the L058 style set and relevant cast anchors. See L512-image-prompts.json for the exact prompts.

- S01 style-lock PASS, cast PASS. Protagonist girl and mother wait at the still-closed door.
- S02 style-lock PASS, cast PASS. Protagonist girl listens to the glass wind chime beside the moving curtain.
- S03 style-lock PASS, cast PASS. Xiaoguang matches the official cast portrait; he indicates his watch while classmates play.
- S04 style-lock PASS, cast PASS. Protagonist girl reaches the elevator call button for the elderly shopper.
- S05 style-lock PASS, cast PASS. Protagonist girl encourages the puppy at the top of the stairs.

## Audio

Ten AAC files from gpt-4o-mini-tts. Coral by default, Sage for the regenerated G02 prefix. Falling 一 and rising 鈴 checked against the final-file pitch track for the corresponding syllables. 鈴 is standalone ㄌㄧㄥˊ. Exact G02 segments and both complete distractors were independently generated. Nine timed tracks checked. Listening-model judgments are estimates.

## Browser QA

Browser QA in local L512 fixture: Five images rendered and all five sentence controls played to ended. G01, G03 and G04 accepted the intended answers. G02 displayed 鈴 and was skipped. All three G05 option playback controls played to ended. G02 hold-to-record, cue and stitched replay were not exercised. Human listening was not performed.

## S04 elevator call-button correction

Call button mounted on the beige wall outside the elevator frame; the girl presses it. Both door leaves are clear. The final exported WebP passed side-by-side L058 style and recurring-cast checks.
