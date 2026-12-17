# L500 Production QA

Package status: asset-complete-package

- 504 locked Han characters. Approved text, coverage, line breaks, options, and five canonical Stage 4 games mechanically checked.
- ImageGen WebPs compared with L058, refined style and cast anchors. S01 style-lock PASS, cast PASS: girl and mother comparing two backpacks. S02 style-lock PASS, cast PASS: generic PE teacher and protagonist with torn ball and basket. S03 style-lock PASS, cast PASS: mother and girl lie side by side on one mattress; mother lies on her side and kisses the girl on the forehead. S04 style-lock PASS, cast PASS: girl deciding between hairclips; teacher approved the existing arrows at 39c75402c8257593b6961d3444f32bcfc65c1a20. S05 style-lock PASS, cast PASS: Xiaoyue and protagonist walk up to the home doorway.
- The standalone card and 覺得 / 不知不覺 use ㄐㄩㄝˊ. S03 睡覺 uses ㄐㄧㄠˋ and its index 1 override drives the sentence and G02 pronunciation display. G02 separately synthesized 睡 ㄕㄨㄟˋ and 前，媽媽輕輕親了我一下; a targeted syllable check confirmed each. G05 wrong choices are complete takes with ㄐㄩㄝˊ. Mean-volume spread for the three choices is 0.9 dB. Teacher requested a fresh G02 suffix. Final full-fragment take transcribes exactly 前媽媽輕輕親了我一下; independent syllable listening distinguishes qīng qīng qīn and matches the complete ending.
- Nine tracks AI-aligned with short spans near pauses refined using the wave envelope. G05 correct uses S05 audio and timings. The new G02 suffix has 10 aligned syllables and identical timings in both references.
- Chrome media smoke at 390×844 decoded five WebPs and played all ten M4As to completion. Source inspection verified G02 uses the S03 context-specific zhuyin and replays the learner recording between the dedicated clips. Live Stage 4 interaction and microphone recording were not covered.
- L498 and L499 integrated at 74d6bb90. Package tools use the final merged boundary (L499 / R062).

Folder size: 1405070 bytes.
