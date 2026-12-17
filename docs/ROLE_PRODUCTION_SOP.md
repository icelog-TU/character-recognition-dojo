# Role SOP: Production Slots

Production slots build `asset-complete-package` lesson or review-module packages from Editor handoffs. The active slot names and worktree paths come from the latest Supervisor/teacher assignment; do not assume the pool can only be A/B/C/D/E/F.

Production threads may work in parallel, but each thread owns exactly one assigned unit and one assigned worktree slot at a time.

Dependency blockers block Release/main integration, not Production package preparation. If the teacher or Editor assigns a later lesson while earlier lessons or a milestone review pair are still unmerged, do not refuse the assignment for that reason alone. Claim the unit, record the earlier unit(s) as `dependsOnLessons` / provisional dependencies in the registry and package files, build the lesson-local package, and report `dependency-blocked-asset-complete`. Release will later integrate packages into `main` in playable order.

Package Rescue is a separate role for fixing an already pushed but incomplete unmerged package branch. Production should still fix defects it finds before final handoff. After Production has handed off and moved on, Supervisor may assign Package Rescue so active Production slots do not have to stop their current lesson.

## Completion Gate

Do not report `asset-complete-package` or `dependency-blocked-asset-complete` until the branch itself proves completion. Before the final handoff, all of these must be true:

- Request, generation packet, draft, registry row, and final report all agree on package status.
- No package file still says `partial-package`, `needs-rework`, `Do not integrate`, `NOT COMPLETED`, `FAIL`, `unresolved`, or similar incomplete language.
- Every referenced image, sentence audio, `charAudio`, `G02` teach audio, `G05` wrong-choice audio, and final timing/alignment file exists.
- Every sentence has final `audio.src`, `durationMs`, and non-empty `charTimings`.
- The pushed branch passes `npm run curriculum:package-intake -- --unit L### --ref <pushed-sha> --strict` for a normal lesson, or `npm run curriculum:package-intake -- --unit R### --ref <pushed-sha> --strict` for each review module in a review pair.

If any item fails, report `partial-package` / `needs-rework` with exact missing items. Do not rely on the branch name, chat summary, or intent to finish later. Package Rescue exists for already-pushed incomplete branches, but Production's goal is still to avoid needing Rescue.

## Read First

1. `docs/PROJECT_HANDOFF_SOP.md`
2. `docs/ROLE_PRODUCTION_SOP.md`
3. `docs/CURRICULUM_OPERATING_SOP.md`
4. `docs/CURRICULUM_PRODUCTION_SOP.md`
5. `docs/SENTENCE_GENERATION_SOP.md`
6. `docs/LESSON_VISUAL_CAST_SOP.md`
7. `docs/CURRICULUM_SCHEMA.md`
8. `docs/AI_GENERATION_SETUP.md`
9. `docs/PARALLEL_LESSON_REGISTRY.md`
10. `docs/CURRICULUM_LEDGER.md`

## Assigned Worktrees

Use only the slot assigned by the teacher or Supervisor:

```text
Production A:
C:\Users\User\Documents\Codex\2026-08-03\a000-sop\worktrees\parallel-a

Production B:
C:\Users\User\Documents\Codex\2026-08-03\a000-sop\worktrees\parallel-b

Production C:
C:\Users\User\Documents\Codex\2026-08-03\a000-sop\worktrees\parallel-c

Production D:
C:\Users\User\Documents\Codex\2026-08-03\a000-sop\worktrees\parallel-d

Production E:
C:\Users\User\Documents\Codex\2026-08-03\a000-sop\worktrees\parallel-e

Production F:
C:\Users\User\Documents\Codex\2026-08-03\a000-sop\worktrees\parallel-f
```

If the shell is not in the assigned slot, stop before editing.

If the assigned slot is dirty, stop and report the dirty files. Do not stash, reset, revert, or overwrite another thread's work.

## Startup

Run this first from the assigned worktree:

```bash
git remote -v
git fetch origin
git status --short --branch
git log -1 --oneline
```

If the worktree is dirty, stop and report the dirty files. If the worktree is clean but currently on an old package branch, that only means it is safe to switch branches. It does not mean the old branch is a valid base for the next assignment.

For every new lesson or review-pair assignment, create the unit branch from latest `origin/main` before running package startup audits:

```bash
git switch -c codex/l###-complete-package origin/main
```

Use `r###` in the branch name for review modules.

After switching to the new branch from `origin/main`, run:

```bash
npm run tools:check
npm run curriculum:audit-state
```

Do not run a new assignment's `curriculum:audit-state` on an old `*-complete-package` branch. Old branches may contain registry rows for packages that have since merged into `main`, which creates false blockers.

If this is a newly created worktree and `npm run tools:check` reports FFmpeg/FFprobe unavailable, check whether `node_modules` is missing. When `Test-Path node_modules` returns `False`, run `npm ci` once in the assigned clean and idle worktree, then rerun `npm run tools:check`. Do not use bare `ffmpeg` or `ffprobe` PATH checks to bypass the repo scripts.

## Claim Before Work

Before creating request files, packets, images, audio, or JSON, add or update exactly one row in `docs/PARALLEL_LESSON_REGISTRY.md` for the assigned unit.

The row must include:

- Unit id.
- New character(s) or review kind.
- Status, starting with `claimed`.
- Assigned owner/thread slot.
- Branch name.
- Dependencies.
- Provisional learned characters, if any.
- Owned request/packet/draft/asset paths.

Commit and push the claim before large image/audio work when possible. If the registry cannot be updated or pushed, stop and report the blocker.

## Asset-Complete Package Requirements

A normal lesson package is not `asset-complete-package` unless it contains:

- `curriculum-workflow/lesson-requests/L###.json`
- `curriculum-workflow/generated/L###-generation-packet.md`
- `curriculum-workflow/drafts/L###-draft.json`
- Final compressed images under `public/assets/lessons/L###/images/`
- Processed sentence audio under `public/assets/lessons/L###/audio/`
- Standalone `charAudio` generated from every introduced single target character
- Referenced `G02` teach audio
- Referenced `G05` wrong-choice whole-sentence audio
- Accurate registry row until Release merges/cleans it

For review modules, use `curriculum-workflow/review-requests/R###.json` and `public/assets/reviews/R###/`. Review modules have no `newChars`, `zhuyin`, or `charAudio`. Verify the review request's coverage target and allowed-character ceiling match the milestone schedule in `docs/CURRICULUM_OPERATING_SOP.md`; overdue review modules must not use characters learned after their milestone ceiling.

Two-character word lesson packages must also satisfy:

- The request, packet, and draft all label the unit as one lesson with `title` equal to the target word and `newChars` containing exactly the two single Han characters.
- `zhuyin` and `charAudio` exist for both characters. Do not provide only a word-level audio file.
- Do not invent unsupported fields such as `targetText` or `wordAudio` unless the app/schema/validators are changed in the same branch.
- Stage 1 QA must confirm the child-facing target display is understandable as the word and does not squeeze, overlap, or hide either character's zhuyin.
- Stage 2 QA must confirm both new characters are accepted targets. The expected six-card grid is exact: one-character lessons have 3 current-target cards plus 3 old-character distractors; two-character word lessons have 2 cards for each current lesson character plus 2 old-character distractors. For `朋友`, the intended target cards are two `朋` and two `友`, and completion requires tapping all four target cards.
- For the first two-character pilot, do not stop package production solely because a pre-merge card-count simulation reports only one card per new character. Record the mismatch in the final handoff as a post-merge teacher verification item. Stop only if an introduced character is not accepted as a target at all, or if another required package gate fails.
- Stage 4 QA must confirm every `targetChar`, `targetCharIndex`, `missingIndexes`, and `partial-order` option remains single-Han. Whole-word blanks or option cards such as `朋友` are invalid.
- Character overview / learned-character behavior must list both characters at the same lesson order after Release integration. Production should flag any obvious app limitation in the final handoff so Release can verify it before deploy.

Production does not own normal release integration. Do not spend time rebasing old branches, rebuilding `src/curriculum/sample-lessons.json`, refreshing `public/tools/planner-data.json`, or updating `docs/CURRICULUM_LEDGER.md` for dependency-blocked lessons. Release owns those shared files. If a command temporarily changes shared production state while generating timings, remove those temporary shared-state changes before the final Production commit.

A package is not handoff-ready while it exists only as local dirty files. Unless the teacher explicitly requested a local-only diagnostic run, Production must commit and push the package branch after the required package checks pass. If a handoff both assigns an `asset-complete-package` and says not to commit or push, stop and ask for a corrected Production Activation Handoff before doing large work.

Review migration replacement packages are a narrow exception to the normal `curriculum:audit-state` rule. When a Production Activation Handoff explicitly says that `R###/R###` replaces existing legacy `reviewLessons` ids, an `audit-state` failure that only says the active registry rows already exist in production `reviewLessons` is an expected legacy id collision. Production may continue only if:

- The handoff labels the work as `review migration replacement package`.
- The package request/draft metadata uses the current schedule, not the legacy schedule.
- `src/curriculum/sample-lessons.json`, `public/tools/planner-data.json`, and `docs/CURRICULUM_LEDGER.md` are not changed.
- `npm run tools:check` and `npm run validate:production` pass.
- The final report clearly says `curriculum:audit-state` failed only because of the expected legacy review id collision.

If `curriculum:audit-state` reports any other failure, stop and report it.

## Asset Rules

- Use the full L058 image style anchor set unless the teacher approved another style. L058 is style-only; do not copy the L058 adult woman or any other L058 person into unrelated roles.
- Also use the refined preferred style/proportion examples listed in `docs/LESSON_VISUAL_CAST_SOP.md`, especially `public/assets/lessons/L115/images/L115-S01.webp`, `public/assets/lessons/L115/images/L115-S02.webp`, `public/assets/lessons/L118/images/L118-S02.webp`, `public/assets/lessons/L119/images/L119-S01.webp`, and `public/assets/lessons/L128/images/L128-S03.webp`.
- Before accepting each final image, open or preview the actual exported WebP side by side with the L058 reference set, the refined preferred examples, and any relevant cast anchors. This is a hard style-lock gate, not a loose inspiration check. Regenerate images that are merely semantically correct but drift into simpler cartoon/watercolor, overly round generic faces, tiny/random child proportions, unstable protagonist-girl age/proportions, or non-recurring identities.
- Side-by-side style-lock is not the same as checking whether the image "reads correctly." A picture can show the correct action, object, or location and still fail if its style or recurring cast identity drifts. Do not accept an image based only on semantic correctness.
- For every S01-S05 image or review sentence image, compare the final exported WebP against the L058 anchors and the relevant cast anchors before it becomes final. Reject and regenerate drafts that drift into generic/simple watercolor, thin detailed Japanese-style watercolor, flat cartoon, anime, 3D render, photorealism, simplified round child faces, or redesigned recurring characters.
- Rejected draft images must not be committed or described as final. If audio or JSON work was already started, restore any temporary production JSON diffs and regenerate only the failed images unless another blocker requires broader rework.
- Follow `docs/LESSON_VISUAL_CAST_SOP.md` for mother, father, teacher, classmate, elder, passerby, and other human role identity.
- New or replacement sentence images must be square `1:1` compositions with safe margins.
- Final referenced images must be WebP and size-compliant.
- Generate full-sentence AI audio from `spokenText`.
- Generate standalone character-card audio from every introduced single target character.
- Generate wrong-choice audio from the exact full wrong-option text.
- Process audio with `npm run assets:audio`.
- Generate timings with `npm run assets:align:ai`.
- Do not cut, splice, mute, patch, or extract production character/option audio from other files.

## Targeted Correction Validation Scope

When Production is asked to make a narrow correction to an existing package, such as regenerating one or two images, replacing one audio file, or fixing one timing issue, keep validation proportional to the changed surface.

For image-only corrections:

- Inspect only the changed final WebP files and their old versions.
- Re-run the L058 style-lock and cast checks for the changed images.
- Confirm dimensions, square `1:1` composition, file size, and intended asset paths.
- Run `git diff --stat`, `git diff --name-only`, and `git diff --check`.
- Do not run a full-course audio or asset audit merely because images changed.

For audio-only corrections:

- Regenerate or normalize only the touched audio files.
- Regenerate `charTimings` only when sentence audio changed.
- Recheck the touched unit's playback/highlight and any affected Stage 4 audio.
- Run the unit intake on the corrected commit and check the diff.
- Use unit-scoped/file-scoped audio checks when available; do not default to a full-course audio sweep.

Run full-course `assets:audit`, full `verify`, or another repository-wide scan only when the change touches shared app code, shared scripts, production JSON asset references, planner data, multiple units, or when Release/Supervisor explicitly requests that broader check.

If a command begins scanning thousands of unrelated image/audio references for a one-unit image-only or one-file audio-only correction, stop and report that the validation scope is too broad. Do not spend quota waiting for unrelated full-library scans unless they are required by the current change.

## Fast Package Audit Before Handoff

Before reporting done, run a fast lesson-local audit. This should be minutes, not a second release process:

- `request`, `draft`, and `generation packet` agree on lesson id, new character(s), zhuyin, final sentence text, `spokenText`, `focusChar`, and `displayLines`.
- The `generation packet` contains the final approved sentence records that match the draft, including `text`, `spokenText`, `focusChar`, `displayLines`, and `imageNotes` for every sentence or review sentence. A packet that contains only generation prompts, stale candidates, or missing final records is not package-complete.
- Top-level `dependsOnLessons` exists when the lesson uses provisional characters from earlier unmerged lessons.
- `displayLines`, when present, join exactly back to `text`; each zhuyin line must stay at `<= 6` visible characters, including punctuation and any other learner-facing visible symbol.
- `displayLines` uses the fewest readable lines: two lines when possible, three lines only when no functional two-line split works, and four or more lines only with a clear reason.
- `displayLines` must use functional phrase breaks, not arbitrary count-only breaks. Do not split natural words or phrases such as `彩色筆`; return to Editor/Review Migration/Supervisor if the handoff line breaks are awkward or unclear.
- Every sentence has final `imageSrc`, sentence `audio.src`, `durationMs`, and non-empty `charTimings`.
- `charAudio` uses the repo path form `char-uXXXX.m4a`, not `char-字.m4a`.
- Five-sentence Stage 4 lessons have exactly five `sentenceGames`, use each supported type once, use every reviewed sentence exactly once, and follow canonical normal-lesson order: `G01 find-character`, `G02 teach-character`, `G03 missing-character`, `G04 partial-order`, `G05 choose-pronunciation`.
- If Editor hands off a different Stage 4 order without an explicit teacher-approved exception and reason, stop and return to Editor/Supervisor instead of producing assets from the drifted order.
- For a two-character word lesson, `G01`-`G03` should cover both new characters when possible, but every Stage 4 target remains one Han character. Reject any handoff or draft that uses the whole word as `targetChar`, a missing slot, or an option card.
- Stage 4 option schema is complete: option ids are present, correct options are marked, and ordering metadata such as `correctOrder` is present where the game type requires it.
- `choose-pronunciation` wrong options are near misses: same sentence length where possible and only 1-2 Han characters different from the correct option.
- `choose-pronunciation` wrong-option audio was generated from the exact full wrong-option text after final text changes.
- All referenced images and audio files exist in the owned lesson/review asset folder.
- Touched asset folder size was checked.
- Use current origin/main tooling. After push and fetch, resolve the remote tip to its full SHA. Run the matching command below (substitute the SHA). The final PASS must name that SHA and include unit curriculum, production and strict assets. If your package branch predates this tool, run from an up-to-date checkout of the same repository with the exact package SHA; do not merge main into an active package just for validation.

```bash
npm run curriculum:package-intake -- --unit L### --ref <pushed-sha> --strict
npm run curriculum:package-intake -- --unit R### --ref <pushed-sha> --strict
```

For a two-module review pair, run the `R###` command once per review module against the shared pair branch. If this gate fails, report `partial-package` or `needs-rework`; do not report `asset-complete-package` or `dependency-blocked-asset-complete`.

Run these commands when feasible:

```bash
git diff --stat
git diff --name-only
```

For package-only work, leave repository-wide validation to Release. The intake command runs the production validator against the actual draft, including dependency-blocked packages. Do not scan old units or ask the teacher for new pre-merge listening.

Also inspect touched asset folder size as required by `docs/CURRICULUM_PRODUCTION_SOP.md`.

Push the production branch and report:

- Branch name and commit SHA.
- Full pushed package ref, such as `origin/codex/l###-complete-package`, plus the full tip commit SHA.
- Unit id and new character/review kind.
- Whether it is `asset-complete-package`, `dependency-blocked-asset-complete`, `partial-package`, or `assets-only`.
- Report the unit, pushed SHA, final intake PASS line and strict asset counts. Any new commit invalidates prior evidence. Fix failures before handoff; if blocked, report partial status and exact diagnostics.
- Per-image L058 side-by-side style-lock result and recurring cast identity result for every changed image, written explicitly as `S01 style-lock PASS, cast PASS; S02 style-lock PASS, cast PASS ...`. Do not replace this with a vague range note when any people or recurring roles appear.
- Any image drafts rejected for style/cast drift, and confirmation that rejected drafts were not committed.
- Any failed checks or skipped manual QA.
- Pre-merge package preview URL only if useful, using `ref=<branch-or-full-commit-sha>`. Label it clearly as "pre-merge package preview, not the final main review queue". Prefer the full pushed commit SHA. If using a branch ref with `/`, URL-encode it (`codex%2Fl###-complete-package`); never provide an unencoded `ref=codex/l###-complete-package` URL.
- Post-merge `ref=main` asset review URL may be listed only as the Release-owned final review URL and must be labeled "usable after Release merges and deploys".
- If browser automation/manual playback QA could not run because Codex browser control crashed, timed out, could not identify the browser URL, or could not operate local media playback, report that as a tooling failure and follow `docs/CURRICULUM_PRODUCTION_SOP.md` browser automation fallback rules. If the teacher manually reviewed the pushed pre-merge package, include the exact URL, immutable commit SHA, reviewed scope, automation failure reason, teacher PASS or repair findings, and the technical checks that passed. Do not ask the teacher to perform pre-merge review as a normal requirement; teacher subjective image/audio review belongs to the post-merge repair queue unless the teacher explicitly asks for pre-merge approval.

Do not call a package `asset-complete-package` if final text exists only in chat or if request/packet/draft/Stage 4 audio/alignment is missing. Do not call it `release-ready-package`; that status belongs to Release after integration on latest `origin/main`.

Never give the teacher a `lesson-asset-review.html?unit=L###&ref=main` URL as proof that an unmerged Production package can be reviewed. Before Release integrates the unit, `ref=main` will not contain that unit and the page will correctly report that the draft or production JSON is missing. Use the pushed package branch or full commit SHA for pre-merge preview, with branch refs URL-encoded.

If Release or Supervisor later finds this pushed package is incomplete, the fix may be assigned to Package Rescue. In that case, do not continue modifying the same unit from the Production slot unless the teacher explicitly sends it back to you; avoid two threads editing the same package branch.
