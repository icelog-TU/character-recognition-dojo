# L483 Production QA

Package status: dependency-blocked-asset-complete

- 487 locked Han characters, five approved sentences and five canonical Stage 4 games. Allowed-character, coverage, displayLines and option/index checks PASS.
- S01 style-lock PASS, cast PASS: protagonist opens and smells her lunch in the classroom. S02 style-lock PASS, cast PASS: protagonist and recurring mother at the vanity. S03 style-lock PASS, cast PASS: Xiaoyue and protagonist are distinct; the memory vignette shows the box and kitten ears. S04 style-lock PASS, cast PASS: Xiaoguang alone uses the telescope and has the fixed round glasses and uniform. S05 style-lock PASS, cast PASS: protagonist alone with a clear glass on a white tabletop. Compared the exported WebPs against L058, refined style examples and relevant cast references. S04 and S05 first passes with extra people were discarded.
- 10 asset files decode. Independent AI listening checked the complete syllables, including 香 ㄒㄧㄤ and 興 ㄒㄧㄥˋ in S03, S04 and G05 wrong-one. The G02 fragments and G05 alternatives were generated independently. G05 mean-volume spread: 0.3 dB.
- Nine tracks AI-aligned. Narrow ASR normalization for homophonic transcription of 小月 and 聊 in the affected clips. Raw transcripts and SHA256-bound listening evidence are included.
- Chrome media playback smoke PASS at 390×844: five images decoded and ten M4A files played to completion. In-app Stage 4 interaction, physical microphone and recording playback were not covered by this smoke test.
- L481 and L482 are still ahead in playable order. Shared production JSON, planner and ledger are Release-owned.

Strict lesson-local asset audit and Production assets validation PASS. Folder size: 1,481,161 bytes. Full verify was not run on the dependency-blocked package.

## Package Rescue — L483 imagePrompt

Restored the final image generation revisedPrompt values in the request, packet and draft from Production C export records for package 837a8db7c247b09dbf4577d36ed4d9a14a4989a2. S04 and S05 use the final single-person edits. Release should validate the curriculum after L481 and L482.

- S01 exec-3e02f256-9ef9-47c5-b0ae-b428e3afdbd1
- S02 exec-24878df2-40a2-4ad1-87f8-6ae760c3c3eb
- S03 exec-3badbe91-1502-468e-9581-6213f8f72ddc
- S04 exec-bf7a0ee9-2fc8-427c-85a7-3047fe88b9f0
- S05 exec-51a25f94-d804-4ad1-82fc-bac15231fa77
