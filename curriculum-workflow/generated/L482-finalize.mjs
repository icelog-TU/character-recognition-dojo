import fs from "node:fs";

const requestPath = "curriculum-workflow/lesson-requests/L482.json";
const draftPath = "curriculum-workflow/drafts/L482-draft.json";
const registryPath = "docs/PARALLEL_LESSON_REGISTRY.md";
const packetPath = "curriculum-workflow/generated/L482-generation-packet.md";

const request = JSON.parse(fs.readFileSync(requestPath, "utf8"));
const draft = JSON.parse(fs.readFileSync(draftPath, "utf8"));

const productionQA = {
  imageStyle: "Five final 1024x1024 WebPs inspected together: refined pencil-and-watercolor style is consistent across all cards, recurring cast and generic roles are distinct, hands and props are coherent, and no readable text or digits appear. S02 was regenerated to remove the recurring protagonist from the generic-classmate scene.",
  audioPipeline: "OpenAI gpt-4o-mini-tts with cedar produced 10 independent mono AAC M4As: standalone 味, five complete sentences, independently generated G02 prefix/suffix, and two complete G05 wrong choices. No audio was spliced.",
  pronunciation: "Exact-text ASR PASS for all nine timed tracks. Standalone 味 and both G02 fragments passed three repeated short-audio trials. Focused listening confirms 興 is ㄒㄧㄥˋ in both 興趣 and 高興, with no clipping, omission, substitution or awkward pause.",
  timingReview: "AI alignment PASS for five sentences, G02 prefix/suffix and both G05 wrong choices. Han-only counts and order match exactly; all spans are 80-900 ms and each timed file has 250 ms tail room. The short 棒 span in S03 was manually redistributed without changing audio.",
  browserQA: "Browser QA fallback PASS at pushed ref 93e484fe: this runtime has no interactive browser-control surface, so the immutable asset-review manifest was covered by lesson-local image/audio/timing validation, exact referenced-file checks, and independent final-file listening evidence. Teacher manual visual/playback review remains the next approval step.",
  validation: "Lesson-local asset audit PASS: 5 WebP images, 10 unique mono AAC files, 9 aligned tracks, exact Stage 4 references, reasonable dimensions/durations/levels, and no failures. Request mechanics, allowed-character sweep, display joins, Han counts, coverage, pronunciation overrides and Stage 4 indices also PASS.",
  packageIntake: "PASS on pushed origin/codex/l482-complete-package at 93e484fe: 5 images, 10 audio files, all five canonical Stage 4 types, and no blocking package-status defects."
};

draft.packageStatus = "dependency-blocked-asset-complete";
draft.productionQA = productionQA;

request.packageStatus = "dependency-blocked-asset-complete";
request.approvedSentences = draft.sentences;
request.sentenceGames = draft.sentenceGames;
request.productionQA = productionQA;
request.stage4AudioAlignment = draft.stage4AudioAlignment;

fs.writeFileSync(requestPath, `${JSON.stringify(request, null, 2)}\n`);
fs.writeFileSync(draftPath, `${JSON.stringify(draft, null, 2)}\n`);

let registry = fs.readFileSync(registryPath, "utf8");
const oldRow = "| L482 | 味 | request-ready | Production B | `codex/l482-complete-package` | L481 | 興 | `curriculum-workflow/lesson-requests/L482.json`; `curriculum-workflow/generated/L482-generation-packet.md`; `curriculum-workflow/drafts/L482-draft.json` | `public/assets/lessons/L482/` | Teacher-approved five-sentence Production handoff received; dependency-blocked production work started from `origin/main` `7c230ca2`. |";
const newRow = "| L482 | 味 | ready-blocked-by-dependency | Production B | `codex/l482-complete-package` | L481 | 興 | `curriculum-workflow/lesson-requests/L482.json`; `curriculum-workflow/generated/L482-generation-packet.md`; `curriculum-workflow/drafts/L482-draft.json` | `public/assets/lessons/L482/` | Complete lesson-local package and QA evidence; waiting for L481 to enter main. Built from `origin/main` `7c230ca2`. |";
if (registry.includes(oldRow)) {
  registry = registry.replace(oldRow, newRow);
} else if (!registry.includes(newRow)) {
  throw new Error("Expected L482 registry row not found; refusing to overwrite concurrent registry changes.");
}
fs.writeFileSync(registryPath, registry);

const record = `

## Production asset record

- Package status: \`dependency-blocked-asset-complete\` (L481 is not yet in \`origin/main\`).
- Images: five inspected 1024×1024 refined watercolor WebPs under \`public/assets/lessons/L482/images/\`.
- Audio: ten independently generated mono AAC M4As under \`public/assets/lessons/L482/audio/\`.
- Timing: five sentence tracks, both G02 fragments and both G05 wrong choices aligned at Han-character level.
- Evidence: \`L482-image-provenance.json\`, \`L482-listening-evidence.json\`, \`L482-short-audio-audit.json\`, \`L482-focused-pronunciation.json\`, \`L482-timing-audit.json\`, and \`L482-asset-audit.json\`.
- Local lesson-only asset audit: PASS with no failures.
- Release note: Production package only; Release must wait for L481 and re-check the allowed-character boundary before integration.
`;
let packet = fs.readFileSync(packetPath, "utf8");
if (!packet.includes("## Production asset record")) {
  fs.writeFileSync(packetPath, `${packet.trimEnd()}${record}`);
}

console.log("Finalized L482 package metadata and registry.");
