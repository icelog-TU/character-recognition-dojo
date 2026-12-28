import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import curriculumData from "./curriculum/sample-lessons.json";
import type { Curriculum, Lesson, LessonSentence, ReviewLesson, SentenceGame, SentenceGameOption, SentenceGameType } from "./types";
import { buildZhuyinMap, hanChars, nextLockedLessonOrder } from "./lib/curriculum";
import {
  createAccountProfile,
  deactivateAccountDevice,
  getAccountSyncErrorMessage,
  loadAccountDevices,
  loadAccountProfile,
  loadAccountProfiles,
  registerAccountDevice,
  renameAccountProfile,
  saveAccountProfileProgress,
  setAccountDeviceActiveProfile,
  signInWithGoogleAccount,
  signOutCloudAccount,
  subscribeCloudAccount,
  MAX_ACCOUNT_PROFILES,
  type CloudAccountDeviceRecord,
  type CloudProfileRecord,
  type CloudAccountUser,
  type CloudDailyRecord,
  type CloudLessonSessionSnapshot,
  type CloudProgressSnapshot,
} from "./lib/cloudProgress";
import "./index.css";
import { Certificate } from "./Certificate";

const curriculum = curriculumData as unknown as Curriculum;
const TEACH_TARGET_AUDIO_GUARD_MS = 170;
const TEACH_TAP_RECORDING_MS = 1300;

type AppPage = "practice" | "catalog" | "records" | "gacha" | "collection" | "settings";
type LessonCharEntry = { lesson: Lesson; char: string; index: number };
type PracticeUnit = Lesson & { reviewNumber?: number; targetLessonRange?: ReviewLesson["targetLessonRange"] };
type PracticeSequenceEntry =
  | { kind: "lesson"; id: string; lesson: Lesson }
  | { kind: "review"; id: string; review: ReviewLesson };
type ReviewPlaceholderEntry = {
  kind: "review-placeholder";
  id: string;
  afterLessonOrder: number;
  reviewNumber: number;
};
type HomePracticeEntry = PracticeSequenceEntry | ReviewPlaceholderEntry;
type AudioWindow = Window & typeof globalThis & { webkitAudioContext?: typeof AudioContext };
type AudioPlayOptions = {
  onTime?: (elapsedMs: number) => void;
  onEnded?: () => void;
  onError?: () => void;
};
type SpeechTarget = "lesson" | "stage1" | "stage2" | "stage3" | "stage4" | "advance2" | "advance3" | "advance4" | null;
type LessonDestination = "home" | "next";
type LessonReward = { coins: number; stars: number };
type RecordDetailKind = "coins" | "stars" | "streak";
type PlaybackStatus = { playing: boolean; paused: boolean };
type TeachCharacterPhase = "reading" | "asking" | "ready" | "priming" | "recording" | "reciting" | "done";
type DailyRecord = CloudDailyRecord;
type StoredProgress = CloudProgressSnapshot;
type CloudSyncStatus = "idle" | "loading" | "saving" | "synced" | "error";
type CloudProgressSettings = {
  accountDeviceId: string;
  accountDeviceLabel: string;
};
type RealmId = "land" | "sea" | "sky" | "space";
type FamilyRoleId = "grandpa" | "grandma" | "dad" | "mom" | "olderBrother" | "olderSister" | "youngerBrother" | "youngerSister" | "baby";
type CreatureRealm = { id: RealmId; label: string; shortLabel: string; description: string; color: string; icon: string };
type FamilyRole = { id: FamilyRoleId; label: string; shortLabel: string };
type CreatureSpecies = { id: string; realmId: RealmId; name: string; icon: string };
type CollectibleCharacter = CreatureSpecies & {
  characterId: string;
  familyRoleId: FamilyRoleId;
  familyRoleLabel: string;
  familyRoleShortLabel: string;
  imageSrc?: string;
};
type GachaDrawResult = {
  character: CollectibleCharacter;
  isNew: boolean;
  guaranteedNew: boolean;
};
type CollectionFocus = { realmId: RealmId; characterId: string | null; nonce: number };
type CharacterInteraction = {
  heart: number;
  icon: string;
  label: string;
  message: string;
};

const SENTENCE_GAME_LABELS: Record<SentenceGameType, string> = {
  "find-character": "找字",
  "teach-character": "教角色念字",
  "missing-character": "字寶寶不見了",
  "partial-order": "句子重排",
  "choose-pronunciation": "誰念得對",
};

const NAV_ITEMS: Array<{ page: AppPage; label: string; icon: string }> = [
  { page: "practice", label: "練習課文", icon: "📖" },
  { page: "catalog", label: "漢字總覽", icon: "🌈" },
  { page: "records", label: "學習記錄", icon: "🏆" },
  { page: "gacha", label: "轉蛋", icon: "🎁" },
  { page: "collection", label: "角色收藏", icon: "🎴" },
  { page: "settings", label: "設定", icon: "⚙️" },
];

const RAINBOW_GROUPS = [
  { id: "red", label: "紅", range: "1-100", start: 1, end: 100, color: "#d94735" },
  { id: "orange", label: "橙", range: "101-200", start: 101, end: 200, color: "#e58b20" },
  { id: "yellow", label: "黃", range: "201-300", start: 201, end: 300, color: "#d7aa18" },
  { id: "green", label: "綠", range: "301-400", start: 301, end: 400, color: "#35995b" },
  { id: "blue", label: "藍", range: "401-500", start: 401, end: 500, color: "#2e78d6" },
  { id: "purple", label: "紫", range: "501-600", start: 501, end: 600, color: "#8156c6" },
] as const;
const REVIEW_CATALOG_GROUP = { id: "review", label: "複習", range: "R001-R076", color: "#1d7874" } as const;
const CATALOG_GROUPS = [...RAINBOW_GROUPS, REVIEW_CATALOG_GROUP] as const;
const REVIEW_CATALOG_SLOT_COUNT = 76;
const HOME_PRACTICE_CARD_COUNT = 18;
type RainbowGroup = (typeof RAINBOW_GROUPS)[number];
type CatalogGroup = (typeof CATALOG_GROUPS)[number];
type CatalogSlot = { slotNumber: number; group: CatalogGroup; entry: LessonCharEntry | null };
type ReviewCatalogSlot = { reviewNumber: number; review: ReviewLesson | null };
const DEFAULT_PROFILE_LABELS = ["學習檔案一", "學習檔案二", "學習檔案三"];
const LEGACY_PRIVATE_PROFILE_LABEL = String.fromCharCode(0x57f9, 0x5609);

const CREATURE_REALMS: CreatureRealm[] = [
  { id: "land", label: "地上的生物", shortLabel: "地上", description: "先從地上的朋友開始收集。", color: "#4f8f52", icon: "🦌" },
  { id: "sea", label: "海裡的生物", shortLabel: "海裡", description: "地上收滿後，海裡的朋友會打開。", color: "#2487b8", icon: "🐬" },
  { id: "sky", label: "天上的生物", shortLabel: "天空", description: "海裡收滿後，天空的朋友會打開。", color: "#6f8fd7", icon: "🐦" },
  { id: "space", label: "外太空的生物", shortLabel: "太空", description: "天空收滿後，最後前往外太空。", color: "#7957b8", icon: "🪐" },
];

const FAMILY_ROLES: FamilyRole[] = [
  { id: "grandpa", label: "爺爺", shortLabel: "爺" },
  { id: "grandma", label: "奶奶", shortLabel: "奶" },
  { id: "dad", label: "爸爸", shortLabel: "爸" },
  { id: "mom", label: "媽媽", shortLabel: "媽" },
  { id: "olderBrother", label: "哥哥", shortLabel: "哥" },
  { id: "olderSister", label: "姐姐", shortLabel: "姐" },
  { id: "youngerBrother", label: "弟弟", shortLabel: "弟" },
  { id: "youngerSister", label: "妹妹", shortLabel: "妹" },
  { id: "baby", label: "寶寶", shortLabel: "寶" },
];

const FAMILY_ROLE_ACCESSORY: Record<FamilyRoleId, string> = {
  grandpa: "👓",
  grandma: "🧶",
  dad: "🎩",
  mom: "🌷",
  olderBrother: "🎒",
  olderSister: "🎀",
  youngerBrother: "🧢",
  youngerSister: "🧸",
  baby: "🍼",
};

const SPACE_CREATURE_SPECIES: CreatureSpecies[] = [
  { id: "star", realmId: "space", name: "星星", icon: "✨" },
  { id: "moon", realmId: "space", name: "月亮", icon: "🌙" },
  { id: "sun", realmId: "space", name: "太陽", icon: "☀️" },
  { id: "comet", realmId: "space", name: "彗星", icon: "☄️" },
  { id: "planet", realmId: "space", name: "行星", icon: "🪐" },
  { id: "saturnRing", realmId: "space", name: "土星環", icon: "🪐" },
  { id: "meteor", realmId: "space", name: "流星", icon: "💫" },
  { id: "nebula", realmId: "space", name: "星雲", icon: "🌌" },
  { id: "blackHole", realmId: "space", name: "黑洞", icon: "🕳️" },
  { id: "martian", realmId: "space", name: "火星人", icon: "👽" },
  { id: "crystalAlien", realmId: "space", name: "水晶星人", icon: "💎" },
  { id: "robotAlien", realmId: "space", name: "機器星人", icon: "🤖" },
  { id: "lightAlien", realmId: "space", name: "光能星人", icon: "🔆" },
  { id: "ufo", realmId: "space", name: "小幽浮族", icon: "🛸" },
  { id: "starBeast", realmId: "space", name: "異世界星獸", icon: "🌠" },
];

const SPACE_CHARACTER_ASSET_FAMILIES = [
  { speciesId: "star", folder: "star", filePrefix: "star" },
  { speciesId: "moon", folder: "moon", filePrefix: "moon" },
  { speciesId: "sun", folder: "sun", filePrefix: "sun" },
  { speciesId: "comet", folder: "comet", filePrefix: "comet" },
  { speciesId: "planet", folder: "planet", filePrefix: "planet" },
  { speciesId: "saturnRing", folder: "saturn-ring", filePrefix: "saturn-ring" },
  { speciesId: "meteor", folder: "meteor", filePrefix: "meteor" },
  { speciesId: "nebula", folder: "nebula", filePrefix: "nebula" },
  { speciesId: "blackHole", folder: "black-hole", filePrefix: "black-hole" },
  { speciesId: "martian", folder: "martian", filePrefix: "martian" },
  { speciesId: "crystalAlien", folder: "crystal-alien", filePrefix: "crystal-alien" },
  { speciesId: "robotAlien", folder: "robot-alien", filePrefix: "robot-alien" },
  { speciesId: "lightAlien", folder: "light-alien", filePrefix: "light-alien" },
  { speciesId: "ufo", folder: "ufo", filePrefix: "ufo" },
  { speciesId: "starBeast", folder: "star-beast", filePrefix: "star-beast" },
] as const;

const ROLE_ASSET_FILE_SUFFIX: Record<FamilyRoleId, string> = {
  grandpa: "grandpa",
  grandma: "grandma",
  dad: "father",
  mom: "mother",
  olderBrother: "older-brother",
  olderSister: "older-sister",
  youngerBrother: "younger-brother",
  youngerSister: "younger-sister",
  baby: "baby",
};

const SPACE_CHARACTER_IMAGE_SRC = Object.fromEntries(
  SPACE_CHARACTER_ASSET_FAMILIES.flatMap((family) =>
    FAMILY_ROLES.map((role) => [
      `space-${family.speciesId}-${role.id}`,
      `/assets/characters/space/${family.folder}/${family.filePrefix}-${ROLE_ASSET_FILE_SUFFIX[role.id]}.webp`,
    ]),
  ),
) as Partial<Record<string, string>>;

const COLLECTION_CHARACTER_IMAGE_SRC: Partial<Record<string, string>> = {
  ...SPACE_CHARACTER_IMAGE_SRC,
  "land-cat-grandpa": "/assets/characters/land/cat/cat-grandpa.webp",
  "land-cat-grandma": "/assets/characters/land/cat/cat-grandma.webp",
  "land-cat-dad": "/assets/characters/land/cat/cat-father.webp",
  "land-cat-mom": "/assets/characters/land/cat/cat-mother.webp",
  "land-cat-olderBrother": "/assets/characters/land/cat/cat-older-brother.webp",
  "land-cat-olderSister": "/assets/characters/land/cat/cat-older-sister.webp",
  "land-cat-youngerBrother": "/assets/characters/land/cat/cat-younger-brother.webp",
  "land-cat-youngerSister": "/assets/characters/land/cat/cat-younger-sister.webp",
  "land-cat-baby": "/assets/characters/land/cat/cat-baby.webp",
  "land-dog-grandpa": "/assets/characters/land/dog/dog-grandpa.webp",
  "land-dog-grandma": "/assets/characters/land/dog/dog-grandma.webp",
  "land-dog-dad": "/assets/characters/land/dog/dog-father.webp",
  "land-dog-mom": "/assets/characters/land/dog/dog-mother.webp",
  "land-dog-olderBrother": "/assets/characters/land/dog/dog-older-brother.webp",
  "land-dog-olderSister": "/assets/characters/land/dog/dog-older-sister.webp",
  "land-dog-youngerBrother": "/assets/characters/land/dog/dog-younger-brother.webp",
  "land-dog-youngerSister": "/assets/characters/land/dog/dog-younger-sister.webp",
  "land-dog-baby": "/assets/characters/land/dog/dog-baby.webp",
  "land-rabbit-grandpa": "/assets/characters/land/rabbit/rabbit-grandpa.webp",
  "land-rabbit-grandma": "/assets/characters/land/rabbit/rabbit-grandma.webp",
  "land-rabbit-dad": "/assets/characters/land/rabbit/rabbit-father.webp",
  "land-rabbit-mom": "/assets/characters/land/rabbit/rabbit-mother.webp",
  "land-rabbit-olderBrother": "/assets/characters/land/rabbit/rabbit-older-brother.webp",
  "land-rabbit-olderSister": "/assets/characters/land/rabbit/rabbit-older-sister.webp",
  "land-rabbit-youngerBrother": "/assets/characters/land/rabbit/rabbit-younger-brother.webp",
  "land-rabbit-youngerSister": "/assets/characters/land/rabbit/rabbit-younger-sister.webp",
  "land-rabbit-baby": "/assets/characters/land/rabbit/rabbit-baby.webp",
  "land-bear-grandpa": "/assets/characters/land/bear/bear-grandpa.webp",
  "land-bear-grandma": "/assets/characters/land/bear/bear-grandma.webp",
  "land-bear-dad": "/assets/characters/land/bear/bear-father.webp",
  "land-bear-mom": "/assets/characters/land/bear/bear-mother.webp",
  "land-bear-olderBrother": "/assets/characters/land/bear/bear-older-brother.webp",
  "land-bear-olderSister": "/assets/characters/land/bear/bear-older-sister.webp",
  "land-bear-youngerBrother": "/assets/characters/land/bear/bear-younger-brother.webp",
  "land-bear-youngerSister": "/assets/characters/land/bear/bear-younger-sister.webp",
  "land-bear-baby": "/assets/characters/land/bear/bear-baby.webp",
  "land-deer-grandpa": "/assets/characters/land/deer/deer-grandpa.webp",
  "land-deer-grandma": "/assets/characters/land/deer/deer-grandma.webp",
  "land-deer-dad": "/assets/characters/land/deer/deer-father.webp",
  "land-deer-mom": "/assets/characters/land/deer/deer-mother.webp",
  "land-deer-olderBrother": "/assets/characters/land/deer/deer-older-brother.webp",
  "land-deer-olderSister": "/assets/characters/land/deer/deer-older-sister.webp",
  "land-deer-youngerBrother": "/assets/characters/land/deer/deer-younger-brother.webp",
  "land-deer-youngerSister": "/assets/characters/land/deer/deer-younger-sister.webp",
  "land-deer-baby": "/assets/characters/land/deer/deer-baby.webp",
  "land-fox-grandpa": "/assets/characters/land/fox/fox-grandpa.webp",
  "land-fox-grandma": "/assets/characters/land/fox/fox-grandma.webp",
  "land-fox-dad": "/assets/characters/land/fox/fox-father.webp",
  "land-fox-mom": "/assets/characters/land/fox/fox-mother.webp",
  "land-fox-olderBrother": "/assets/characters/land/fox/fox-older-brother.webp",
  "land-fox-olderSister": "/assets/characters/land/fox/fox-older-sister.webp",
  "land-fox-youngerBrother": "/assets/characters/land/fox/fox-younger-brother.webp",
  "land-fox-youngerSister": "/assets/characters/land/fox/fox-younger-sister.webp",
  "land-fox-baby": "/assets/characters/land/fox/fox-baby.webp",
  "land-squirrel-grandpa": "/assets/characters/land/squirrel/squirrel-grandpa.webp",
  "land-squirrel-grandma": "/assets/characters/land/squirrel/squirrel-grandma.webp",
  "land-squirrel-dad": "/assets/characters/land/squirrel/squirrel-father.webp",
  "land-squirrel-mom": "/assets/characters/land/squirrel/squirrel-mother.webp",
  "land-squirrel-olderBrother": "/assets/characters/land/squirrel/squirrel-older-brother.webp",
  "land-squirrel-olderSister": "/assets/characters/land/squirrel/squirrel-older-sister.webp",
  "land-squirrel-youngerBrother": "/assets/characters/land/squirrel/squirrel-younger-brother.webp",
  "land-squirrel-youngerSister": "/assets/characters/land/squirrel/squirrel-younger-sister.webp",
  "land-squirrel-baby": "/assets/characters/land/squirrel/squirrel-baby.webp",
  "land-panda-grandpa": "/assets/characters/land/panda/panda-grandpa.webp",
  "land-panda-grandma": "/assets/characters/land/panda/panda-grandma.webp",
  "land-panda-dad": "/assets/characters/land/panda/panda-father.webp",
  "land-panda-mom": "/assets/characters/land/panda/panda-mother.webp",
  "land-panda-olderBrother": "/assets/characters/land/panda/panda-older-brother.webp",
  "land-panda-olderSister": "/assets/characters/land/panda/panda-older-sister.webp",
  "land-panda-youngerBrother": "/assets/characters/land/panda/panda-younger-brother.webp",
  "land-panda-youngerSister": "/assets/characters/land/panda/panda-younger-sister.webp",
  "land-panda-baby": "/assets/characters/land/panda/panda-baby.webp",
  "land-tiger-grandpa": "/assets/characters/land/tiger/tiger-grandpa.webp",
  "land-tiger-grandma": "/assets/characters/land/tiger/tiger-grandma.webp",
  "land-tiger-dad": "/assets/characters/land/tiger/tiger-father.webp",
  "land-tiger-mom": "/assets/characters/land/tiger/tiger-mother.webp",
  "land-tiger-olderBrother": "/assets/characters/land/tiger/tiger-older-brother.webp",
  "land-tiger-olderSister": "/assets/characters/land/tiger/tiger-older-sister.webp",
  "land-tiger-youngerBrother": "/assets/characters/land/tiger/tiger-younger-brother.webp",
  "land-tiger-youngerSister": "/assets/characters/land/tiger/tiger-younger-sister.webp",
  "land-tiger-baby": "/assets/characters/land/tiger/tiger-baby.webp",
  "land-lion-grandpa": "/assets/characters/land/lion/lion-grandpa.webp",
  "land-lion-grandma": "/assets/characters/land/lion/lion-grandma.webp",
  "land-lion-dad": "/assets/characters/land/lion/lion-father.webp",
  "land-lion-mom": "/assets/characters/land/lion/lion-mother.webp",
  "land-lion-olderBrother": "/assets/characters/land/lion/lion-older-brother.webp",
  "land-lion-olderSister": "/assets/characters/land/lion/lion-older-sister.webp",
  "land-lion-youngerBrother": "/assets/characters/land/lion/lion-younger-brother.webp",
  "land-lion-youngerSister": "/assets/characters/land/lion/lion-younger-sister.webp",
  "land-lion-baby": "/assets/characters/land/lion/lion-baby.webp",
  "land-elephant-grandpa": "/assets/characters/land/elephant/elephant-grandpa.webp",
  "land-elephant-grandma": "/assets/characters/land/elephant/elephant-grandma.webp",
  "land-elephant-dad": "/assets/characters/land/elephant/elephant-father.webp",
  "land-elephant-mom": "/assets/characters/land/elephant/elephant-mother.webp",
  "land-elephant-olderBrother": "/assets/characters/land/elephant/elephant-older-brother.webp",
  "land-elephant-olderSister": "/assets/characters/land/elephant/elephant-older-sister.webp",
  "land-elephant-youngerBrother": "/assets/characters/land/elephant/elephant-younger-brother.webp",
  "land-elephant-youngerSister": "/assets/characters/land/elephant/elephant-younger-sister.webp",
  "land-elephant-baby": "/assets/characters/land/elephant/elephant-baby.webp",
  "land-koala-grandpa": "/assets/characters/land/koala/koala-grandpa.webp",
  "land-koala-grandma": "/assets/characters/land/koala/koala-grandma.webp",
  "land-koala-dad": "/assets/characters/land/koala/koala-father.webp",
  "land-koala-mom": "/assets/characters/land/koala/koala-mother.webp",
  "land-koala-olderBrother": "/assets/characters/land/koala/koala-older-brother.webp",
  "land-koala-olderSister": "/assets/characters/land/koala/koala-older-sister.webp",
  "land-koala-youngerBrother": "/assets/characters/land/koala/koala-younger-brother.webp",
  "land-koala-youngerSister": "/assets/characters/land/koala/koala-younger-sister.webp",
  "land-koala-baby": "/assets/characters/land/koala/koala-baby.webp",
  "land-monkey-grandpa": "/assets/characters/land/monkey/monkey-grandpa.webp",
  "land-monkey-grandma": "/assets/characters/land/monkey/monkey-grandma.webp",
  "land-monkey-dad": "/assets/characters/land/monkey/monkey-father.webp",
  "land-monkey-mom": "/assets/characters/land/monkey/monkey-mother.webp",
  "land-monkey-olderBrother": "/assets/characters/land/monkey/monkey-older-brother.webp",
  "land-monkey-olderSister": "/assets/characters/land/monkey/monkey-older-sister.webp",
  "land-monkey-youngerBrother": "/assets/characters/land/monkey/monkey-younger-brother.webp",
  "land-monkey-youngerSister": "/assets/characters/land/monkey/monkey-younger-sister.webp",
  "land-monkey-baby": "/assets/characters/land/monkey/monkey-baby.webp",
  "land-hedgehog-grandpa": "/assets/characters/land/hedgehog/hedgehog-grandpa.webp",
  "land-hedgehog-grandma": "/assets/characters/land/hedgehog/hedgehog-grandma.webp",
  "land-hedgehog-dad": "/assets/characters/land/hedgehog/hedgehog-father.webp",
  "land-hedgehog-mom": "/assets/characters/land/hedgehog/hedgehog-mother.webp",
  "land-hedgehog-olderBrother": "/assets/characters/land/hedgehog/hedgehog-older-brother.webp",
  "land-hedgehog-olderSister": "/assets/characters/land/hedgehog/hedgehog-older-sister.webp",
  "land-hedgehog-youngerBrother": "/assets/characters/land/hedgehog/hedgehog-younger-brother.webp",
  "land-hedgehog-youngerSister": "/assets/characters/land/hedgehog/hedgehog-younger-sister.webp",
  "land-hedgehog-baby": "/assets/characters/land/hedgehog/hedgehog-baby.webp",
  "land-horse-grandpa": "/assets/characters/land/horse/horse-grandpa.webp",
  "land-horse-grandma": "/assets/characters/land/horse/horse-grandma.webp",
  "land-horse-dad": "/assets/characters/land/horse/horse-father.webp",
  "land-horse-mom": "/assets/characters/land/horse/horse-mother.webp",
  "land-horse-olderBrother": "/assets/characters/land/horse/horse-older-brother.webp",
  "land-horse-olderSister": "/assets/characters/land/horse/horse-older-sister.webp",
  "land-horse-youngerBrother": "/assets/characters/land/horse/horse-younger-brother.webp",
  "land-horse-youngerSister": "/assets/characters/land/horse/horse-younger-sister.webp",
  "land-horse-baby": "/assets/characters/land/horse/horse-baby.webp",
  "sea-dolphin-grandpa": "/assets/characters/sea/dolphin/dolphin-grandpa.webp",
  "sea-dolphin-grandma": "/assets/characters/sea/dolphin/dolphin-grandma.webp",
  "sea-dolphin-dad": "/assets/characters/sea/dolphin/dolphin-father.webp",
  "sea-dolphin-mom": "/assets/characters/sea/dolphin/dolphin-mother.webp",
  "sea-dolphin-olderBrother": "/assets/characters/sea/dolphin/dolphin-older-brother.webp",
  "sea-dolphin-olderSister": "/assets/characters/sea/dolphin/dolphin-older-sister.webp",
  "sea-dolphin-youngerBrother": "/assets/characters/sea/dolphin/dolphin-younger-brother.webp",
  "sea-dolphin-youngerSister": "/assets/characters/sea/dolphin/dolphin-younger-sister.webp",
  "sea-dolphin-baby": "/assets/characters/sea/dolphin/dolphin-baby.webp",
  "sea-whale-grandpa": "/assets/characters/sea/whale/whale-grandpa.webp",
  "sea-whale-grandma": "/assets/characters/sea/whale/whale-grandma.webp",
  "sea-whale-dad": "/assets/characters/sea/whale/whale-father.webp",
  "sea-whale-mom": "/assets/characters/sea/whale/whale-mother.webp",
  "sea-whale-olderBrother": "/assets/characters/sea/whale/whale-older-brother.webp",
  "sea-whale-olderSister": "/assets/characters/sea/whale/whale-older-sister.webp",
  "sea-whale-youngerBrother": "/assets/characters/sea/whale/whale-younger-brother.webp",
  "sea-whale-youngerSister": "/assets/characters/sea/whale/whale-younger-sister.webp",
  "sea-whale-baby": "/assets/characters/sea/whale/whale-baby.webp",
  "sea-seal-grandpa": "/assets/characters/sea/seal/seal-grandpa.webp",
  "sea-seal-grandma": "/assets/characters/sea/seal/seal-grandma.webp",
  "sea-seal-dad": "/assets/characters/sea/seal/seal-father.webp",
  "sea-seal-mom": "/assets/characters/sea/seal/seal-mother.webp",
  "sea-seal-olderBrother": "/assets/characters/sea/seal/seal-older-brother.webp",
  "sea-seal-olderSister": "/assets/characters/sea/seal/seal-older-sister.webp",
  "sea-seal-youngerBrother": "/assets/characters/sea/seal/seal-younger-brother.webp",
  "sea-seal-youngerSister": "/assets/characters/sea/seal/seal-younger-sister.webp",
  "sea-seal-baby": "/assets/characters/sea/seal/seal-baby.webp",
  "sea-turtle-grandpa": "/assets/characters/sea/turtle/turtle-grandpa.webp",
  "sea-turtle-grandma": "/assets/characters/sea/turtle/turtle-grandma.webp",
  "sea-turtle-dad": "/assets/characters/sea/turtle/turtle-father.webp",
  "sea-turtle-mom": "/assets/characters/sea/turtle/turtle-mother.webp",
  "sea-turtle-olderBrother": "/assets/characters/sea/turtle/turtle-older-brother.webp",
  "sea-turtle-olderSister": "/assets/characters/sea/turtle/turtle-older-sister.webp",
  "sea-turtle-youngerBrother": "/assets/characters/sea/turtle/turtle-younger-brother.webp",
  "sea-turtle-youngerSister": "/assets/characters/sea/turtle/turtle-younger-sister.webp",
  "sea-turtle-baby": "/assets/characters/sea/turtle/turtle-baby.webp",
  "sea-octopus-grandpa": "/assets/characters/sea/octopus/octopus-grandpa.webp",
  "sea-octopus-grandma": "/assets/characters/sea/octopus/octopus-grandma.webp",
  "sea-octopus-dad": "/assets/characters/sea/octopus/octopus-father.webp",
  "sea-octopus-mom": "/assets/characters/sea/octopus/octopus-mother.webp",
  "sea-octopus-olderBrother": "/assets/characters/sea/octopus/octopus-older-brother.webp",
  "sea-octopus-olderSister": "/assets/characters/sea/octopus/octopus-older-sister.webp",
  "sea-octopus-youngerBrother": "/assets/characters/sea/octopus/octopus-younger-brother.webp",
  "sea-octopus-youngerSister": "/assets/characters/sea/octopus/octopus-younger-sister.webp",
  "sea-octopus-baby": "/assets/characters/sea/octopus/octopus-baby.webp",
  "sea-squid-grandpa": "/assets/characters/sea/squid/squid-grandpa.webp",
  "sea-squid-grandma": "/assets/characters/sea/squid/squid-grandma.webp",
  "sea-squid-dad": "/assets/characters/sea/squid/squid-father.webp",
  "sea-squid-mom": "/assets/characters/sea/squid/squid-mother.webp",
  "sea-squid-olderBrother": "/assets/characters/sea/squid/squid-older-brother.webp",
  "sea-squid-olderSister": "/assets/characters/sea/squid/squid-older-sister.webp",
  "sea-squid-youngerBrother": "/assets/characters/sea/squid/squid-younger-brother.webp",
  "sea-squid-youngerSister": "/assets/characters/sea/squid/squid-younger-sister.webp",
  "sea-squid-baby": "/assets/characters/sea/squid/squid-baby.webp",
  "sea-crab-grandpa": "/assets/characters/sea/crab/crab-grandpa.webp",
  "sea-crab-grandma": "/assets/characters/sea/crab/crab-grandma.webp",
  "sea-crab-dad": "/assets/characters/sea/crab/crab-father.webp",
  "sea-crab-mom": "/assets/characters/sea/crab/crab-mother.webp",
  "sea-crab-olderBrother": "/assets/characters/sea/crab/crab-older-brother.webp",
  "sea-crab-olderSister": "/assets/characters/sea/crab/crab-older-sister.webp",
  "sea-crab-youngerBrother": "/assets/characters/sea/crab/crab-younger-brother.webp",
  "sea-crab-youngerSister": "/assets/characters/sea/crab/crab-younger-sister.webp",
  "sea-crab-baby": "/assets/characters/sea/crab/crab-baby.webp",
  "sea-shrimp-grandpa": "/assets/characters/sea/shrimp/shrimp-grandpa.webp",
  "sea-shrimp-grandma": "/assets/characters/sea/shrimp/shrimp-grandma.webp",
  "sea-shrimp-dad": "/assets/characters/sea/shrimp/shrimp-father.webp",
  "sea-shrimp-mom": "/assets/characters/sea/shrimp/shrimp-mother.webp",
  "sea-shrimp-olderBrother": "/assets/characters/sea/shrimp/shrimp-older-brother.webp",
  "sea-shrimp-olderSister": "/assets/characters/sea/shrimp/shrimp-older-sister.webp",
  "sea-shrimp-youngerBrother": "/assets/characters/sea/shrimp/shrimp-younger-brother.webp",
  "sea-shrimp-youngerSister": "/assets/characters/sea/shrimp/shrimp-younger-sister.webp",
  "sea-shrimp-baby": "/assets/characters/sea/shrimp/shrimp-baby.webp",
  "sea-fish-grandpa": "/assets/characters/sea/fish/fish-grandpa.webp",
  "sea-fish-grandma": "/assets/characters/sea/fish/fish-grandma.webp",
  "sea-fish-dad": "/assets/characters/sea/fish/fish-father.webp",
  "sea-fish-mom": "/assets/characters/sea/fish/fish-mother.webp",
  "sea-fish-olderBrother": "/assets/characters/sea/fish/fish-older-brother.webp",
  "sea-fish-olderSister": "/assets/characters/sea/fish/fish-older-sister.webp",
  "sea-fish-youngerBrother": "/assets/characters/sea/fish/fish-younger-brother.webp",
  "sea-fish-youngerSister": "/assets/characters/sea/fish/fish-younger-sister.webp",
  "sea-fish-baby": "/assets/characters/sea/fish/fish-baby.webp",
  "sea-tropicalFish-grandpa": "/assets/characters/sea/tropical-fish/tropical-fish-grandpa.webp",
  "sea-tropicalFish-grandma": "/assets/characters/sea/tropical-fish/tropical-fish-grandma.webp",
  "sea-tropicalFish-dad": "/assets/characters/sea/tropical-fish/tropical-fish-father.webp",
  "sea-tropicalFish-mom": "/assets/characters/sea/tropical-fish/tropical-fish-mother.webp",
  "sea-tropicalFish-olderBrother": "/assets/characters/sea/tropical-fish/tropical-fish-older-brother.webp",
  "sea-tropicalFish-olderSister": "/assets/characters/sea/tropical-fish/tropical-fish-older-sister.webp",
  "sea-tropicalFish-youngerBrother": "/assets/characters/sea/tropical-fish/tropical-fish-younger-brother.webp",
  "sea-tropicalFish-youngerSister": "/assets/characters/sea/tropical-fish/tropical-fish-younger-sister.webp",
  "sea-tropicalFish-baby": "/assets/characters/sea/tropical-fish/tropical-fish-baby.webp",
  "sea-blowfish-grandpa": "/assets/characters/sea/blowfish/blowfish-grandpa.webp",
  "sea-blowfish-grandma": "/assets/characters/sea/blowfish/blowfish-grandma.webp",
  "sea-blowfish-dad": "/assets/characters/sea/blowfish/blowfish-father.webp",
  "sea-blowfish-mom": "/assets/characters/sea/blowfish/blowfish-mother.webp",
  "sea-blowfish-olderBrother": "/assets/characters/sea/blowfish/blowfish-older-brother.webp",
  "sea-blowfish-olderSister": "/assets/characters/sea/blowfish/blowfish-older-sister.webp",
  "sea-blowfish-youngerBrother": "/assets/characters/sea/blowfish/blowfish-younger-brother.webp",
  "sea-blowfish-youngerSister": "/assets/characters/sea/blowfish/blowfish-younger-sister.webp",
  "sea-blowfish-baby": "/assets/characters/sea/blowfish/blowfish-baby.webp",
  "sea-jellyfish-grandpa": "/assets/characters/sea/jellyfish/jellyfish-grandpa.webp",
  "sea-jellyfish-grandma": "/assets/characters/sea/jellyfish/jellyfish-grandma.webp",
  "sea-jellyfish-dad": "/assets/characters/sea/jellyfish/jellyfish-father.webp",
  "sea-jellyfish-mom": "/assets/characters/sea/jellyfish/jellyfish-mother.webp",
  "sea-jellyfish-olderBrother": "/assets/characters/sea/jellyfish/jellyfish-older-brother.webp",
  "sea-jellyfish-olderSister": "/assets/characters/sea/jellyfish/jellyfish-older-sister.webp",
  "sea-jellyfish-youngerBrother": "/assets/characters/sea/jellyfish/jellyfish-younger-brother.webp",
  "sea-jellyfish-youngerSister": "/assets/characters/sea/jellyfish/jellyfish-younger-sister.webp",
  "sea-jellyfish-baby": "/assets/characters/sea/jellyfish/jellyfish-baby.webp",
  "sea-starfish-grandpa": "/assets/characters/sea/starfish/starfish-grandpa.webp",
  "sea-starfish-grandma": "/assets/characters/sea/starfish/starfish-grandma.webp",
  "sea-starfish-dad": "/assets/characters/sea/starfish/starfish-father.webp",
  "sea-starfish-mom": "/assets/characters/sea/starfish/starfish-mother.webp",
  "sea-starfish-olderBrother": "/assets/characters/sea/starfish/starfish-older-brother.webp",
  "sea-starfish-olderSister": "/assets/characters/sea/starfish/starfish-older-sister.webp",
  "sea-starfish-youngerBrother": "/assets/characters/sea/starfish/starfish-younger-brother.webp",
  "sea-starfish-youngerSister": "/assets/characters/sea/starfish/starfish-younger-sister.webp",
  "sea-starfish-baby": "/assets/characters/sea/starfish/starfish-baby.webp",
  "sea-seahorse-grandpa": "/assets/characters/sea/seahorse/seahorse-grandpa.webp",
  "sea-seahorse-grandma": "/assets/characters/sea/seahorse/seahorse-grandma.webp",
  "sea-seahorse-dad": "/assets/characters/sea/seahorse/seahorse-father.webp",
  "sea-seahorse-mom": "/assets/characters/sea/seahorse/seahorse-mother.webp",
  "sea-seahorse-olderBrother": "/assets/characters/sea/seahorse/seahorse-older-brother.webp",
  "sea-seahorse-olderSister": "/assets/characters/sea/seahorse/seahorse-older-sister.webp",
  "sea-seahorse-youngerBrother": "/assets/characters/sea/seahorse/seahorse-younger-brother.webp",
  "sea-seahorse-youngerSister": "/assets/characters/sea/seahorse/seahorse-younger-sister.webp",
  "sea-seahorse-baby": "/assets/characters/sea/seahorse/seahorse-baby.webp",
  "sea-clam-grandpa": "/assets/characters/sea/clam/clam-grandpa.webp",
  "sea-clam-grandma": "/assets/characters/sea/clam/clam-grandma.webp",
  "sea-clam-dad": "/assets/characters/sea/clam/clam-father.webp",
  "sea-clam-mom": "/assets/characters/sea/clam/clam-mother.webp",
  "sea-clam-olderBrother": "/assets/characters/sea/clam/clam-older-brother.webp",
  "sea-clam-olderSister": "/assets/characters/sea/clam/clam-older-sister.webp",
  "sea-clam-youngerBrother": "/assets/characters/sea/clam/clam-younger-brother.webp",
  "sea-clam-youngerSister": "/assets/characters/sea/clam/clam-younger-sister.webp",
  "sea-clam-baby": "/assets/characters/sea/clam/clam-baby.webp",
  "sky-bird-grandpa": "/assets/characters/sky/bird/bird-grandpa.webp",
  "sky-bird-grandma": "/assets/characters/sky/bird/bird-grandma.webp",
  "sky-bird-dad": "/assets/characters/sky/bird/bird-father.webp",
  "sky-bird-mom": "/assets/characters/sky/bird/bird-mother.webp",
  "sky-bird-olderBrother": "/assets/characters/sky/bird/bird-older-brother.webp",
  "sky-bird-olderSister": "/assets/characters/sky/bird/bird-older-sister.webp",
  "sky-bird-youngerBrother": "/assets/characters/sky/bird/bird-younger-brother.webp",
  "sky-bird-youngerSister": "/assets/characters/sky/bird/bird-younger-sister.webp",
  "sky-bird-baby": "/assets/characters/sky/bird/bird-baby.webp",
  "sky-eagle-grandpa": "/assets/characters/sky/eagle/eagle-grandpa.webp",
  "sky-eagle-grandma": "/assets/characters/sky/eagle/eagle-grandma.webp",
  "sky-eagle-dad": "/assets/characters/sky/eagle/eagle-father.webp",
  "sky-eagle-mom": "/assets/characters/sky/eagle/eagle-mother.webp",
  "sky-eagle-olderBrother": "/assets/characters/sky/eagle/eagle-older-brother.webp",
  "sky-eagle-olderSister": "/assets/characters/sky/eagle/eagle-older-sister.webp",
  "sky-eagle-youngerBrother": "/assets/characters/sky/eagle/eagle-younger-brother.webp",
  "sky-eagle-youngerSister": "/assets/characters/sky/eagle/eagle-younger-sister.webp",
  "sky-eagle-baby": "/assets/characters/sky/eagle/eagle-baby.webp",
  "sky-owl-grandpa": "/assets/characters/sky/owl/owl-grandpa.webp",
  "sky-owl-grandma": "/assets/characters/sky/owl/owl-grandma.webp",
  "sky-owl-dad": "/assets/characters/sky/owl/owl-father.webp",
  "sky-owl-mom": "/assets/characters/sky/owl/owl-mother.webp",
  "sky-owl-olderBrother": "/assets/characters/sky/owl/owl-older-brother.webp",
  "sky-owl-olderSister": "/assets/characters/sky/owl/owl-older-sister.webp",
  "sky-owl-youngerBrother": "/assets/characters/sky/owl/owl-younger-brother.webp",
  "sky-owl-youngerSister": "/assets/characters/sky/owl/owl-younger-sister.webp",
  "sky-owl-baby": "/assets/characters/sky/owl/owl-baby.webp",
  "sky-duck-grandpa": "/assets/characters/sky/duck/duck-grandpa.webp",
  "sky-duck-grandma": "/assets/characters/sky/duck/duck-grandma.webp",
  "sky-duck-dad": "/assets/characters/sky/duck/duck-father.webp",
  "sky-duck-mom": "/assets/characters/sky/duck/duck-mother.webp",
  "sky-duck-olderBrother": "/assets/characters/sky/duck/duck-older-brother.webp",
  "sky-duck-olderSister": "/assets/characters/sky/duck/duck-older-sister.webp",
  "sky-duck-youngerBrother": "/assets/characters/sky/duck/duck-younger-brother.webp",
  "sky-duck-youngerSister": "/assets/characters/sky/duck/duck-younger-sister.webp",
  "sky-duck-baby": "/assets/characters/sky/duck/duck-baby.webp",
  "sky-swan-grandpa": "/assets/characters/sky/swan/swan-grandpa.webp",
  "sky-swan-grandma": "/assets/characters/sky/swan/swan-grandma.webp",
  "sky-swan-dad": "/assets/characters/sky/swan/swan-father.webp",
  "sky-swan-mom": "/assets/characters/sky/swan/swan-mother.webp",
  "sky-swan-olderBrother": "/assets/characters/sky/swan/swan-older-brother.webp",
  "sky-swan-olderSister": "/assets/characters/sky/swan/swan-older-sister.webp",
  "sky-swan-youngerBrother": "/assets/characters/sky/swan/swan-younger-brother.webp",
  "sky-swan-youngerSister": "/assets/characters/sky/swan/swan-younger-sister.webp",
  "sky-swan-baby": "/assets/characters/sky/swan/swan-baby.webp",
  "sky-flamingo-grandpa": "/assets/characters/sky/flamingo/flamingo-grandpa.webp",
  "sky-flamingo-grandma": "/assets/characters/sky/flamingo/flamingo-grandma.webp",
  "sky-flamingo-dad": "/assets/characters/sky/flamingo/flamingo-father.webp",
  "sky-flamingo-mom": "/assets/characters/sky/flamingo/flamingo-mother.webp",
  "sky-flamingo-olderBrother": "/assets/characters/sky/flamingo/flamingo-older-brother.webp",
  "sky-flamingo-olderSister": "/assets/characters/sky/flamingo/flamingo-older-sister.webp",
  "sky-flamingo-youngerBrother": "/assets/characters/sky/flamingo/flamingo-younger-brother.webp",
  "sky-flamingo-youngerSister": "/assets/characters/sky/flamingo/flamingo-younger-sister.webp",
  "sky-flamingo-baby": "/assets/characters/sky/flamingo/flamingo-baby.webp",
  "sky-penguin-grandpa": "/assets/characters/sky/penguin/penguin-grandpa.webp",
  "sky-penguin-grandma": "/assets/characters/sky/penguin/penguin-grandma.webp",
  "sky-penguin-dad": "/assets/characters/sky/penguin/penguin-father.webp",
  "sky-penguin-mom": "/assets/characters/sky/penguin/penguin-mother.webp",
  "sky-penguin-olderBrother": "/assets/characters/sky/penguin/penguin-older-brother.webp",
  "sky-penguin-olderSister": "/assets/characters/sky/penguin/penguin-older-sister.webp",
  "sky-penguin-youngerBrother": "/assets/characters/sky/penguin/penguin-younger-brother.webp",
  "sky-penguin-youngerSister": "/assets/characters/sky/penguin/penguin-younger-sister.webp",
  "sky-penguin-baby": "/assets/characters/sky/penguin/penguin-baby.webp",
  "sky-bat-grandpa": "/assets/characters/sky/bat/bat-grandpa.webp",
  "sky-bat-grandma": "/assets/characters/sky/bat/bat-grandma.webp",
  "sky-bat-dad": "/assets/characters/sky/bat/bat-father.webp",
  "sky-bat-mom": "/assets/characters/sky/bat/bat-mother.webp",
  "sky-bat-olderBrother": "/assets/characters/sky/bat/bat-older-brother.webp",
  "sky-bat-olderSister": "/assets/characters/sky/bat/bat-older-sister.webp",
  "sky-bat-youngerBrother": "/assets/characters/sky/bat/bat-younger-brother.webp",
  "sky-bat-youngerSister": "/assets/characters/sky/bat/bat-younger-sister.webp",
  "sky-bat-baby": "/assets/characters/sky/bat/bat-baby.webp",
  "sky-butterfly-grandpa": "/assets/characters/sky/butterfly/butterfly-grandpa.webp",
  "sky-butterfly-grandma": "/assets/characters/sky/butterfly/butterfly-grandma.webp",
  "sky-butterfly-dad": "/assets/characters/sky/butterfly/butterfly-father.webp",
  "sky-butterfly-mom": "/assets/characters/sky/butterfly/butterfly-mother.webp",
  "sky-butterfly-olderBrother": "/assets/characters/sky/butterfly/butterfly-older-brother.webp",
  "sky-butterfly-olderSister": "/assets/characters/sky/butterfly/butterfly-older-sister.webp",
  "sky-butterfly-youngerBrother": "/assets/characters/sky/butterfly/butterfly-younger-brother.webp",
  "sky-butterfly-youngerSister": "/assets/characters/sky/butterfly/butterfly-younger-sister.webp",
  "sky-butterfly-baby": "/assets/characters/sky/butterfly/butterfly-baby.webp",
  "sky-bee-grandpa": "/assets/characters/sky/bee/bee-grandpa.webp",
  "sky-bee-grandma": "/assets/characters/sky/bee/bee-grandma.webp",
  "sky-bee-dad": "/assets/characters/sky/bee/bee-father.webp",
  "sky-bee-mom": "/assets/characters/sky/bee/bee-mother.webp",
  "sky-bee-olderBrother": "/assets/characters/sky/bee/bee-older-brother.webp",
  "sky-bee-olderSister": "/assets/characters/sky/bee/bee-older-sister.webp",
  "sky-bee-youngerBrother": "/assets/characters/sky/bee/bee-younger-brother.webp",
  "sky-bee-youngerSister": "/assets/characters/sky/bee/bee-younger-sister.webp",
  "sky-bee-baby": "/assets/characters/sky/bee/bee-baby.webp",
  "sky-ladybug-grandpa": "/assets/characters/sky/ladybug/ladybug-grandpa.webp",
  "sky-ladybug-grandma": "/assets/characters/sky/ladybug/ladybug-grandma.webp",
  "sky-ladybug-dad": "/assets/characters/sky/ladybug/ladybug-father.webp",
  "sky-ladybug-mom": "/assets/characters/sky/ladybug/ladybug-mother.webp",
  "sky-ladybug-olderBrother": "/assets/characters/sky/ladybug/ladybug-older-brother.webp",
  "sky-ladybug-olderSister": "/assets/characters/sky/ladybug/ladybug-older-sister.webp",
  "sky-ladybug-youngerBrother": "/assets/characters/sky/ladybug/ladybug-younger-brother.webp",
  "sky-ladybug-youngerSister": "/assets/characters/sky/ladybug/ladybug-younger-sister.webp",
  "sky-ladybug-baby": "/assets/characters/sky/ladybug/ladybug-baby.webp",
  "sky-dragonfly-grandpa": "/assets/characters/sky/dragonfly/dragonfly-grandpa.webp",
  "sky-dragonfly-grandma": "/assets/characters/sky/dragonfly/dragonfly-grandma.webp",
  "sky-dragonfly-dad": "/assets/characters/sky/dragonfly/dragonfly-father.webp",
  "sky-dragonfly-mom": "/assets/characters/sky/dragonfly/dragonfly-mother.webp",
  "sky-dragonfly-olderBrother": "/assets/characters/sky/dragonfly/dragonfly-older-brother.webp",
  "sky-dragonfly-olderSister": "/assets/characters/sky/dragonfly/dragonfly-older-sister.webp",
  "sky-dragonfly-youngerBrother": "/assets/characters/sky/dragonfly/dragonfly-younger-brother.webp",
  "sky-dragonfly-youngerSister": "/assets/characters/sky/dragonfly/dragonfly-younger-sister.webp",
  "sky-dragonfly-baby": "/assets/characters/sky/dragonfly/dragonfly-baby.webp",
  "sky-firefly-grandpa": "/assets/characters/sky/firefly/firefly-grandpa.webp",
  "sky-firefly-grandma": "/assets/characters/sky/firefly/firefly-grandma.webp",
  "sky-firefly-dad": "/assets/characters/sky/firefly/firefly-father.webp",
  "sky-firefly-mom": "/assets/characters/sky/firefly/firefly-mother.webp",
  "sky-firefly-olderBrother": "/assets/characters/sky/firefly/firefly-older-brother.webp",
  "sky-firefly-olderSister": "/assets/characters/sky/firefly/firefly-older-sister.webp",
  "sky-firefly-youngerBrother": "/assets/characters/sky/firefly/firefly-younger-brother.webp",
  "sky-firefly-youngerSister": "/assets/characters/sky/firefly/firefly-younger-sister.webp",
  "sky-firefly-baby": "/assets/characters/sky/firefly/firefly-baby.webp",
  "sky-moth-grandpa": "/assets/characters/sky/moth/moth-grandpa.webp",
  "sky-moth-grandma": "/assets/characters/sky/moth/moth-grandma.webp",
  "sky-moth-dad": "/assets/characters/sky/moth/moth-father.webp",
  "sky-moth-mom": "/assets/characters/sky/moth/moth-mother.webp",
  "sky-moth-olderBrother": "/assets/characters/sky/moth/moth-older-brother.webp",
  "sky-moth-olderSister": "/assets/characters/sky/moth/moth-older-sister.webp",
  "sky-moth-youngerBrother": "/assets/characters/sky/moth/moth-younger-brother.webp",
  "sky-moth-youngerSister": "/assets/characters/sky/moth/moth-younger-sister.webp",
  "sky-moth-baby": "/assets/characters/sky/moth/moth-baby.webp",
  "sky-cicada-grandpa": "/assets/characters/sky/cicada/cicada-grandpa.webp",
  "sky-cicada-grandma": "/assets/characters/sky/cicada/cicada-grandma.webp",
  "sky-cicada-dad": "/assets/characters/sky/cicada/cicada-father.webp",
  "sky-cicada-mom": "/assets/characters/sky/cicada/cicada-mother.webp",
  "sky-cicada-olderBrother": "/assets/characters/sky/cicada/cicada-older-brother.webp",
  "sky-cicada-olderSister": "/assets/characters/sky/cicada/cicada-older-sister.webp",
  "sky-cicada-youngerBrother": "/assets/characters/sky/cicada/cicada-younger-brother.webp",
  "sky-cicada-youngerSister": "/assets/characters/sky/cicada/cicada-younger-sister.webp",
  "sky-cicada-baby": "/assets/characters/sky/cicada/cicada-baby.webp",
};

const CREATURE_SPECIES: CreatureSpecies[] = [
  { id: "cat", realmId: "land", name: "貓", icon: "🐱" },
  { id: "dog", realmId: "land", name: "狗", icon: "🐶" },
  { id: "rabbit", realmId: "land", name: "兔", icon: "🐰" },
  { id: "bear", realmId: "land", name: "熊", icon: "🐻" },
  { id: "deer", realmId: "land", name: "鹿", icon: "🦌" },
  { id: "fox", realmId: "land", name: "狐狸", icon: "🦊" },
  { id: "squirrel", realmId: "land", name: "松鼠", icon: "🐿️" },
  { id: "panda", realmId: "land", name: "貓熊", icon: "🐼" },
  { id: "tiger", realmId: "land", name: "老虎", icon: "🐯" },
  { id: "lion", realmId: "land", name: "獅子", icon: "🦁" },
  { id: "elephant", realmId: "land", name: "大象", icon: "🐘" },
  { id: "koala", realmId: "land", name: "無尾熊", icon: "🐨" },
  { id: "monkey", realmId: "land", name: "猴子", icon: "🐵" },
  { id: "hedgehog", realmId: "land", name: "刺蝟", icon: "🦔" },
  { id: "horse", realmId: "land", name: "馬", icon: "🐴" },
  { id: "dolphin", realmId: "sea", name: "海豚", icon: "🐬" },
  { id: "whale", realmId: "sea", name: "鯨魚", icon: "🐋" },
  { id: "seal", realmId: "sea", name: "海豹", icon: "🦭" },
  { id: "turtle", realmId: "sea", name: "海龜", icon: "🐢" },
  { id: "octopus", realmId: "sea", name: "章魚", icon: "🐙" },
  { id: "squid", realmId: "sea", name: "魷魚", icon: "🦑" },
  { id: "crab", realmId: "sea", name: "螃蟹", icon: "🦀" },
  { id: "shrimp", realmId: "sea", name: "蝦", icon: "🦐" },
  { id: "fish", realmId: "sea", name: "小魚", icon: "🐟" },
  { id: "tropicalFish", realmId: "sea", name: "彩魚", icon: "🐠" },
  { id: "blowfish", realmId: "sea", name: "河豚", icon: "🐡" },
  { id: "jellyfish", realmId: "sea", name: "水母", icon: "🪼" },
  { id: "starfish", realmId: "sea", name: "海星", icon: "⭐" },
  { id: "seahorse", realmId: "sea", name: "海馬", icon: "🐴" },
  { id: "clam", realmId: "sea", name: "貝殼", icon: "🐚" },
  { id: "bird", realmId: "sky", name: "小鳥", icon: "🐦" },
  { id: "eagle", realmId: "sky", name: "老鷹", icon: "🦅" },
  { id: "owl", realmId: "sky", name: "貓頭鷹", icon: "🦉" },
  { id: "duck", realmId: "sky", name: "鴨", icon: "🦆" },
  { id: "swan", realmId: "sky", name: "天鵝", icon: "🦢" },
  { id: "flamingo", realmId: "sky", name: "火鶴", icon: "🦩" },
  { id: "penguin", realmId: "sky", name: "企鵝", icon: "🐧" },
  { id: "bat", realmId: "sky", name: "蝙蝠", icon: "🦇" },
  { id: "butterfly", realmId: "sky", name: "蝴蝶", icon: "🦋" },
  { id: "bee", realmId: "sky", name: "蜜蜂", icon: "🐝" },
  { id: "ladybug", realmId: "sky", name: "瓢蟲", icon: "🐞" },
  { id: "dragonfly", realmId: "sky", name: "蜻蜓", icon: "✨" },
  { id: "firefly", realmId: "sky", name: "螢火蟲", icon: "✨" },
  { id: "moth", realmId: "sky", name: "飛蛾", icon: "🦋" },
  { id: "cicada", realmId: "sky", name: "蟬", icon: "🪲" },
  ...SPACE_CREATURE_SPECIES,
];

const COLLECTIBLE_CHARACTERS: CollectibleCharacter[] = CREATURE_SPECIES.flatMap((species) =>
  FAMILY_ROLES.map((role) => {
    const characterId = `${species.realmId}-${species.id}-${role.id}`;
    return {
      ...species,
      characterId,
      familyRoleId: role.id,
      familyRoleLabel: role.label,
      familyRoleShortLabel: role.shortLabel,
      imageSrc: COLLECTION_CHARACTER_IMAGE_SRC[characterId],
    };
  }),
);

const COLLECTIBLE_BY_ID = new Map(COLLECTIBLE_CHARACTERS.map((character) => [character.characterId, character]));

const GUIDE_TEXT = {
  homeWelcome: "你好呀，歡迎來到認字練功房。請按下面紅色的大按鈕，我們來學認字吧。",
  homeNext: "先聽字，再找字，最後看圖片和句子。",
  lessonStep: "我們一步一步來。",
  toStageTwo: "第一階段完成了。請按下面紅色的大按鈕，進入第二階段的練習。",
  findComplete: "好棒啊，你都找到了。",
  toStageThree: "請按下面紅色的大按鈕，進入第三階段的練習。",
  toStageFour: "句子都聽完了。請按下面紅色的大按鈕，進入第四階段的練習。",
  stageAdvance: "太棒了，我們繼續練功。",
  blockFind: "找找看這一課學的字在哪裡。看到這一課學的字，就點它。",
  findMiss: "這個不是這一課學的字喔，再找找看。",
  blockPicture: "點發光的圖，聽我念一句話。你也要跟著念喔。",
  rewardReady: "好棒，你都念完了。請按紅色大按鈕，領取獎勵。",
  rewardWon: "太棒了！你拿到金幣和星星了。要下一課，請按紅色按鈕。要回首頁休息，請按白色按鈕。",
} as const;

const PAGE_GUIDE_TEXT: Record<AppPage, string> = {
  practice: GUIDE_TEXT.homeWelcome,
  catalog: "這裡是漢字總覽。你可以找找看已經解鎖的字，點進去重新練習。",
  records: "這裡是學習記錄。你可以看看自己有多少金幣、星星和完成的課。",
  gacha: "這裡是轉蛋。請按紅色大按鈕，用十個金幣抽一個角色。",
  collection: "這裡是角色收藏。先選動物區塊，再點下面的角色，可以加愛心，也可以看角色互動。",
  settings: "這裡是設定。之後可以調整聲音和資料。",
};

const SMALL_ZH_NUMBERS = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十"];
const DISTRACTOR_ZHUYIN: Record<string, string> = {
  小: "ㄒㄧㄠˇ",
  山: "ㄕㄢ",
  口: "ㄎㄡˇ",
  手: "ㄕㄡˇ",
  上: "ㄕㄤˋ",
  下: "ㄒㄧㄚˋ",
  水: "ㄕㄨㄟˇ",
  火: "ㄏㄨㄛˇ",
};

const CHARACTER_INTERACTION_TOPICS = {
  foods: ["小飯糰", "甜甜的水果", "熱熱的湯", "香香的麵包", "脆脆的餅乾", "溫溫的豆漿"],
  games: ["躲貓貓", "拍拍手", "排積木", "找影子", "轉圈圈", "猜聲音"],
  places: ["草地", "海邊", "雲朵旁邊", "月亮小屋", "花園", "小山坡"],
  treasures: ["小鈴鐺", "亮亮星星", "彩色石頭", "小小葉子", "貝殼", "圓圓扣子"],
  moods: ["開心地跳一下", "害羞地笑一下", "輕輕揮揮手", "把眼睛睜得大大的", "慢慢轉一圈", "偷偷比一個愛心"],
} as const;

const CHARACTER_INTERACTION_TEMPLATES: Array<{
  icon: string;
  label: string;
  message: (character: CollectibleCharacter, heart: number) => string;
}> = [
  {
    icon: "👋",
    label: "打招呼",
    message: (character) => `你好呀，我是${character.name}${character.familyRoleLabel}。很高興見到你。`,
  },
  {
    icon: "💬",
    label: "聊聊天",
    message: (character) => `我今天想跟你聊聊天。你最喜歡${character.name}的哪一個地方呢？`,
  },
  {
    icon: "🍪",
    label: "分享點心",
    message: (character) => `我想分享${seededPick(CHARACTER_INTERACTION_TOPICS.foods, characterSeed(character, 3))}。我們一起慢慢吃。`,
  },
  {
    icon: "🎲",
    label: "一起玩",
    message: (character) => `我想玩${seededPick(CHARACTER_INTERACTION_TOPICS.games, characterSeed(character, 4))}。你先來，還是我先來？`,
  },
  {
    icon: "🧺",
    label: "出門走走",
    message: (character) => `我想帶你去${seededPick(CHARACTER_INTERACTION_TOPICS.places, characterSeed(character, 5))}走走。那裡一定很好玩。`,
  },
  {
    icon: "🎁",
    label: "小禮物",
    message: (character) => `我把${seededPick(CHARACTER_INTERACTION_TOPICS.treasures, characterSeed(character, 6))}送給你。這是我們的小祕密。`,
  },
  {
    icon: "🎵",
    label: "唱一唱",
    message: (character) => `我想唱一首${character.name}的小歌。啦啦啦，今天我們又更好了。`,
  },
  {
    icon: "🌟",
    label: "誇獎你",
    message: () => "你今天有認真練習，我有看到喔。慢慢來，也很厲害。",
  },
  {
    icon: "🎭",
    label: "做表情",
    message: (character) => `${character.name}${character.familyRoleLabel}${seededPick(CHARACTER_INTERACTION_TOPICS.moods, characterSeed(character, 9))}，想逗你笑。`,
  },
  {
    icon: "💌",
    label: "特別約定",
    message: (character) => `等你下次再來，我還會在這裡等你。${character.name}${character.familyRoleLabel}跟你約好了。`,
  },
];

function characterInteractions(character: CollectibleCharacter): CharacterInteraction[] {
  return CHARACTER_INTERACTION_TEMPLATES.slice(0, 10).map((template, index) => {
    const heart = index + 1;
    return {
      heart,
      icon: template.icon,
      label: template.label,
      message: template.message(character, heart),
    };
  });
}

function lessonChars(lesson: Lesson): string[] {
  return lesson.newChars;
}

function charactersForRealm(realmId: RealmId): CollectibleCharacter[] {
  return COLLECTIBLE_CHARACTERS.filter((character) => character.realmId === realmId);
}

function ownedCount(ownedCharacters: Record<string, number>, characterId: string): number {
  return Math.max(0, Math.floor(ownedCharacters[characterId] ?? 0));
}

function realmOwnedCount(realmId: RealmId, ownedCharacters: Record<string, number>): number {
  return charactersForRealm(realmId).filter((character) => ownedCount(ownedCharacters, character.characterId) > 0).length;
}

function realmTotalCount(realmId: RealmId): number {
  return charactersForRealm(realmId).length;
}

function realmColor(realmId: RealmId): string {
  return CREATURE_REALMS.find((realm) => realm.id === realmId)?.color ?? CREATURE_REALMS[0].color;
}

function realmComplete(realmId: RealmId, ownedCharacters: Record<string, number>): boolean {
  return realmOwnedCount(realmId, ownedCharacters) >= realmTotalCount(realmId);
}

function realmUnlocked(realmId: RealmId, ownedCharacters: Record<string, number>): boolean {
  const index = CREATURE_REALMS.findIndex((realm) => realm.id === realmId);
  if (index <= 0) return true;
  return CREATURE_REALMS.slice(0, index).every((realm) => realmComplete(realm.id, ownedCharacters));
}

function activeGachaRealm(ownedCharacters: Record<string, number>): RealmId {
  return CREATURE_REALMS.find((realm) => realmUnlocked(realm.id, ownedCharacters) && !realmComplete(realm.id, ownedCharacters))?.id ?? "space";
}

function realmGuideText(realmId: RealmId, ownedCharacters: Record<string, number>): string {
  const realmIndex = CREATURE_REALMS.findIndex((candidate) => candidate.id === realmId);
  const realm = CREATURE_REALMS[realmIndex] ?? CREATURE_REALMS[0];
  if (realmUnlocked(realm.id, ownedCharacters)) return `這裡是${realm.label}。請點下面已經收集到的角色。`;
  const previousRealm = CREATURE_REALMS[Math.max(0, realmIndex - 1)];
  return `${realm.label}還沒解鎖。${previousRealm.label}都收集完畢，才會解鎖。`;
}

function drawCharacter(realmId: RealmId, ownedCharacters: Record<string, number>, duplicateGachaStreak: number): GachaDrawResult {
  const pool = charactersForRealm(realmId);
  const missing = pool.filter((character) => ownedCount(ownedCharacters, character.characterId) === 0);
  const guaranteedNew = duplicateGachaStreak >= 5 && missing.length > 0;
  const source = guaranteedNew ? missing : pool;
  const character = source[Math.floor(Math.random() * source.length)] ?? pool[0];
  return {
    character,
    guaranteedNew,
    isNew: ownedCount(ownedCharacters, character.characterId) === 0,
  };
}

function sanitizeOwnedCharacters(value: unknown): Record<string, number> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.entries(value as Record<string, unknown>).reduce<Record<string, number>>((result, [id, count]) => {
    const numericCount = Number(count);
    if (COLLECTIBLE_BY_ID.has(id) && Number.isFinite(numericCount) && numericCount > 0) {
      result[id] = Math.floor(numericCount);
    }
    return result;
  }, {});
}

function sanitizeCharacterHearts(value: unknown): Record<string, number> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.entries(value as Record<string, unknown>).reduce<Record<string, number>>((result, [id, count]) => {
    const numericCount = Number(count);
    if (COLLECTIBLE_BY_ID.has(id) && Number.isFinite(numericCount) && numericCount > 0) {
      result[id] = Math.min(10, Math.floor(numericCount));
    }
    return result;
  }, {});
}

function sanitizeDailyRecords(value: unknown): Record<string, DailyRecord> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.entries(value as Record<string, unknown>).reduce<Record<string, DailyRecord>>((result, [date, entry]) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !entry || typeof entry !== "object" || Array.isArray(entry)) return result;
    const rawRecord = entry as Partial<DailyRecord>;
    const coinsEarned = Math.max(0, Math.floor(Number(rawRecord.coinsEarned) || 0));
    const starsEarned = Math.max(0, Math.floor(Number(rawRecord.starsEarned) || 0));
    const lessonOrders = Array.isArray(rawRecord.lessonOrders)
      ? [...new Set(rawRecord.lessonOrders.filter((order): order is number => Number.isInteger(order) && order > 0))].sort(
          (a, b) => a - b,
        )
      : [];
    if (coinsEarned > 0 || starsEarned > 0 || lessonOrders.length > 0) {
      result[date] = { date, coinsEarned, starsEarned, lessonOrders };
    }
    return result;
  }, {});
}

function heartCount(characterHearts: Record<string, number>, characterId: string): number {
  return Math.min(10, Math.max(0, Math.floor(characterHearts[characterId] ?? 0)));
}

function sanitizeSeenCharacterInteractions(value: unknown): Record<string, number[]> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.entries(value as Record<string, unknown>).reduce<Record<string, number[]>>((result, [id, indexes]) => {
    if (!COLLECTIBLE_BY_ID.has(id) || !Array.isArray(indexes)) return result;
    const seen = [...new Set(indexes.filter((index): index is number => Number.isInteger(index) && index >= 0 && index < 10))];
    if (seen.length > 0) result[id] = seen;
    return result;
  }, {});
}

function characterCollectionIndex(characterId: string): number {
  return Math.max(0, COLLECTIBLE_CHARACTERS.findIndex((character) => character.characterId === characterId));
}

function seededPick<T>(items: readonly T[], seed: number): T {
  return items[((seed % items.length) + items.length) % items.length];
}

function characterSeed(character: CollectibleCharacter, salt: number): number {
  return characterCollectionIndex(character.characterId) * 997 + FAMILY_ROLES.findIndex((role) => role.id === character.familyRoleId) * 131 + salt * 53;
}

function characterMood(hearts: number): string {
  if (hearts >= 10) return "😍";
  if (hearts >= 7) return "😄";
  if (hearts >= 4) return "🙂";
  if (hearts >= 2) return "😊";
  if (hearts >= 1) return "😐";
  return "🙂";
}

function lessonLabel(lesson: Lesson): string {
  return lesson.newChars.join("");
}

function reviewNumberLabel(reviewNumber: number): string {
  return String(reviewNumber).padStart(2, "0");
}

function reviewLessonLabel(review: ReviewLesson): string {
  return `複習${reviewNumberLabel(review.reviewNumber)}`;
}

function reviewLessonAsPracticeUnit(review: ReviewLesson): PracticeUnit {
  return {
    id: review.id,
    order: review.afterLessonOrder,
    newChars: [],
    zhuyin: {},
    title: review.title || reviewLessonLabel(review),
    requiredRounds: review.requiredRounds,
    sentences: review.sentences,
    sentenceGames: review.sentenceGames,
    reviewNumber: review.reviewNumber,
    targetLessonRange: review.targetLessonRange,
  };
}

function practiceSequence(lessons: Lesson[], reviewLessons: ReviewLesson[]): PracticeSequenceEntry[] {
  const reviewsByAfterOrder = new Map<number, ReviewLesson[]>();
  for (const review of reviewLessons) {
    const reviews = reviewsByAfterOrder.get(review.afterLessonOrder) ?? [];
    reviews.push(review);
    reviewsByAfterOrder.set(review.afterLessonOrder, reviews);
  }
  return lessons.flatMap((lesson) => [
    { kind: "lesson" as const, id: lesson.id, lesson },
    ...(reviewsByAfterOrder.get(lesson.order) ?? [])
      .sort((a, b) => a.reviewNumber - b.reviewNumber)
      .map((review) => ({ kind: "review" as const, id: review.id, review })),
  ]);
}

function expectedReviewNumbersAfterLesson(order: number): number[] {
  if (order < 45 || order > 600 || (order - 45) % 15 !== 0) return [];
  const firstReviewNumber = ((order - 45) / 15) * 2 + 1;
  return [firstReviewNumber, firstReviewNumber + 1];
}

function homePracticeEntries(entries: PracticeSequenceEntry[]): HomePracticeEntry[] {
  const reviewsBySlot = new Map<string, Extract<PracticeSequenceEntry, { kind: "review" }>>();
  for (const entry of entries) {
    if (entry.kind === "review") {
      reviewsBySlot.set(`${entry.review.afterLessonOrder}:${entry.review.reviewNumber}`, entry);
    }
  }

  const insertedReviewIds = new Set<string>();
  const homeEntries: HomePracticeEntry[] = [];
  for (const entry of entries) {
    if (entry.kind === "review") {
      if (!insertedReviewIds.has(entry.id)) homeEntries.push(entry);
      continue;
    }

    homeEntries.push(entry);
    for (const reviewNumber of expectedReviewNumbersAfterLesson(entry.lesson.order)) {
      const reviewEntry = reviewsBySlot.get(`${entry.lesson.order}:${reviewNumber}`);
      if (reviewEntry) {
        homeEntries.push(reviewEntry);
        insertedReviewIds.add(reviewEntry.id);
      } else {
        homeEntries.push({
          kind: "review-placeholder",
          id: `review-placeholder-${String(reviewNumber).padStart(3, "0")}`,
          afterLessonOrder: entry.lesson.order,
          reviewNumber,
        });
      }
    }
  }
  return homeEntries;
}

function practiceEntryLabel(entry: PracticeSequenceEntry): string {
  return entry.kind === "lesson" ? lessonLabel(entry.lesson) : reviewLessonLabel(entry.review);
}

function practiceEntryBadge(entry: PracticeSequenceEntry): string {
  return entry.kind === "lesson" ? `第 ${entry.lesson.order} 課` : `第 ${entry.review.afterLessonOrder} 課後`;
}

function homePracticeEntryLabel(entry: HomePracticeEntry): string {
  if (entry.kind === "review-placeholder") return `複習${reviewNumberLabel(entry.reviewNumber)}`;
  return practiceEntryLabel(entry);
}

function homePracticeEntryBadge(entry: HomePracticeEntry): string {
  if (entry.kind === "review-placeholder") return `第 ${entry.afterLessonOrder} 課後`;
  return practiceEntryBadge(entry);
}

function practiceEntryComplete(entry: PracticeSequenceEntry, completedOrders: Set<number>, completedReviewIds: Set<string>): boolean {
  return entry.kind === "lesson" ? completedOrders.has(entry.lesson.order) : completedReviewIds.has(entry.review.id);
}

function practiceEntryLocked(entry: PracticeSequenceEntry, unlockOrder: number): boolean {
  return entry.kind === "lesson" ? entry.lesson.order > unlockOrder : entry.review.afterLessonOrder > unlockOrder;
}

function nextPracticeEntry(entries: PracticeSequenceEntry[], completedOrders: Set<number>, completedReviewIds: Set<string>): PracticeSequenceEntry {
  return entries.find((entry) => !practiceEntryComplete(entry, completedOrders, completedReviewIds)) ?? entries[entries.length - 1];
}

function smallZhNumber(value: number): string {
  return SMALL_ZH_NUMBERS[value] ?? String(value);
}

function stageLabel(stage: number): string {
  return `第${smallZhNumber(stage)}階段`;
}

function scrollActiveLessonWorkIntoView(
  target: HTMLElement,
  options: { align?: "center" | "top"; extraBottomInset?: number } = {},
) {
  const header = document.querySelector<HTMLElement>(".app-header");
  const playbackBar = document.querySelector<HTMLElement>(".floating-playback-bar");
  const headerHeight = header?.getBoundingClientRect().height ?? 0;
  const playbackHeight = playbackBar?.getBoundingClientRect().height ?? 0;
  const topInset = headerHeight + 14;
  const bottomInset = playbackHeight + 34 + (options.extraBottomInset ?? 0);
  const availableHeight = Math.max(180, window.innerHeight - topInset - bottomInset);
  const rect = target.getBoundingClientRect();
  const targetTop = window.scrollY + rect.top;
  const centerOffset = options.align === "top" ? 0 : rect.height < availableHeight ? (availableHeight - rect.height) / 2 : 0;
  const scrollTop = Math.max(0, targetTop - topInset - centerOffset);
  window.scrollTo({ top: scrollTop, behavior: "smooth" });
}

function lessonIntroText(lesson: Lesson): string {
  const charCount = lesson.newChars.length;
  if (charCount === 1) return `第${smallZhNumber(lesson.order)}課，我們要學一個很重要的字，就在下面喔。`;
  return `第${smallZhNumber(lesson.order)}課，我們要學${smallZhNumber(charCount)}個很重要的字，都在下面喔。${GUIDE_TEXT.lessonStep}`;
}

function hearPromptText(lesson: Lesson): string {
  if (lesson.newChars.length === 1) {
    return "請按那個大大發光的紅色字，按下去聽它的聲音。聽見聲音，你就做對了。要記住這個字和它的聲音喔。";
  }
  return "請按那些大大發光的紅色字，按下去聽它們的聲音。聽見聲音，你就做對了。要記住每個字和它的聲音喔。";
}

function lessonCharEntries(lesson: Lesson): LessonCharEntry[] {
  return lesson.newChars.map((char, index) => ({ lesson, char, index }));
}

function flattenLessonChars(lessons: Lesson[]): LessonCharEntry[] {
  return lessons.flatMap(lessonCharEntries);
}

function catalogGroupForSlot(slotNumber: number): RainbowGroup {
  return RAINBOW_GROUPS.find((group) => slotNumber >= group.start && slotNumber <= group.end) ?? RAINBOW_GROUPS[0];
}

function catalogSlotsFromEntries(entries: LessonCharEntry[]): CatalogSlot[] {
  const entriesBySlot = new Map<number, LessonCharEntry>();
  entries.forEach((entry, index) => entriesBySlot.set(index + 1, entry));

  return Array.from({ length: 600 }, (_, index) => {
    const slotNumber = index + 1;
    return {
      slotNumber,
      group: catalogGroupForSlot(slotNumber),
      entry: entriesBySlot.get(slotNumber) ?? null,
    };
  });
}

function reviewCatalogSlots(reviewLessons: ReviewLesson[]): ReviewCatalogSlot[] {
  const reviewsByNumber = new Map(reviewLessons.map((review) => [review.reviewNumber, review]));
  return Array.from({ length: REVIEW_CATALOG_SLOT_COUNT }, (_, index) => {
    const reviewNumber = index + 1;
    return {
      reviewNumber,
      review: reviewsByNumber.get(reviewNumber) ?? null,
    };
  });
}

function reviewSlotId(reviewNumber: number): string {
  return `R${String(reviewNumber).padStart(3, "0")}`;
}

function assetUrl(src: string): string {
  if (/^(https?:|data:|blob:)/.test(src)) return src;
  const base = import.meta.env.BASE_URL;
  if (src.startsWith("/")) return `${base}${src.slice(1)}`;
  return `${base}${src}`;
}

const audioCache = new Map<string, HTMLAudioElement>();
const imageCache = new Map<string, HTMLImageElement>();
let activeAudio: HTMLAudioElement | null = null;
let activeAudioFrame = 0;
let activeAudioTick: (() => void) | null = null;
let activeAudioFinish: ((kind: "ended" | "error") => void) | null = null;
let activeTtsFinish: (() => void) | null = null;
let ttsPausedByApp = false;
let playbackPausedByPageVisibility = false;
let toneAudioContext: AudioContext | null = null;
let recordingDingAudioUrl: string | null = null;
let primedRecordingDingAudio: HTMLAudioElement | null = null;
const playbackListeners = new Set<(state: PlaybackStatus) => void>();
const PROGRESS_STORAGE_KEY = "character-recognition-dojo-progress-v1";
const CLOUD_PROGRESS_SETTINGS_KEY = "character-recognition-dojo-cloud-settings-v1";
const AUDIO_PLAY_START_TIMEOUT_MS = 3200;
const CHAR_TAP_PLAYBACK_TIMEOUT_MS = 5200;
const LESSON_PRELOAD_SENTENCE_DELAY_MS = 240;
const LESSON_PRELOAD_IMAGE_DELAY_MS = 900;
const LESSON_PRELOAD_GAME_DELAY_MS = 1600;
const LESSON_PRELOAD_STEP_MS = 180;

function todayKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatRecordDate(date: string): string {
  const [, month, day] = date.split("-");
  return `${Number(month)}月${Number(day)}日`;
}

function sortedDailyRecords(records: Record<string, DailyRecord>): DailyRecord[] {
  return Object.values(records).sort((a, b) => b.date.localeCompare(a.date));
}

function currentStreakDays(records: Record<string, DailyRecord>, completedOrders: Set<number>): number {
  if (completedOrders.size === 0) return 0;
  const activeDates = new Set(
    Object.values(records)
      .filter((record) => record.lessonOrders.length > 0 || record.coinsEarned > 0 || record.starsEarned > 0)
      .map((record) => record.date),
  );
  if (activeDates.size === 0) return 1;

  let cursor = new Date();
  if (!activeDates.has(todayKeyFromDate(cursor))) cursor.setDate(cursor.getDate() - 1);

  let streak = 0;
  while (activeDates.has(todayKeyFromDate(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function todayKeyFromDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function loadStoredProgress(): StoredProgress | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return null;
    return normalizeStoredProgress(JSON.parse(raw) as Partial<StoredProgress>);
  } catch {
    return null;
  }
}

function normalizeStoredProgress(parsed: Partial<StoredProgress> | null | undefined): StoredProgress | null {
  if (!parsed || parsed.version !== 1) return null;
  const completedOrders = Array.isArray(parsed.completedOrders)
    ? parsed.completedOrders.filter((order): order is number => Number.isInteger(order))
    : [];
  const completedReviewIds = Array.isArray(parsed.completedReviewIds)
    ? parsed.completedReviewIds.filter((id): id is string => /^R\d{3}$/.test(String(id)))
    : [];
  const coins = Number.isFinite(parsed.coins) ? Number(parsed.coins) : 120;
  const stars = Number.isFinite(parsed.stars) ? Number(parsed.stars) : 36;
  const estimatedCoinsEarned = Math.max(coins, (completedOrders.length + completedReviewIds.length) * 30);
  const estimatedStarsEarned = Math.max(stars, (completedOrders.length + completedReviewIds.length) * 12);
  return {
    version: 1,
    coins,
    stars,
    totalCoinsEarned: Number.isFinite(parsed.totalCoinsEarned)
      ? Math.max(coins, Number(parsed.totalCoinsEarned))
      : estimatedCoinsEarned,
    totalStarsEarned: Number.isFinite(parsed.totalStarsEarned)
      ? Math.max(stars, Number(parsed.totalStarsEarned))
      : estimatedStarsEarned,
    dailyRecords: sanitizeDailyRecords(parsed.dailyRecords),
    duplicateGachaStreak: Number.isFinite(parsed.duplicateGachaStreak)
      ? Math.max(0, Math.floor(Number(parsed.duplicateGachaStreak)))
      : 0,
    selectedOrder: Number.isInteger(parsed.selectedOrder) ? Number(parsed.selectedOrder) : 1,
    completedOrders,
    completedReviewIds,
    ownedCharacters: sanitizeOwnedCharacters(parsed.ownedCharacters),
    characterHearts: sanitizeCharacterHearts(parsed.characterHearts),
    seenCharacterInteractions: sanitizeSeenCharacterInteractions(parsed.seenCharacterInteractions),
    lessonSessions: sanitizeLessonSessions(parsed.lessonSessions),
  };
}

function sanitizeLessonSessions(
  sessions: Record<string, CloudLessonSessionSnapshot> | undefined,
): Record<string, CloudLessonSessionSnapshot> {
  if (!sessions || typeof sessions !== "object") return {};
  return Object.fromEntries(
    Object.entries(sessions)
      .filter(([lessonId]) => /^[LR]\d{3}$/.test(lessonId))
      .map(([lessonId, session]) => [
        lessonId,
        {
          activeStage: clampInteger(session.activeStage, 1, 4, 1),
          heardChars: Array.isArray(session.heardChars) ? uniqueChars(session.heardChars.filter((char) => Array.from(String(char)).length === 1)) : [],
          findUnlocked: session.findUnlocked === true,
          practiceDoneCount: clampInteger(session.practiceDoneCount, 0, 99, 0),
          gameDoneCount: clampInteger(session.gameDoneCount, 0, 99, 0),
          pictureCurrentIndex: clampInteger(session.pictureCurrentIndex, 0, 99, 0),
          pictureCompletedSentenceIds: Array.isArray(session.pictureCompletedSentenceIds)
            ? session.pictureCompletedSentenceIds.filter((id) => typeof id === "string")
            : [],
        },
      ]),
  );
}

function clampInteger(value: unknown, min: number, max: number, fallback: number): number {
  if (!Number.isInteger(value)) return fallback;
  return Math.min(max, Math.max(min, Number(value)));
}

function lessonSessionEquals(a: CloudLessonSessionSnapshot, b: CloudLessonSessionSnapshot): boolean {
  return (
    a.activeStage === b.activeStage &&
    a.findUnlocked === b.findUnlocked &&
    a.practiceDoneCount === b.practiceDoneCount &&
    a.gameDoneCount === b.gameDoneCount &&
    a.pictureCurrentIndex === b.pictureCurrentIndex &&
    arraysEqual(a.heardChars, b.heardChars) &&
    arraysEqual(a.pictureCompletedSentenceIds, b.pictureCompletedSentenceIds)
  );
}

function arraysEqual(a: string[], b: string[]): boolean {
  return a.length === b.length && a.every((value, index) => value === b[index]);
}

function saveStoredProgress(progress: StoredProgress) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Progress still works for the current session if storage is unavailable.
  }
}

function createAccountDeviceId(): string {
  const randomId =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  return `dev_${randomId.replace(/[^a-zA-Z0-9-]/g, "").slice(0, 28)}`;
}

function normalizeAccountDeviceLabel(value: string): string {
  const label = value.trim().slice(0, 24);
  return label || "目前這支手機";
}

function normalizeProfileLabel(value: string): string {
  const label = value.trim().slice(0, 24);
  if (label.includes(LEGACY_PRIVATE_PROFILE_LABEL)) return DEFAULT_PROFILE_LABELS[0];
  return label || DEFAULT_PROFILE_LABELS[0];
}

function loadCloudProgressSettings(): CloudProgressSettings {
  if (typeof window === "undefined") {
    return { accountDeviceId: createAccountDeviceId(), accountDeviceLabel: "這台裝置" };
  }
  try {
    const raw = window.localStorage.getItem(CLOUD_PROGRESS_SETTINGS_KEY);
    if (!raw) {
      return { accountDeviceId: createAccountDeviceId(), accountDeviceLabel: "這台裝置" };
    }
    const parsed = JSON.parse(raw) as Partial<CloudProgressSettings>;
    return {
      accountDeviceId:
        typeof parsed.accountDeviceId === "string" && parsed.accountDeviceId.startsWith("dev_")
          ? parsed.accountDeviceId
          : createAccountDeviceId(),
      accountDeviceLabel: normalizeAccountDeviceLabel(String(parsed.accountDeviceLabel ?? "這台裝置")),
    };
  } catch {
    return { accountDeviceId: createAccountDeviceId(), accountDeviceLabel: "這台裝置" };
  }
}

function saveCloudProgressSettings(settings: CloudProgressSettings) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CLOUD_PROGRESS_SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // The current session still keeps these settings in React state.
  }
}

function createStarterProgressSnapshot(selectedOrder = 1): StoredProgress {
  return {
    version: 1,
    coins: 120,
    stars: 36,
    totalCoinsEarned: 120,
    totalStarsEarned: 36,
    dailyRecords: {},
    duplicateGachaStreak: 0,
    selectedOrder,
    completedOrders: [],
    completedReviewIds: [],
    ownedCharacters: {},
    characterHearts: {},
    seenCharacterInteractions: {},
    lessonSessions: {},
  };
}

function App() {
  const initialProgressRef = useRef<StoredProgress | null>(null);
  if (initialProgressRef.current === null) initialProgressRef.current = loadStoredProgress();
  const initialCloudSettingsRef = useRef<CloudProgressSettings | null>(null);
  if (initialCloudSettingsRef.current === null) initialCloudSettingsRef.current = loadCloudProgressSettings();
  const initialProgress = initialProgressRef.current;
  const initialCloudSettings = initialCloudSettingsRef.current;
  const [page, setPage] = useState<AppPage>("practice");
  const [menuOpen, setMenuOpen] = useState(false);
  const [recordDetail, setRecordDetail] = useState<RecordDetailKind | null>(null);
  const [completedOrders, setCompletedOrders] = useState<Set<number>>(
    () => new Set(initialProgress?.completedOrders ?? []),
  );
  const [completedReviewIds, setCompletedReviewIds] = useState<Set<string>>(
    () => new Set(initialProgress?.completedReviewIds ?? []),
  );
  const [lessonOpen, setLessonOpen] = useState(false);
  const [certificate, setCertificate] = useState<"award" | "view" | null>(null);
  const [activeReviewId, setActiveReviewId] = useState<string | null>(null);
  const [completionNotice, setCompletionNotice] = useState("");
  const [startingOrder, setStartingOrder] = useState<number | null>(null);
  const [coins, setCoins] = useState(initialProgress?.coins ?? 120);
  const [stars, setStars] = useState(initialProgress?.stars ?? 36);
  const [totalCoinsEarned, setTotalCoinsEarned] = useState(initialProgress?.totalCoinsEarned ?? Math.max(120, completedOrders.size * 30));
  const [totalStarsEarned, setTotalStarsEarned] = useState(initialProgress?.totalStarsEarned ?? Math.max(36, completedOrders.size * 12));
  const [dailyRecords, setDailyRecords] = useState<Record<string, DailyRecord>>(
    () => initialProgress?.dailyRecords ?? {},
  );
  const [duplicateGachaStreak, setDuplicateGachaStreak] = useState(initialProgress?.duplicateGachaStreak ?? 0);
  const [ownedCharacters, setOwnedCharacters] = useState<Record<string, number>>(
    () => initialProgress?.ownedCharacters ?? {},
  );
  const [characterHearts, setCharacterHearts] = useState<Record<string, number>>(
    () => initialProgress?.characterHearts ?? {},
  );
  const [seenCharacterInteractions, setSeenCharacterInteractions] = useState<Record<string, number[]>>(
    () => initialProgress?.seenCharacterInteractions ?? {},
  );
  const [lessonSessions, setLessonSessions] = useState<Record<string, CloudLessonSessionSnapshot>>(
    () => initialProgress?.lessonSessions ?? {},
  );
  const [accountDeviceId] = useState(initialCloudSettings.accountDeviceId);
  const accountDeviceLabelRef = useRef(initialCloudSettings.accountDeviceLabel);
  const [accountUser, setAccountUser] = useState<CloudAccountUser | null>(null);
  const [accountAuthChecked, setAccountAuthChecked] = useState(false);
  const [accountDevices, setAccountDevices] = useState<CloudAccountDeviceRecord[]>([]);
  const [accountProfiles, setAccountProfiles] = useState<CloudProfileRecord[]>([]);
  const [activeProfileId, setActiveProfileId] = useState("");
  const [accountReadyForSave, setAccountReadyForSave] = useState(false);
  const skipNextAccountSaveRef = useRef(false);
  const [accountSyncStatus, setAccountSyncStatus] = useState<CloudSyncStatus>("idle");
  const [accountSyncMessage, setAccountSyncMessage] = useState("尚未登入帳號");
  const [freeBrowse, setFreeBrowse] = useState(false);
  const [lastGachaResult, setLastGachaResult] = useState<GachaDrawResult | null>(null);
  const [collectionFocus, setCollectionFocus] = useState<CollectionFocus>({ realmId: "land", characterId: null, nonce: 0 });
  const practiceEntries = useMemo(() => practiceSequence(curriculum.lessons, curriculum.reviewLessons ?? []), []);
  const currentPracticeEntry = nextPracticeEntry(practiceEntries, completedOrders, completedReviewIds);
  const courseComplete = (claimId?: string) =>
    curriculum.lessons.length === 600 && curriculum.reviewLessons?.length === 76 &&
    practiceEntries.length === 676 && practiceEntries.every(entry =>
      entry.id === claimId ||
      practiceEntryComplete(entry, completedOrders, completedReviewIds));
  const graduated = courseComplete();
  const currentPracticeIndex = Math.max(0, practiceEntries.findIndex((entry) => entry.id === currentPracticeEntry.id));
  const unlockedPracticeEntries = freeBrowse
    ? practiceEntries
    : practiceEntries.filter((entry, index) => index <= currentPracticeIndex || practiceEntryComplete(entry, completedOrders, completedReviewIds));
  const nextOrder = nextLockedLessonOrder(curriculum.lessons, completedOrders);
  const latestLessonOrder = curriculum.lessons[curriculum.lessons.length - 1]?.order ?? nextOrder;
  const unlockOrder = freeBrowse
    ? latestLessonOrder
    : Math.max(
        1,
        ...unlockedPracticeEntries
          .filter((entry): entry is Extract<PracticeSequenceEntry, { kind: "lesson" }> => entry.kind === "lesson")
          .map((entry) => entry.lesson.order),
      );
  const [selectedOrder, setSelectedOrder] = useState(initialProgress?.selectedOrder ?? nextOrder);
  const playbackState = usePlaybackState();
  const selectedLesson =
    curriculum.lessons.find((lesson) => lesson.order === selectedOrder) ?? curriculum.lessons[0];
  const activeReviewLesson = (curriculum.reviewLessons ?? []).find((review) => review.id === activeReviewId) ?? null;
  const activePracticeUnit = activeReviewLesson ? reviewLessonAsPracticeUnit(activeReviewLesson) : selectedLesson;
  const activePracticeEntry =
    practiceEntries.find((entry) =>
      activeReviewLesson
        ? entry.kind === "review" && entry.review.id === activeReviewLesson.id
        : entry.kind === "lesson" && entry.lesson.order === selectedLesson.order,
    ) ?? null;
  const activePracticeEntryIndex = activePracticeEntry ? practiceEntries.findIndex((entry) => entry.id === activePracticeEntry.id) : -1;
  const hasNextPracticeEntry = activePracticeEntryIndex >= 0 && activePracticeEntryIndex < practiceEntries.length - 1;
  const streakDays = currentStreakDays(dailyRecords, completedOrders);

  useEffect(() => {
    document.addEventListener("visibilitychange", handlePageAudibilityChange);
    window.addEventListener("focus", handlePageAudibilityChange);
    window.addEventListener("blur", handlePageAudibilityChange);
    handlePageAudibilityChange();
    return () => {
      document.removeEventListener("visibilitychange", handlePageAudibilityChange);
      window.removeEventListener("focus", handlePageAudibilityChange);
      window.removeEventListener("blur", handlePageAudibilityChange);
    };
  }, []);

  const progressSnapshot = useMemo<StoredProgress>(
    () => ({
      version: 1,
      coins,
      stars,
      totalCoinsEarned,
      totalStarsEarned,
      dailyRecords,
      duplicateGachaStreak,
      selectedOrder,
      completedOrders: [...completedOrders],
      completedReviewIds: [...completedReviewIds],
      ownedCharacters,
      characterHearts,
      seenCharacterInteractions,
      lessonSessions,
    }),
    [
      coins,
      stars,
      totalCoinsEarned,
      totalStarsEarned,
      dailyRecords,
      duplicateGachaStreak,
      selectedOrder,
      completedOrders,
      completedReviewIds,
      ownedCharacters,
      characterHearts,
      seenCharacterInteractions,
      lessonSessions,
    ],
  );
  const initialProfileSeedRef = useRef<StoredProgress | null>(null);
  if (initialProfileSeedRef.current === null) initialProfileSeedRef.current = progressSnapshot;

  useEffect(() => {
    if (certificate || (page === "practice" && lessonOpen)) return;
    speakGuide(PAGE_GUIDE_TEXT[page]);
  }, [page, lessonOpen, certificate]);

  useEffect(() => {
    saveCloudProgressSettings({
      accountDeviceId,
      accountDeviceLabel: accountDeviceLabelRef.current,
    });
  }, [accountDeviceId]);

  useEffect(() => {
    return subscribeCloudAccount((user) => {
      setAccountUser(user);
      setAccountAuthChecked(true);
      if (!user) {
        setAccountReadyForSave(false);
        setAccountDevices([]);
        setAccountProfiles([]);
        setActiveProfileId("");
        setAccountSyncStatus("idle");
        setAccountSyncMessage("尚未登入帳號");
      }
    });
  }, []);

  useEffect(() => {
    if (!accountAuthChecked || !accountUser) return;
    let active = true;
    setAccountReadyForSave(false);
    setAccountSyncStatus("loading");
    setAccountSyncMessage("正在同步帳號資料");
    registerAccountDevice(accountUser, accountDeviceId, accountDeviceLabelRef.current)
      .then(async (result) => {
        if (!active) return;
        setAccountDevices(result.devices);
        if (!result.ok) {
          setFreeBrowse(false);
          setAccountReadyForSave(false);
          setAccountSyncStatus("error");
          setAccountSyncMessage(`這個帳號已使用 ${result.maxDevices} 台裝置，請先停用一台舊裝置`);
          return;
        }
        setFreeBrowse(result.device.freeBrowse === true);
        let profiles = await loadAccountProfiles(accountUser.uid);
        if (!active) return;
        if (profiles.length === 0) {
          const migratedProgress = normalizeStoredProgress(result.device) ?? initialProfileSeedRef.current ?? createStarterProgressSnapshot();
          const createdProfile = await createAccountProfile(accountUser.uid, DEFAULT_PROFILE_LABELS[0], migratedProgress, "child");
          await setAccountDeviceActiveProfile(accountUser.uid, accountDeviceId, createdProfile.profileId);
          profiles = [createdProfile];
        }
        while (profiles.filter((profile) => profile.active).length < MAX_ACCOUNT_PROFILES) {
          const nextIndex = profiles.filter((profile) => profile.active).length;
          await createAccountProfile(accountUser.uid, DEFAULT_PROFILE_LABELS[nextIndex] ?? `學習檔案${nextIndex + 1}`, createStarterProgressSnapshot(1), "child");
          profiles = await loadAccountProfiles(accountUser.uid);
          if (!active) return;
        }
        const preferredProfileId =
          result.device.activeProfileId && profiles.some((profile) => profile.profileId === result.device.activeProfileId)
            ? result.device.activeProfileId
            : profiles[0]?.profileId ?? "";
        const activeProfile = preferredProfileId
          ? (await loadAccountProfile(accountUser.uid, preferredProfileId)) ?? profiles.find((profile) => profile.profileId === preferredProfileId)
          : null;
        if (preferredProfileId) await setAccountDeviceActiveProfile(accountUser.uid, accountDeviceId, preferredProfileId);
        if (!active) return;
        setAccountProfiles(profiles);
        setActiveProfileId(preferredProfileId);
        const normalizedProgress = normalizeStoredProgress(activeProfile);
        if (normalizedProgress) {
          skipNextAccountSaveRef.current = true;
          applyStoredProgress(normalizedProgress);
          setAccountSyncMessage("已載入目前學習檔案的進度");
        } else {
          setAccountSyncMessage("已建立三個學習檔案");
        }
        setAccountReadyForSave(true);
        setAccountSyncStatus("synced");
      })
      .catch((error: unknown) => {
        if (!active) return;
        setAccountReadyForSave(false);
        setFreeBrowse(false);
        setAccountSyncStatus("error");
        setAccountSyncMessage(getAccountSyncErrorMessage(error, "帳號裝置同步失敗"));
      });
    return () => {
      active = false;
    };
  }, [accountAuthChecked, accountDeviceId, accountUser]);

  useEffect(() => {
    saveStoredProgress(progressSnapshot);
    if (accountUser && accountReadyForSave && activeProfileId) {
      if (skipNextAccountSaveRef.current) {
        skipNextAccountSaveRef.current = false;
        return undefined;
      }
      setAccountSyncStatus("saving");
      const timeout = window.setTimeout(() => {
        saveAccountProfileProgress(accountUser.uid, activeProfileId, progressSnapshot)
          .then(() => {
            setAccountSyncStatus("synced");
            setAccountSyncMessage("已同步目前學習檔案的進度");
          })
          .catch(() => {
            setAccountSyncStatus("error");
            setAccountSyncMessage("帳號同步失敗，本機進度已保留");
          });
      }, 500);

      return () => window.clearTimeout(timeout);
    }

    return undefined;
  }, [
    accountReadyForSave,
    accountUser,
    activeProfileId,
    progressSnapshot,
  ]);

  function applyStoredProgress(progress: StoredProgress) {
    setCoins(progress.coins);
    setStars(progress.stars);
    setTotalCoinsEarned(progress.totalCoinsEarned);
    setTotalStarsEarned(progress.totalStarsEarned);
    setDailyRecords(progress.dailyRecords);
    setDuplicateGachaStreak(progress.duplicateGachaStreak);
    setSelectedOrder(progress.selectedOrder);
    setCompletedOrders(new Set(progress.completedOrders));
    setCompletedReviewIds(new Set(progress.completedReviewIds ?? []));
    setOwnedCharacters(progress.ownedCharacters);
    setCharacterHearts(progress.characterHearts);
    setSeenCharacterInteractions(progress.seenCharacterInteractions);
    setLessonSessions(progress.lessonSessions ?? {});
  }

  const saveLessonSession = useCallback((lessonId: string, session: CloudLessonSessionSnapshot) => {
    setLessonSessions((prev) => {
      const current = prev[lessonId];
      if (current && lessonSessionEquals(current, session)) return prev;
      return { ...prev, [lessonId]: session };
    });
  }, []);

  async function handleAccountSignIn() {
    setAccountSyncStatus("loading");
    setAccountSyncMessage("正在開啟 Google 登入");
    try {
      await signInWithGoogleAccount();
    } catch (error) {
      setAccountSyncStatus("error");
      setAccountSyncMessage(getAccountSyncErrorMessage(error, "Google 登入失敗"));
    }
  }

  async function handleAccountSignOut() {
    setAccountReadyForSave(false);
    setFreeBrowse(false);
    setAccountProfiles([]);
    setActiveProfileId("");
    setAccountSyncStatus("idle");
    setAccountSyncMessage("尚未登入帳號");
    await signOutCloudAccount();
  }

  async function saveActiveProfileNow() {
    if (!accountUser || !activeProfileId || !accountReadyForSave) return;
    await saveAccountProfileProgress(accountUser.uid, activeProfileId, progressSnapshot);
  }

  async function handleProfileChange(profileId: string) {
    if (!accountUser || !profileId || profileId === activeProfileId) return;
    setAccountReadyForSave(false);
    setAccountSyncStatus("loading");
    setAccountSyncMessage("正在切換學習檔案");
    try {
      await saveActiveProfileNow();
      await setAccountDeviceActiveProfile(accountUser.uid, accountDeviceId, profileId);
      const profile = await loadAccountProfile(accountUser.uid, profileId);
      const normalizedProgress = normalizeStoredProgress(profile) ?? createStarterProgressSnapshot();
      skipNextAccountSaveRef.current = true;
      applyStoredProgress(normalizedProgress);
      setActiveProfileId(profileId);
      setAccountDevices(await loadAccountDevices(accountUser.uid));
      setAccountProfiles(await loadAccountProfiles(accountUser.uid));
      setAccountReadyForSave(true);
      setAccountSyncStatus("synced");
      setAccountSyncMessage("已切換學習檔案");
    } catch (error) {
      setAccountReadyForSave(Boolean(activeProfileId));
      setAccountSyncStatus("error");
      setAccountSyncMessage(getAccountSyncErrorMessage(error, "切換學習檔案失敗"));
    }
  }

  async function handleRenameProfile(profileId: string, label: string) {
    if (!accountUser || !profileId) return;
    try {
      await renameAccountProfile(accountUser.uid, profileId, normalizeProfileLabel(label));
      setAccountProfiles(await loadAccountProfiles(accountUser.uid));
    } catch {
      setAccountSyncStatus("error");
      setAccountSyncMessage("學習檔案改名失敗");
    }
  }

  async function handleDeactivateAccountDevice(deviceId: string) {
    if (!accountUser) return;
    setAccountSyncStatus("saving");
    setAccountSyncMessage("正在停用舊裝置");
    try {
      await deactivateAccountDevice(accountUser.uid, deviceId);
      const registration = await registerAccountDevice(accountUser, accountDeviceId, accountDeviceLabelRef.current);
      setAccountDevices(registration.devices);
      if (registration.ok) {
        setFreeBrowse(registration.device.freeBrowse === true);
        setAccountReadyForSave(true);
        setAccountDevices(registration.devices);
        setAccountSyncStatus("synced");
        setAccountSyncMessage("已更新帳號裝置清單");
      } else {
        setAccountReadyForSave(false);
        setAccountSyncStatus("error");
        setAccountSyncMessage(`這個帳號已使用 ${registration.maxDevices} 台裝置，請先停用一台舊裝置`);
      }
    } catch (error) {
      setAccountSyncStatus("error");
      setAccountSyncMessage(getAccountSyncErrorMessage(error, "停用裝置失敗"));
    }
  }

  function grantLessonReward(order: number, rewards: LessonReward) {
    if (completedOrders.has(order)) return;
    setCoins((value) => value + rewards.coins);
    setStars((value) => value + rewards.stars);
    setTotalCoinsEarned((value) => value + rewards.coins);
    setTotalStarsEarned((value) => value + rewards.stars);
    setDailyRecords((prev) => {
      const date = todayKey();
      const current = prev[date] ?? { date, coinsEarned: 0, starsEarned: 0, lessonOrders: [] };
      return {
        ...prev,
        [date]: {
          date,
          coinsEarned: current.coinsEarned + rewards.coins,
          starsEarned: current.starsEarned + rewards.stars,
          lessonOrders: current.lessonOrders.includes(order)
            ? current.lessonOrders
            : [...current.lessonOrders, order].sort((a, b) => a - b),
        },
      };
    });
    setCompletedOrders((prev) => {
      const next = new Set(prev);
      next.add(order);
      return next;
    });
  }

  function grantReviewReward(reviewId: string, rewards: LessonReward) {
    if (completedReviewIds.has(reviewId)) return;
    setCoins((value) => value + rewards.coins);
    setStars((value) => value + rewards.stars);
    setTotalCoinsEarned((value) => value + rewards.coins);
    setTotalStarsEarned((value) => value + rewards.stars);
    setDailyRecords((prev) => {
      const date = todayKey();
      const current = prev[date] ?? { date, coinsEarned: 0, starsEarned: 0, lessonOrders: [] };
      return {
        ...prev,
        [date]: {
          date,
          coinsEarned: current.coinsEarned + rewards.coins,
          starsEarned: current.starsEarned + rewards.stars,
          lessonOrders: current.lessonOrders,
        },
      };
    });
    setCompletedReviewIds((prev) => {
      const next = new Set(prev);
      next.add(reviewId);
      return next;
    });
  }

  function handleGachaDraw() {
    if (coins < 10) return;
    const realmId = activeGachaRealm(ownedCharacters);
    const result = drawCharacter(realmId, ownedCharacters, duplicateGachaStreak);
    const { character } = result;
    setCoins((value) => Math.max(0, value - 10));
    setOwnedCharacters((prev) => ({
      ...prev,
      [character.characterId]: ownedCount(prev, character.characterId) + 1,
    }));
    setDuplicateGachaStreak(result.isNew ? 0 : duplicateGachaStreak + 1);
    setLastGachaResult(result);
    playRewardChime();
    void speakGuide(`${result.isNew ? "你抽到了新角色，" : "你又遇到了"}${character.name}${character.familyRoleLabel}。`);
  }

  function handleAddHeart(characterId: string) {
    const character = COLLECTIBLE_BY_ID.get(characterId);
    if (stars < 3 || !character) return;
    if (heartCount(characterHearts, characterId) >= 10) return;
    const nextHearts = heartCount(characterHearts, characterId) + 1;
    setStars((value) => Math.max(0, value - 3));
    setCharacterHearts((prev) => ({
      ...prev,
      [characterId]: heartCount(prev, characterId) + 1,
    }));
    playCelebrateChime();
    const unlockedInteraction = characterInteractions(character).find((interaction) => interaction.heart === nextHearts);
    void speakGuide(`${character.name}${character.familyRoleLabel}得到一顆愛心。解鎖了${unlockedInteraction?.label ?? "新的互動"}。`);
  }

  function handleCharacterInteractionSeen(characterId: string, index: number) {
    setSeenCharacterInteractions((prev) => {
      const current = prev[characterId] ?? [];
      if (current.includes(index)) return prev;
      return {
        ...prev,
        [characterId]: [...current, index],
      };
    });
  }

  function finishLesson(order: number, destination: LessonDestination) {
    const currentIndex = practiceEntries.findIndex((entry) => entry.kind === "lesson" && entry.lesson.order === order);
    const following = currentIndex >= 0 ? practiceEntries[currentIndex + 1] : null;
    setActiveReviewId(null);
    if (destination === "next" && following) {
      if (following.kind === "lesson") {
        setSelectedOrder(following.lesson.order);
        setLessonOpen(true);
        setCompletionNotice(`第 ${order} 課完成，接著可以練第 ${following.lesson.order} 課。`);
        return;
      }
      setActiveReviewId(following.review.id);
      setLessonOpen(true);
      setCompletionNotice(`第 ${order} 課完成，接著可以練${reviewLessonLabel(following.review)}。`);
      return;
    }
    setLessonOpen(false);
    setCompletionNotice(`第 ${order} 課完成。`);
  }

  function finishReview(review: ReviewLesson, destination: LessonDestination) {
    const currentIndex = practiceEntries.findIndex((entry) => entry.kind === "review" && entry.review.id === review.id);
    const following = currentIndex >= 0 ? practiceEntries[currentIndex + 1] : null;
    setActiveReviewId(null);
    if (destination === "next" && following) {
      if (following.kind === "lesson") {
        setSelectedOrder(following.lesson.order);
        setLessonOpen(true);
        setCompletionNotice(`${reviewLessonLabel(review)}完成，接著可以練第 ${following.lesson.order} 課。`);
        return;
      }
      setActiveReviewId(following.review.id);
      setLessonOpen(true);
      setCompletionNotice(`${reviewLessonLabel(review)}完成，接著可以練${reviewLessonLabel(following.review)}。`);
      return;
    }
    setLessonOpen(false);
    setCompletionNotice(`${reviewLessonLabel(review)}完成。`);
  }

  function openPage(nextPage: AppPage) {
    stopPlayback();
    setPage(nextPage);
    if (nextPage === "practice") setLessonOpen(false);
    setActiveReviewId(null);
    setMenuOpen(false);
  }

  function openRecordDetail(detail: RecordDetailKind) {
    stopPlayback();
    setRecordDetail(detail);
    setPage("records");
    setLessonOpen(false);
    setActiveReviewId(null);
    setMenuOpen(false);
  }

  function openCollectionRealm(realmId: RealmId) {
    stopPlayback();
    setCollectionFocus((prev) => ({ realmId, characterId: null, nonce: prev.nonce + 1 }));
    setPage("collection");
    setLessonOpen(false);
    setActiveReviewId(null);
    setMenuOpen(false);
  }

  function openCollectionCharacter(character: CollectibleCharacter) {
    stopPlayback();
    setCollectionFocus((prev) => ({ realmId: character.realmId, characterId: character.characterId, nonce: prev.nonce + 1 }));
    setPage("collection");
    setLessonOpen(false);
    setActiveReviewId(null);
    setMenuOpen(false);
  }

  function openLesson(order: number) {
    setStartingOrder(null);
    setActiveReviewId(null);
    setSelectedOrder(order);
    setPage("practice");
    setLessonOpen(true);
    setCompletionNotice("");
    setMenuOpen(false);
  }

  function openReview(reviewId: string) {
    const review = (curriculum.reviewLessons ?? []).find((candidate) => candidate.id === reviewId);
    if (!review) return;
    setStartingOrder(null);
    setActiveReviewId(review.id);
    setPage("practice");
    setLessonOpen(true);
    setCompletionNotice("");
    setMenuOpen(false);
  }

  function openPracticeEntry(entry: PracticeSequenceEntry) {
    if (entry.kind === "lesson") openLesson(entry.lesson.order);
    else openReview(entry.review.id);
  }

  function startLessonWithFeedback(order: number) {
    if (startingOrder !== null) return;
    setStartingOrder(order);
    playStartChime();
    speakGuide(`第 ${order} 課`);
    window.setTimeout(() => openLesson(order), 800);
  }

  function returnToPracticeHome() {
    setCertificate(null);
    stopPlayback();
    setPage("practice");
    setLessonOpen(false);
    setActiveReviewId(null);
    setMenuOpen(false);
    setStartingOrder(null);
  }

  function togglePlayback() {
    if (playbackState.paused) {
      resumePlayback();
    } else {
      pausePlayback();
    }
  }

  return (
    <div className={`app-root${page === "practice" && lessonOpen ? " lesson-mode" : ""}`}>
      <AppHeader
        coins={coins}
        stars={stars}
        streakDays={streakDays}
        accountUser={accountUser}
        accountAuthChecked={accountAuthChecked}
        accountSyncStatus={accountSyncStatus}
        accountProfiles={accountProfiles}
        activeProfileId={activeProfileId}
        onMenu={() => setMenuOpen(true)}
        onHome={returnToPracticeHome}
        onOpenRecordDetail={openRecordDetail}
        onProfileChange={handleProfileChange}
        onAccountSignIn={handleAccountSignIn}
        onAccountSignOut={handleAccountSignOut}
        onOpenSettings={() => openPage("settings")}
      />
      <AppDrawer
        open={menuOpen}
        activePage={page}
        onClose={() => setMenuOpen(false)}
        onNavigate={openPage}
      />

      <main className="app-shell">
        {page === "practice" && !lessonOpen && graduated && (
          <button className="btn certificate-open" onClick={() => {
            stopPlayback();
            setCertificate("view");
          }}>我的證書</button>
        )}
        {certificate && graduated && (
          <Certificate image={assetUrl("/assets/graduation.webp")} celebrate={certificate === "award"} onHome={returnToPracticeHome} />
        )}
        {page === "practice" && !lessonOpen && (
          <PracticeHome
            unlockedEntries={unlockedPracticeEntries}
            currentEntry={currentPracticeEntry}
            completedOrders={completedOrders}
            completedReviewIds={completedReviewIds}
            notice={completionNotice}
            startingOrder={startingOrder}
            onStart={startLessonWithFeedback}
            onStartReview={openReview}
          />
        )}
        {page === "practice" && lessonOpen && (
          <div className="practice-layout lesson-practice-layout">
            {!activeReviewLesson && (
              <PracticeNavigator
                lessons={curriculum.lessons}
                entries={practiceEntries}
                activeEntry={activePracticeEntry}
                selectedOrder={selectedLesson.order}
                unlockOrder={unlockOrder}
                completedOrders={completedOrders}
                onSelect={openPracticeEntry}
              />
            )}
            {activeReviewLesson && activePracticeEntry && (
              <PracticeSequenceNavigator
                entries={practiceEntries}
                activeEntry={activePracticeEntry}
                unlockOrder={unlockOrder}
                completedOrders={completedOrders}
                completedReviewIds={completedReviewIds}
                onSelect={openPracticeEntry}
              />
            )}
            <LessonPanel
              key={activePracticeUnit.id}
              lesson={activePracticeUnit}
              lessons={curriculum.lessons}
              completed={activeReviewLesson ? completedReviewIds.has(activeReviewLesson.id) : completedOrders.has(selectedLesson.order)}
              locked={activeReviewLesson ? activeReviewLesson.afterLessonOrder > unlockOrder : selectedLesson.order > unlockOrder}
              hasNext={hasNextPracticeEntry}
              requireLastAnswer={!graduated && (!hasNextPracticeEntry || courseComplete(activePracticeUnit.id))}
              session={lessonSessions[activePracticeUnit.id]}
              unitBadge={activeReviewLesson ? `第 ${activeReviewLesson.afterLessonOrder} 課後` : undefined}
              unitTitle={activeReviewLesson ? reviewLessonLabel(activeReviewLesson) : undefined}
              unitIntro={activeReviewLesson ? `${reviewLessonLabel(activeReviewLesson)}，我們來複習第 ${activeReviewLesson.targetLessonRange.startOrder} 到 ${activeReviewLesson.targetLessonRange.endOrder} 課。` : undefined}
              completedPillLabel={activeReviewLesson ? "複習課" : undefined}
              isReview={Boolean(activeReviewLesson)}
              onSessionChange={saveLessonSession}
              onReward={(rewards) => {
                if (activeReviewLesson) grantReviewReward(activeReviewLesson.id, rewards);
                else grantLessonReward(selectedLesson.order, rewards);
                if (!graduated && courseComplete(activePracticeUnit.id)) {
                  returnToPracticeHome();
                  setCompletionNotice("");
                  setCertificate("award");
                  playApplause(ensureToneAudioContext());
                  return true;
                }
                return false;
              }}
              onComplete={(destination) => {
                if (activeReviewLesson) finishReview(activeReviewLesson, destination);
                else finishLesson(selectedLesson.order, destination);
              }}
              onExit={returnToPracticeHome}
            />
          </div>
        )}
        {page === "catalog" && (
          <CatalogPage
            lessons={curriculum.lessons}
            reviewLessons={curriculum.reviewLessons ?? []}
            selectedOrder={selectedLesson.order}
            completedOrders={completedOrders}
            completedReviewIds={completedReviewIds}
            nextOrder={unlockOrder}
            onSelect={openLesson}
            onSelectReview={openReview}
          />
        )}
        {page === "records" && (
          <RecordsPage
            coins={coins}
            stars={stars}
            totalCoinsEarned={totalCoinsEarned}
            totalStarsEarned={totalStarsEarned}
            streakDays={streakDays}
            dailyRecords={dailyRecords}
            activeDetail={recordDetail}
            onDetailChange={setRecordDetail}
            completedCount={completedOrders.size}
            collectedCount={CREATURE_REALMS.reduce(
              (total, realm) => total + realmOwnedCount(realm.id, ownedCharacters),
              0,
            )}
          />
        )}
        {page === "gacha" && (
          <GachaPage
            coins={coins}
            ownedCharacters={ownedCharacters}
            characterHearts={characterHearts}
            duplicateGachaStreak={duplicateGachaStreak}
            lastResult={lastGachaResult}
            onDraw={handleGachaDraw}
            onOpenRealm={openCollectionRealm}
            onOpenCharacter={openCollectionCharacter}
          />
        )}
        {page === "collection" && (
          <CollectionPage
            stars={stars}
            ownedCharacters={ownedCharacters}
            characterHearts={characterHearts}
            seenCharacterInteractions={seenCharacterInteractions}
            focus={collectionFocus}
            onAddHeart={handleAddHeart}
            onInteractionSeen={handleCharacterInteractionSeen}
            onOpenGacha={() => openPage("gacha")}
          />
        )}
        {page === "settings" && (
          <SettingsPage
            accountUser={accountUser}
            accountAuthChecked={accountAuthChecked}
            accountSyncStatus={accountSyncStatus}
            accountSyncMessage={accountSyncMessage}
            accountDeviceId={accountDeviceId}
            accountDevices={accountDevices}
            accountProfiles={accountProfiles}
            activeProfileId={activeProfileId}
            onProfileChange={handleProfileChange}
            onRenameProfile={handleRenameProfile}
            onAccountSignIn={handleAccountSignIn}
            onAccountSignOut={handleAccountSignOut}
            onDeactivateAccountDevice={handleDeactivateAccountDevice}
          />
        )}
      </main>

      <FloatingPlaybackBar
        lessonLabel={lessonOpen ? (activeReviewLesson ? reviewLessonLabel(activeReviewLesson) : `第 ${selectedLesson.order} 課`) : null}
        playbackState={playbackState}
        onExitLesson={returnToPracticeHome}
        onTogglePlayback={togglePlayback}
      />
    </div>
  );
}

function PracticeHome({
  unlockedEntries,
  currentEntry,
  completedOrders,
  completedReviewIds,
  notice,
  startingOrder,
  onStart,
  onStartReview,
}: {
  unlockedEntries: PracticeSequenceEntry[];
  currentEntry: PracticeSequenceEntry;
  completedOrders: Set<number>;
  completedReviewIds: Set<string>;
  notice: string;
  startingOrder: number | null;
  onStart: (order: number) => void;
  onStartReview: (reviewId: string) => void;
}) {
  const visibleEntries = homePracticeEntries(unlockedEntries).slice(-HOME_PRACTICE_CARD_COUNT);
  const currentIsLesson = currentEntry.kind === "lesson";
  const currentStarting = currentIsLesson && startingOrder === currentEntry.lesson.order;
  const completedUnitCount = completedOrders.size + completedReviewIds.size;

  return (
    <section className="page-panel practice-home">
      {notice && <div className="completion-banner">{notice}</div>}
      <div className="page-heading">
        <h1>今天來認字</h1>
        <NarrationLine text={GUIDE_TEXT.homeWelcome}>
          {GUIDE_TEXT.homeWelcome}
        </NarrationLine>
      </div>

      <div className="next-lesson-panel">
        <div>
          <span className="pill">從這裡開始</span>
          <h2>{practiceEntryBadge(currentEntry)}：{practiceEntryLabel(currentEntry)}</h2>
          <NarrationLine text={GUIDE_TEXT.homeNext}>
            {GUIDE_TEXT.homeNext}
          </NarrationLine>
        </div>
        <button
          className={`btn start-lesson-button${currentStarting ? " starting" : ""}`}
          onClick={() => {
            if (currentEntry.kind === "lesson") onStart(currentEntry.lesson.order);
            else onStartReview(currentEntry.review.id);
          }}
          disabled={startingOrder !== null}
        >
          {currentStarting ? "走囉" : currentEntry.kind === "lesson" ? `開始第 ${currentEntry.lesson.order} 課` : `開始${reviewLessonLabel(currentEntry.review)}`}
        </button>
      </div>

      <div className="home-section-heading">
        <h2>我的課程</h2>
        <span>{completedUnitCount} 個完成</span>
      </div>
      <div className="home-char-grid">
        {visibleEntries.map((entry) => {
          const isPlaceholder = entry.kind === "review-placeholder";
          const completed = !isPlaceholder && practiceEntryComplete(entry, completedOrders, completedReviewIds);
          return (
            <button
              className={`home-char-card${entry.kind !== "lesson" ? " review-card" : ""}${isPlaceholder ? " unavailable" : ""}${completed ? " completed" : ""}`}
              key={entry.id}
              onClick={() => {
                if (entry.kind === "review-placeholder") return;
                if (entry.kind === "lesson") onStart(entry.lesson.order);
                else onStartReview(entry.review.id);
              }}
              disabled={isPlaceholder}
            >
              <span>{homePracticeEntryBadge(entry)}</span>
              <strong>{homePracticeEntryLabel(entry)}</strong>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function AppHeader({
  coins,
  stars,
  streakDays,
  accountUser,
  accountAuthChecked,
  accountSyncStatus,
  accountProfiles,
  activeProfileId,
  onMenu,
  onHome,
  onOpenRecordDetail,
  onProfileChange,
  onAccountSignIn,
  onAccountSignOut,
  onOpenSettings,
}: {
  coins: number;
  stars: number;
  streakDays: number;
  accountUser: CloudAccountUser | null;
  accountAuthChecked: boolean;
  accountSyncStatus: CloudSyncStatus;
  accountProfiles: CloudProfileRecord[];
  activeProfileId: string;
  onMenu: () => void;
  onHome: () => void;
  onOpenRecordDetail: (detail: RecordDetailKind) => void;
  onProfileChange: (profileId: string) => void;
  onAccountSignIn: () => void;
  onAccountSignOut: () => void;
  onOpenSettings: () => void;
}) {
  const coinStat = useAnimatedStat(coins);
  const starStat = useAnimatedStat(stars);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const activeProfile = accountProfiles.find((profile) => profile.profileId === activeProfileId);
  const accountButtonLabel = accountUser ? activeProfile?.label ?? "學習檔案" : "登入";

  function closeAndOpenSettings() {
    setAccountMenuOpen(false);
    onOpenSettings();
  }

  return (
    <header className="app-header">
      <div className="header-inner">
        <button className="menu-button" onClick={onMenu} aria-label="開啟選單">
          ☰
        </button>
        <button className="header-title" type="button" onClick={onHome} aria-label="回課程首頁">
          <span>認字</span>
          <strong>練功房</strong>
        </button>
        <div className="header-stats" aria-label="學習狀態">
          <button
            className={`stat-pill${coinStat.animating ? " stat-animating coin" : ""}`}
            type="button"
            onClick={() => onOpenRecordDetail("coins")}
            aria-label="查看金幣明細"
          >
            <span aria-hidden>🪙</span>
            <span className="stat-number">{coinStat.value}</span>
          </button>
          <button
            className={`stat-pill${starStat.animating ? " stat-animating star" : ""}`}
            type="button"
            onClick={() => onOpenRecordDetail("stars")}
            aria-label="查看星星明細"
          >
            <span aria-hidden>⭐</span>
            <span className="stat-number">{starStat.value}</span>
          </button>
          <button className="stat-pill" type="button" onClick={() => onOpenRecordDetail("streak")} aria-label="查看連續學習日">
            🔥 {streakDays} 天
          </button>
        </div>
        <div className="header-account">
          <button
            className="account-menu-button"
            type="button"
            onClick={() => setAccountMenuOpen((open) => !open)}
            aria-expanded={accountMenuOpen}
            aria-label={accountUser ? "開啟帳號與學習檔案" : "登入帳號"}
          >
            <span aria-hidden>{accountUser ? "👤" : "＋"}</span>
            <strong>{accountButtonLabel}</strong>
          </button>
          {accountMenuOpen && (
            <div className="account-menu-panel">
              <div className="account-menu-section">
                <span className="account-menu-label">目前登入帳號</span>
                {accountUser ? (
                  <>
                    <strong>Google 帳號</strong>
                    <small>{accountUser.email}</small>
                  </>
                ) : (
                  <>
                    <strong>尚未登入</strong>
                    <small>登入後可同步三個學習檔案</small>
                  </>
                )}
              </div>
              {accountUser ? (
                <>
                  <div className="account-menu-section">
                    <span className="account-menu-label">學習檔案</span>
                    <div className="account-profile-menu-list">
                      {accountProfiles.map((profile, index) => {
                        const selected = profile.profileId === activeProfileId;
                        return (
                          <button
                            className={`account-profile-menu-item${selected ? " selected" : ""}`}
                            type="button"
                            key={profile.profileId}
                            onClick={() => {
                              if (!selected) onProfileChange(profile.profileId);
                              setAccountMenuOpen(false);
                            }}
                          >
                            <span>{profile.label || DEFAULT_PROFILE_LABELS[index] || `學習檔案${index + 1}`}</span>
                            <small>{selected ? "目前使用" : "切換到這份進度"}</small>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <button className="account-menu-action" type="button" onClick={closeAndOpenSettings}>
                    管理學習檔案
                  </button>
                  <button
                    className="account-menu-action quiet"
                    type="button"
                    onClick={() => {
                      setAccountMenuOpen(false);
                      onAccountSignOut();
                    }}
                  >
                    登出
                  </button>
                </>
              ) : (
                <button
                  className="account-menu-action"
                  type="button"
                  disabled={!accountAuthChecked || accountSyncStatus === "loading"}
                  onClick={() => {
                    setAccountMenuOpen(false);
                    onAccountSignIn();
                  }}
                >
                  {accountAuthChecked ? "用 Google 登入" : "讀取登入狀態"}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function useAnimatedStat(target: number) {
  const frameRef = useRef(0);
  const previousTargetRef = useRef(target);
  const [displayValue, setDisplayValue] = useState(target);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const from = previousTargetRef.current;
    previousTargetRef.current = target;
    window.cancelAnimationFrame(frameRef.current);
    if (from === target) {
      setDisplayValue(target);
      setAnimating(false);
      return;
    }

    const durationMs = 3200;
    const startTime = performance.now();
    setAnimating(true);

    function tick(now: number) {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextValue = Math.round(from + (target - from) * eased);
      setDisplayValue(nextValue);
      if (progress < 1) {
        frameRef.current = window.requestAnimationFrame(tick);
      } else {
        setDisplayValue(target);
        setAnimating(false);
      }
    }

    frameRef.current = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameRef.current);
  }, [target]);

  return { value: displayValue, animating };
}

function AppDrawer({
  open,
  activePage,
  onClose,
  onNavigate,
}: {
  open: boolean;
  activePage: AppPage;
  onClose: () => void;
  onNavigate: (page: AppPage) => void;
}) {
  return (
    <>
      {open && <button className="drawer-backdrop" aria-label="關閉選單" onClick={onClose} />}
      <aside className={`drawer${open ? " open" : ""}`} aria-hidden={!open}>
        <div className="drawer-top">
          <strong>選單</strong>
          <button onClick={onClose} aria-label="關閉選單">
            ←
          </button>
        </div>
        <nav className="drawer-nav">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.page}
              className={`drawer-item${activePage === item.page ? " active" : ""}`}
              onClick={() => onNavigate(item.page)}
            >
              <span>{item.icon}</span>
              <strong>{item.label}</strong>
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
}

function PracticeNavigator({
  lessons,
  entries,
  activeEntry,
  selectedOrder,
  unlockOrder,
  completedOrders,
  onSelect,
}: {
  lessons: Lesson[];
  entries: PracticeSequenceEntry[];
  activeEntry: PracticeSequenceEntry | null;
  selectedOrder: number;
  unlockOrder: number;
  completedOrders: Set<number>;
  onSelect: (entry: PracticeSequenceEntry) => void;
}) {
  const currentEntries = lessons.filter((lesson) => lesson.order === selectedOrder).flatMap(lessonCharEntries).slice(0, 3);
  const activeIndex = activeEntry ? entries.findIndex((entry) => entry.id === activeEntry.id) : -1;
  const previousEntry = activeIndex > 0 ? entries[activeIndex - 1] : null;
  const nextEntry = activeIndex >= 0 && activeIndex < entries.length - 1 ? entries[activeIndex + 1] : null;
  const previousLocked = Boolean(previousEntry && practiceEntryLocked(previousEntry, unlockOrder));
  const nextLocked = Boolean(nextEntry && practiceEntryLocked(nextEntry, unlockOrder));

  return (
    <aside className="side-panel">
      <div className="nav-heading">
        <h2>現在這課</h2>
        <span className="mini-label">練習中</span>
      </div>
      <div className="current-lesson-nav">
        <button
          type="button"
          className="lesson-step-button"
          aria-label={
            previousEntry
              ? previousLocked
                ? `${practiceEntryBadge(previousEntry)} ${practiceEntryLabel(previousEntry)}尚未解鎖`
                : `上一課，${practiceEntryBadge(previousEntry)} ${practiceEntryLabel(previousEntry)}`
              : "沒有上一課"
          }
          disabled={!previousEntry || previousLocked}
          onClick={() => {
            if (previousEntry && !previousLocked) onSelect(previousEntry);
          }}
        >
          ‹
        </button>
        <div className="nearby-row current-lesson-row" aria-label="目前練習課程">
          {currentEntries.map((entry) => (
            <LessonJumpButton
              key={`${entry.lesson.id}-${entry.char}-${entry.index}`}
              entry={entry}
              selected={entry.lesson.order === selectedOrder}
              locked={false}
              completed={completedOrders.has(entry.lesson.order)}
            />
          ))}
        </div>
        <button
          type="button"
          className="lesson-step-button"
          aria-label={
            nextEntry
              ? nextLocked
                ? `${practiceEntryBadge(nextEntry)} ${practiceEntryLabel(nextEntry)}尚未解鎖`
                : `下一課，${practiceEntryBadge(nextEntry)} ${practiceEntryLabel(nextEntry)}`
              : "沒有下一課"
          }
          disabled={!nextEntry || nextLocked}
          onClick={() => {
            if (nextEntry && !nextLocked) onSelect(nextEntry);
          }}
        >
          ›
        </button>
      </div>
    </aside>
  );
}

function PracticeSequenceNavigator({
  entries,
  activeEntry,
  unlockOrder,
  completedOrders,
  completedReviewIds,
  onSelect,
}: {
  entries: PracticeSequenceEntry[];
  activeEntry: PracticeSequenceEntry;
  unlockOrder: number;
  completedOrders: Set<number>;
  completedReviewIds: Set<string>;
  onSelect: (entry: PracticeSequenceEntry) => void;
}) {
  const activeIndex = entries.findIndex((entry) => entry.id === activeEntry.id);
  const previousEntry = activeIndex > 0 ? entries[activeIndex - 1] : null;
  const nextEntry = activeIndex >= 0 && activeIndex < entries.length - 1 ? entries[activeIndex + 1] : null;
  const previousLocked = Boolean(previousEntry && practiceEntryLocked(previousEntry, unlockOrder));
  const nextLocked = Boolean(nextEntry && practiceEntryLocked(nextEntry, unlockOrder));
  const completed = practiceEntryComplete(activeEntry, completedOrders, completedReviewIds);

  return (
    <aside className="side-panel">
      <div className="nav-heading">
        <h2>現在這課</h2>
        <span className="mini-label">練習中</span>
      </div>
      <div className="current-lesson-nav">
        <button
          type="button"
          className="lesson-step-button"
          aria-label={
            previousEntry
              ? previousLocked
                ? `${practiceEntryBadge(previousEntry)} ${practiceEntryLabel(previousEntry)}尚未解鎖`
                : `上一課，${practiceEntryBadge(previousEntry)} ${practiceEntryLabel(previousEntry)}`
              : "沒有上一課"
          }
          disabled={!previousEntry || previousLocked}
          onClick={() => {
            if (previousEntry && !previousLocked) onSelect(previousEntry);
          }}
        >
          ‹
        </button>
        <div className="nearby-row current-lesson-row" aria-label="目前練習課程">
          <div
            className={`lesson-chip lesson-chip-readonly review-lesson-chip active${completed ? " completed" : ""}`}
            aria-current="true"
            aria-label={`${practiceEntryBadge(activeEntry)} ${practiceEntryLabel(activeEntry)}`}
          >
            <span>{practiceEntryBadge(activeEntry)}</span>
            <strong>{practiceEntryLabel(activeEntry)}</strong>
          </div>
        </div>
        <button
          type="button"
          className="lesson-step-button"
          aria-label={
            nextEntry
              ? nextLocked
                ? `${practiceEntryBadge(nextEntry)} ${practiceEntryLabel(nextEntry)}尚未解鎖`
                : `下一課，${practiceEntryBadge(nextEntry)} ${practiceEntryLabel(nextEntry)}`
              : "沒有下一課"
          }
          disabled={!nextEntry || nextLocked}
          onClick={() => {
            if (nextEntry && !nextLocked) onSelect(nextEntry);
          }}
        >
          ›
        </button>
      </div>
    </aside>
  );
}

function LessonJumpButton({
  entry,
  selected,
  locked,
  completed,
}: {
  entry: LessonCharEntry;
  selected: boolean;
  locked: boolean;
  completed: boolean;
}) {
  const { lesson, char } = entry;
  return (
    <div
      className={`lesson-chip lesson-chip-readonly${selected ? " active" : ""}${completed ? " completed" : ""}${
        locked ? " locked-chip" : ""
      }`}
      aria-current={selected ? "true" : undefined}
      aria-label={`第 ${lesson.order} 課 ${char}`}
    >
      <span>第 {lesson.order} 課</span>
      <strong>{char}</strong>
    </div>
  );
}

function CatalogPage({
  lessons,
  reviewLessons,
  selectedOrder,
  completedOrders,
  completedReviewIds,
  nextOrder,
  onSelect,
  onSelectReview,
}: {
  lessons: Lesson[];
  reviewLessons: ReviewLesson[];
  selectedOrder: number;
  completedOrders: Set<number>;
  completedReviewIds: Set<string>;
  nextOrder: number;
  onSelect: (order: number) => void;
  onSelectReview: (reviewId: string) => void;
}) {
  const [activeGroupId, setActiveGroupId] = useState<CatalogGroup["id"]>(RAINBOW_GROUPS[0].id);
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim();
  const activeGroup = CATALOG_GROUPS.find((group) => group.id === activeGroupId) ?? RAINBOW_GROUPS[0];
  const allEntries = useMemo(() => flattenLessonChars(lessons), [lessons]);
  const allSlots = useMemo(() => catalogSlotsFromEntries(allEntries), [allEntries]);
  const reviewSlots = useMemo(() => reviewCatalogSlots(reviewLessons), [reviewLessons]);
  const searchResults =
    normalizedQuery.length > 0
      ? allSlots.filter(
          (slot) =>
            slot.entry &&
            (slot.entry.char.includes(normalizedQuery) ||
              slot.entry.lesson.title.includes(normalizedQuery) ||
              String(slot.entry.lesson.order) === normalizedQuery ||
              String(slot.slotNumber) === normalizedQuery),
        )
      : [];
  const reviewSearchResults =
    normalizedQuery.length > 0
      ? reviewSlots.filter((slot) => {
          const id = reviewSlotId(slot.reviewNumber);
          const label = slot.review ? reviewLessonLabel(slot.review) : `複習${reviewNumberLabel(slot.reviewNumber)}`;
          return (
            id.toLowerCase().includes(normalizedQuery.toLowerCase()) ||
            label.includes(normalizedQuery) ||
            String(slot.reviewNumber) === normalizedQuery ||
            slot.review?.title.includes(normalizedQuery)
          );
        })
      : [];
  const activeGroupSlots = allSlots.filter(
    (slot) => "start" in activeGroup && slot.slotNumber >= activeGroup.start && slot.slotNumber <= activeGroup.end,
  );
  const activeReviewSlots = activeGroup.id === REVIEW_CATALOG_GROUP.id ? reviewSlots : [];

  return (
    <section className="page-panel catalog-page">
      <div className="page-heading">
        <h1>漢字總覽</h1>
        <p>六百字分成六個彩虹區塊，複習課放在獨立複習區。已製作但還沒解鎖的字會暗色顯示；尚未建立的格子才會先保留問號。</p>
      </div>
      <input
        className="search-input"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="搜尋字、課號、字序或 R001"
        aria-label="搜尋字、課號、字序或複習編號"
      />

      {normalizedQuery ? (
        <>
          {searchResults.length > 0 && (
            <CatalogSlotGrid
              slots={searchResults}
              selectedOrder={selectedOrder}
              completedOrders={completedOrders}
              nextOrder={nextOrder}
              onSelect={onSelect}
              emptyText="目前教材裡找不到這個字。"
            />
          )}
          {reviewSearchResults.length > 0 && (
            <>
              <div className="catalog-band-title review-band-title" style={{ "--group-color": REVIEW_CATALOG_GROUP.color } as CSSProperties}>
                <strong>複習區</strong>
                <span>{REVIEW_CATALOG_GROUP.range}</span>
              </div>
              <ReviewCatalogGrid
                slots={reviewSearchResults}
                completedReviewIds={completedReviewIds}
                nextOrder={nextOrder}
                onSelectReview={onSelectReview}
              />
            </>
          )}
          {searchResults.length === 0 && reviewSearchResults.length === 0 && (
            <p className="empty-catalog">目前教材裡找不到這個字或複習課。</p>
          )}
        </>
      ) : (
        <>
          <div className="rainbow-groups" aria-label="彩虹分區">
            {CATALOG_GROUPS.map((group) => {
              const count =
                group.id === REVIEW_CATALOG_GROUP.id
                  ? reviewSlots.filter((slot) => slot.review && slot.review.afterLessonOrder <= nextOrder).length
                  : allSlots.filter(
                      (slot) =>
                        slot.slotNumber >= group.start &&
                        slot.slotNumber <= group.end &&
                        slot.entry &&
                        slot.entry.lesson.order <= nextOrder,
                    ).length;
              return (
                <button
                  key={group.id}
                  className={`rainbow-group${group.id === activeGroupId ? " active" : ""}`}
                  style={{ "--group-color": group.color } as CSSProperties}
                  onClick={() => setActiveGroupId(group.id)}
                >
                  <span>{group.id === REVIEW_CATALOG_GROUP.id ? "複習區" : `${group.label}色字`}</span>
                  <small>{group.range}</small>
                  <small>{count} / {group.id === REVIEW_CATALOG_GROUP.id ? REVIEW_CATALOG_SLOT_COUNT : 100} {group.id === REVIEW_CATALOG_GROUP.id ? "課" : "字"}</small>
                </button>
              );
            })}
          </div>

          <div className="catalog-band-title" style={{ "--group-color": activeGroup.color } as CSSProperties}>
            <strong>{activeGroup.id === REVIEW_CATALOG_GROUP.id ? "複習區" : `${activeGroup.label}色區`}</strong>
            <span>{activeGroup.range}</span>
          </div>

          {activeGroup.id === REVIEW_CATALOG_GROUP.id ? (
            <ReviewCatalogGrid
              slots={activeReviewSlots}
              completedReviewIds={completedReviewIds}
              nextOrder={nextOrder}
              onSelectReview={onSelectReview}
            />
          ) : (
            <CatalogSlotGrid
              slots={activeGroupSlots}
              selectedOrder={selectedOrder}
              completedOrders={completedOrders}
              nextOrder={nextOrder}
              onSelect={onSelect}
              emptyText={`${activeGroup.label}區教材尚未建立。`}
            />
          )}
        </>
      )}
    </section>
  );
}

function CatalogSlotGrid({
  slots,
  selectedOrder,
  completedOrders,
  nextOrder,
  onSelect,
  emptyText,
}: {
  slots: CatalogSlot[];
  selectedOrder: number;
  completedOrders: Set<number>;
  nextOrder: number;
  onSelect: (order: number) => void;
  emptyText: string;
}) {
  if (slots.length === 0) return <p className="empty-catalog">{emptyText}</p>;
  return (
    <div className="catalog-grid" aria-label="課程字目錄">
      {slots.map((slot) => {
        const entry = slot.entry;
        const lesson = entry?.lesson ?? null;
        const built = Boolean(entry && lesson);
        const locked = !lesson || lesson.order > nextOrder;
        const completed = Boolean(lesson && completedOrders.has(lesson.order));
        const active = Boolean(lesson && lesson.order === selectedOrder);
        const revealed = Boolean(entry);
        const slotCode = String(slot.slotNumber).padStart(3, "0");
        const statusText = built ? (locked ? "未解鎖" : completed ? "已完成" : "可練習") : "尚未建立";
        return (
          <button
            key={`catalog-${slot.slotNumber}`}
            className={`catalog-char${active ? " active" : ""}${completed ? " completed" : ""}${
              locked ? " locked" : " revealed"
            }`}
            style={{ "--slot-color": slot.group.color } as CSSProperties}
            disabled={locked}
            onClick={() => lesson && onSelect(lesson.order)}
            aria-label={
              built && lesson && entry
                ? `字序第 ${slot.slotNumber} 字，第 ${lesson.order} 課，${entry.char}，${statusText}`
                : `字序第 ${slot.slotNumber} 字，尚未建立`
            }
          >
            <span>字序 #{slotCode}</span>
            <strong>{revealed && entry ? entry.char : "?"}</strong>
            <small>{built && lesson ? `第${lesson.order}課` : "尚未建立"}</small>
          </button>
        );
      })}
    </div>
  );
}

function ReviewCatalogGrid({
  slots,
  completedReviewIds,
  nextOrder,
  onSelectReview,
}: {
  slots: ReviewCatalogSlot[];
  completedReviewIds: Set<string>;
  nextOrder: number;
  onSelectReview: (reviewId: string) => void;
}) {
  return (
    <div className="catalog-grid review-catalog-grid" aria-label="複習課目錄">
      {slots.map((slot) => {
        const review = slot.review;
        const id = review?.id ?? reviewSlotId(slot.reviewNumber);
        const locked = !review || review.afterLessonOrder > nextOrder;
        const completed = Boolean(review && completedReviewIds.has(review.id));
        const label = review ? reviewLessonLabel(review) : `複習${reviewNumberLabel(slot.reviewNumber)}`;
        const status = review ? (locked ? "未解鎖" : completed ? "已完成" : "可練習") : "預留";
        return (
          <button
            key={`review-catalog-${id}`}
            className={`catalog-char review-catalog-card${completed ? " completed" : ""}${locked ? " locked" : " revealed"}`}
            style={{ "--slot-color": REVIEW_CATALOG_GROUP.color } as CSSProperties}
            disabled={locked}
            onClick={() => review && onSelectReview(review.id)}
            aria-label={`${id}，${label}，${status}`}
          >
            <span>{id}</span>
            <strong>{label}</strong>
            <small>{status}</small>
          </button>
        );
      })}
    </div>
  );
}

function RecordsPage({
  coins,
  stars,
  totalCoinsEarned,
  totalStarsEarned,
  streakDays,
  dailyRecords,
  activeDetail,
  onDetailChange,
  completedCount,
  collectedCount,
}: {
  coins: number;
  stars: number;
  totalCoinsEarned: number;
  totalStarsEarned: number;
  streakDays: number;
  dailyRecords: Record<string, DailyRecord>;
  activeDetail: RecordDetailKind | null;
  onDetailChange: (detail: RecordDetailKind) => void;
  completedCount: number;
  collectedCount: number;
}) {
  const detail = activeDetail ?? "coins";
  const records = sortedDailyRecords(dailyRecords);
  const detailPanelRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!activeDetail) return;
    window.setTimeout(() => {
      detailPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  }, [activeDetail]);

  return (
    <section className="page-panel">
      <div className="page-heading">
        <h1>學習記錄</h1>
        <p>這裡會列每日練習、金幣、星星和連續學習日明細。</p>
      </div>
      <div className="record-grid">
        <StatCard icon="🪙" value={coins} label="金幣" active={detail === "coins"} onClick={() => onDetailChange("coins")} />
        <StatCard icon="⭐" value={stars} label="星星" active={detail === "stars"} onClick={() => onDetailChange("stars")} />
        <StatCard icon="🔥" value={streakDays} label="連續天數" active={detail === "streak"} onClick={() => onDetailChange("streak")} />
        <StatCard icon="✅" value={completedCount} label="已破解課程" />
        <StatCard icon="字" value={collectedCount} label="已收角色" />
      </div>
      <RecordDetailPanel
        panelRef={detailPanelRef}
        detail={detail}
        records={records}
        coins={coins}
        stars={stars}
        totalCoinsEarned={totalCoinsEarned}
        totalStarsEarned={totalStarsEarned}
        streakDays={streakDays}
      />
    </section>
  );
}

function StatCard({
  icon,
  value,
  label,
  active = false,
  onClick,
}: {
  icon: string;
  value: number;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  const contents = (
    <>
      <span>{icon}</span>
      <strong>{value}</strong>
      <small>{label}</small>
    </>
  );
  if (!onClick) return <div className="stat-card">{contents}</div>;
  return (
    <button className={`stat-card stat-card-button${active ? " active" : ""}`} type="button" onClick={onClick}>
      {contents}
    </button>
  );
}

function RecordDetailPanel({
  panelRef,
  detail,
  records,
  coins,
  stars,
  totalCoinsEarned,
  totalStarsEarned,
  streakDays,
}: {
  panelRef: RefObject<HTMLElement | null>;
  detail: RecordDetailKind;
  records: DailyRecord[];
  coins: number;
  stars: number;
  totalCoinsEarned: number;
  totalStarsEarned: number;
  streakDays: number;
}) {
  const title =
    detail === "coins" ? "金幣每日明細" : detail === "stars" ? "星星每日明細" : "連續學習日";
  const emptyText =
    detail === "streak"
      ? "目前只有總連續天數。從今天開始完成課程後，這裡會列出每天的練習日。"
      : "目前只有總數。從今天開始完成課程後，這裡會列出每天賺到多少。";

  return (
    <section ref={panelRef} className="record-detail-panel" aria-live="polite">
      <div className="record-detail-heading">
        <h2>{title}</h2>
        <p>
          {detail === "coins" && `曾經賺過 ${totalCoinsEarned} 個金幣，現在剩下 ${coins} 個。`}
          {detail === "stars" && `曾經賺過 ${totalStarsEarned} 顆星星，現在有 ${stars} 顆。`}
          {detail === "streak" && `目前連續學習 ${streakDays} 天。`}
        </p>
      </div>

      {detail !== "streak" && (
        <div className="record-summary-grid">
          <div className="record-summary-card">
            <small>曾經賺過</small>
            <strong>{detail === "coins" ? totalCoinsEarned : totalStarsEarned}</strong>
          </div>
          <div className="record-summary-card">
            <small>{detail === "coins" ? "現在剩下" : "現在有"}</small>
            <strong>{detail === "coins" ? coins : stars}</strong>
          </div>
        </div>
      )}

      {records.length === 0 ? (
        <p className="record-empty">{emptyText}</p>
      ) : (
        <div className="record-detail-list">
          {records.map((record) => (
            <article key={record.date} className="record-detail-row">
              <div>
                <strong>{formatRecordDate(record.date)}</strong>
                <small>
                  {record.lessonOrders.length > 0
                    ? `完成第 ${record.lessonOrders.join("、")} 課`
                    : "有學習紀錄"}
                </small>
              </div>
              <div className="record-detail-values">
                {detail !== "stars" && <span>🪙 +{record.coinsEarned}</span>}
                {detail !== "coins" && <span>⭐ +{record.starsEarned}</span>}
                {detail === "streak" && <span>🔥 有練習</span>}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function NarrationLine({
  children,
  text,
  target = null,
  onSpeakStart,
  onSpeakEnd,
  className = "",
}: {
  children: ReactNode;
  text: string;
  target?: SpeechTarget;
  onSpeakStart?: (target: SpeechTarget) => void;
  onSpeakEnd?: (target: SpeechTarget) => void;
  className?: string;
}) {
  async function handleSpeak() {
    onSpeakStart?.(target);
    await speakGuide(text);
    onSpeakEnd?.(target);
  }

  return (
    <p className={`narration-line ${className}`.trim()}>
      <button className="speak-button" type="button" aria-label="播放說明" onClick={handleSpeak}>
        ▶
      </button>
      <span>{children}</span>
    </p>
  );
}

function SettingsPage({
  accountUser,
  accountAuthChecked,
  accountSyncStatus,
  accountSyncMessage,
  accountDeviceId,
  accountDevices,
  accountProfiles,
  activeProfileId,
  onProfileChange,
  onRenameProfile,
  onAccountSignIn,
  onAccountSignOut,
  onDeactivateAccountDevice,
}: {
  accountUser: CloudAccountUser | null;
  accountAuthChecked: boolean;
  accountSyncStatus: CloudSyncStatus;
  accountSyncMessage: string;
  accountDeviceId: string;
  accountDevices: CloudAccountDeviceRecord[];
  accountProfiles: CloudProfileRecord[];
  activeProfileId: string;
  onProfileChange: (profileId: string) => void;
  onRenameProfile: (profileId: string, label: string) => void;
  onAccountSignIn: () => void;
  onAccountSignOut: () => void;
  onDeactivateAccountDevice: (deviceId: string) => void;
}) {
  const statusLabel: Record<CloudSyncStatus, string> = {
    idle: "未連線",
    loading: "讀取中",
    saving: "同步中",
    synced: "已同步",
    error: "需處理",
  };
  const activeProfileCount = accountProfiles.filter((profile) => profile.active).length;

  return (
    <section className="page-panel settings-page">
      <div className="page-heading">
        <h1>設定</h1>
      </div>

      <div className="settings-grid">
        <div className="settings-block">
          <div className="settings-block-heading">
            <h2>帳號同步</h2>
            {accountUser && <button className="settings-link-button" onClick={onAccountSignOut}>登出</button>}
          </div>
          <p className="settings-help">第一個是目前登入帳號。下面三個學習檔案都屬於這個帳號；任何手機或平板登入同一個帳號後，都可以切換這三份進度。</p>
          {accountUser ? (
            <>
              <div className="account-card">
                <span>目前登入帳號</span>
                <strong>Google 帳號</strong>
                <span>{accountUser.email}</span>
              </div>
              {accountProfiles.length > 0 && (
                <>
                  <div className="profile-list-heading">
                    <strong>這個帳號的學習檔案</strong>
                    <span>{activeProfileCount} / {MAX_ACCOUNT_PROFILES}</span>
                  </div>
                  <div className="profile-manage-list">
                    {accountProfiles.map((profile, index) => {
                      const selected = profile.profileId === activeProfileId;
                      return (
                        <div className={`profile-manage-row${selected ? " selected" : ""}`} key={profile.profileId}>
                          <span className="profile-row-index">{DEFAULT_PROFILE_LABELS[index] ?? `學習檔案${index + 1}`}</span>
                          <input
                            className="settings-input plain"
                            defaultValue={profile.label || DEFAULT_PROFILE_LABELS[index] || `學習檔案${index + 1}`}
                            onBlur={(event) => onRenameProfile(profile.profileId, event.target.value)}
                            aria-label={`修改${DEFAULT_PROFILE_LABELS[index] ?? `學習檔案${index + 1}`}名稱`}
                          />
                          <button
                            className="settings-link-button"
                            type="button"
                            disabled={selected}
                            onClick={() => onProfileChange(profile.profileId)}
                          >
                            {selected ? "目前使用" : "使用這個"}
                          </button>
                        </div>
                      );
                    })}
                    {Array.from({ length: Math.max(0, MAX_ACCOUNT_PROFILES - accountProfiles.length) }).map((_, index) => (
                      <div className="profile-manage-row pending" key={`pending-profile-${index}`}>
                        <span className="profile-row-index">
                          {DEFAULT_PROFILE_LABELS[accountProfiles.length + index] ?? `學習檔案${accountProfiles.length + index + 1}`}
                        </span>
                        <input
                          className="settings-input plain"
                          value="正在建立"
                          readOnly
                          disabled
                          aria-label="正在建立學習檔案"
                        />
                        <button className="settings-link-button" type="button" disabled>
                          等待中
                        </button>
                      </div>
                    ))}
                  </div>
                  <p className="settings-help">點學習檔案名稱就可以直接改名。切換後，這台裝置會改用該檔案的金幣、星星、課程進度和收藏。</p>
                </>
              )}
              <div className="device-id-row">
                <span>系統裝置 ID</span>
                <code>{accountDeviceId}</code>
                <small>一般使用者不需要命名裝置。系統只用這個 ID 判斷同一個帳號登入了哪些手機或平板。</small>
              </div>
              <div className={`sync-status sync-status-${accountSyncStatus}`}>
                <strong>{statusLabel[accountSyncStatus]}</strong>
                <span>{accountSyncMessage}</span>
              </div>
              {accountDevices.length > 0 && (
                <div className="account-device-list" aria-label="帳號裝置清單">
                  {accountDevices.map((device) => {
                    const isCurrent = device.deviceId === accountDeviceId;
                    return (
                      <div className={`account-device-row${device.active ? "" : " inactive"}`} key={device.deviceId}>
                        <span>
                          <strong>{isCurrent ? "這台裝置" : "其他裝置"}</strong>
                          <small>{isCurrent ? "目前正在使用" : device.active ? "已啟用" : "已停用"}</small>
                        </span>
                        {!isCurrent && device.active && (
                          <button className="settings-link-button danger" onClick={() => onDeactivateAccountDevice(device.deviceId)}>
                            停用
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            <>
              <button className="btn account-sign-in-button" disabled={!accountAuthChecked || accountSyncStatus === "loading"} onClick={onAccountSignIn}>
                {accountAuthChecked ? "用 Google 登入" : "讀取登入狀態"}
              </button>
              <div className={`sync-status sync-status-${accountSyncStatus}`}>
                <strong>{statusLabel[accountSyncStatus]}</strong>
                <span>{accountSyncMessage}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function GachaPage({
  coins,
  ownedCharacters,
  characterHearts,
  duplicateGachaStreak,
  lastResult,
  onDraw,
  onOpenRealm,
  onOpenCharacter,
}: {
  coins: number;
  ownedCharacters: Record<string, number>;
  characterHearts: Record<string, number>;
  duplicateGachaStreak: number;
  lastResult: GachaDrawResult | null;
  onDraw: () => void;
  onOpenRealm: (realmId: RealmId) => void;
  onOpenCharacter: (character: CollectibleCharacter) => void;
}) {
  const [drawing, setDrawing] = useState(false);
  const realmId = activeGachaRealm(ownedCharacters);
  const realm = CREATURE_REALMS.find((candidate) => candidate.id === realmId) ?? CREATURE_REALMS[0];
  const collected = realmOwnedCount(realm.id, ownedCharacters);
  const total = realmTotalCount(realm.id);
  const canDraw = coins >= 10;
  const missingCount = charactersForRealm(realm.id).filter((character) => ownedCount(ownedCharacters, character.characterId) === 0).length;
  const pityCount = Math.min(5, duplicateGachaStreak);
  const nextIsGuaranteed = pityCount >= 5 && missingCount > 0;

  function handleDraw() {
    if (!canDraw || drawing) return;
    setDrawing(true);
    playStartChime();
    void speakGuide("轉蛋開始，看看是哪一個角色跑出來。");
    window.setTimeout(() => onDraw(), 520);
    window.setTimeout(() => setDrawing(false), 900);
  }

  return (
    <section className="page-panel gacha-page">
      <div className="page-heading">
        <h1>轉蛋</h1>
        <p>每次轉蛋需要十個金幣。先收集地上的生物，再前往海裡、天空和外太空。</p>
      </div>

      <div className="gacha-machine gacha-action-card" style={{ "--realm-color": realm.color } as CSSProperties}>
        <div className="gacha-stats-row" aria-label="轉蛋狀態">
          <div>
            <strong>金幣 {coins}</strong>
            <span>每次 10 枚</span>
          </div>
          <div>
            <strong>{collected} / {total}</strong>
            <span>{realm.shortLabel}進度</span>
          </div>
        </div>

        <div className={`gacha-stage${drawing ? " drawing" : ""}`}>
          {lastResult ? (
            <button
              type="button"
              className="gacha-stage-result"
              onClick={() => {
                playStartChime();
                onOpenCharacter(lastResult.character);
              }}
            >
              {lastResult.isNew && <span className="new-ribbon">NEW</span>}
              <CreatureAvatar character={lastResult.character} owned large hearts={heartCount(characterHearts, lastResult.character.characterId)} />
              <strong>{lastResult.character.name}{lastResult.character.familyRoleLabel}</strong>
              <small>{lastResult.guaranteedNew ? "保底新角色" : lastResult.isNew ? "新角色" : `已遇見 ${ownedCount(ownedCharacters, lastResult.character.characterId)} 次`}</small>
              <span className="gacha-stage-link">點我去看角色</span>
            </button>
          ) : (
            <div className="gacha-stage-gift" aria-hidden>
              <span>🎁</span>
            </div>
          )}
        </div>

        <button className={`btn gacha-draw-button${drawing ? " starting" : ""}`} disabled={!canDraw || drawing} onClick={handleDraw}>
          <span>{coins < 10 ? "金幣不夠" : drawing ? "打開中" : "轉蛋一次"}</span>
          <small>10 金幣</small>
        </button>

        <div className="gacha-copy">
          <h2>{realm.label}</h2>
          <p>{realm.description}</p>
          <small>{nextIsGuaranteed ? "下一抽保證新角色" : `保底進度 ${pityCount} / 5`}</small>
        </div>
      </div>

      <div className="realm-track gacha-progress-track" aria-label="蒐集進度">
        {CREATURE_REALMS.map((candidate) => {
          const unlocked = realmUnlocked(candidate.id, ownedCharacters);
          const realmCount = realmOwnedCount(candidate.id, ownedCharacters);
          const realmTotal = realmTotalCount(candidate.id);
          return (
            <button
              type="button"
              key={candidate.id}
              className={`realm-card${candidate.id === realm.id ? " active" : ""}${unlocked ? "" : " locked"}`}
              style={{ "--realm-color": candidate.color } as CSSProperties}
              onClick={() => {
                playStartChime();
                onOpenRealm(candidate.id);
              }}
            >
              <span className="realm-icon" aria-hidden>{candidate.icon}</span>
              <strong>{candidate.label}</strong>
              <span>{realmCount} / {realmTotal}</span>
              {!unlocked && <small>還沒解鎖</small>}
            </button>
          );
        })}
      </div>
    </section>
  );
}

function CollectionPage({
  stars,
  ownedCharacters,
  characterHearts,
  seenCharacterInteractions,
  focus,
  onAddHeart,
  onInteractionSeen,
  onOpenGacha,
}: {
  stars: number;
  ownedCharacters: Record<string, number>;
  characterHearts: Record<string, number>;
  seenCharacterInteractions: Record<string, number[]>;
  focus: CollectionFocus;
  onAddHeart: (characterId: string) => void;
  onInteractionSeen: (characterId: string, index: number) => void;
  onOpenGacha: () => void;
}) {
  const [selectedRealm, setSelectedRealm] = useState<RealmId>(focus.realmId);
  const [selectedCharacterId, setSelectedCharacterId] = useState<string | null>(null);
  const [interactionMessage, setInteractionMessage] = useState("");
  const realm = CREATURE_REALMS.find((candidate) => candidate.id === selectedRealm) ?? CREATURE_REALMS[0];
  const unlocked = realmUnlocked(realm.id, ownedCharacters);
  const visibleRealm = realm;
  const visibleSpecies = CREATURE_SPECIES.filter((species) => species.realmId === visibleRealm.id);
  const collected = realmOwnedCount(visibleRealm.id, ownedCharacters);
  const total = realmTotalCount(visibleRealm.id);
  const firstOwnedCharacter = charactersForRealm(visibleRealm.id).find((character) => ownedCount(ownedCharacters, character.characterId) > 0);
  const selectedCharacter = selectedCharacterId ? COLLECTIBLE_BY_ID.get(selectedCharacterId) : undefined;
  const selectedOwned = selectedCharacter ? ownedCount(ownedCharacters, selectedCharacter.characterId) > 0 : false;
  const selectedHearts = selectedCharacter ? heartCount(characterHearts, selectedCharacter.characterId) : 0;

  useEffect(() => {
    setSelectedRealm(focus.realmId);
    setSelectedCharacterId(focus.characterId);
    setInteractionMessage("");
    const focusedCharacter = focus.characterId ? COLLECTIBLE_BY_ID.get(focus.characterId) : null;
    if (focusedCharacter) {
      void speakGuide(`這是${focusedCharacter.name}${focusedCharacter.familyRoleLabel}。可以加愛心，也可以看下面的角色互動。`);
    } else {
      void speakGuide(realmGuideText(focus.realmId, ownedCharacters));
    }
  }, [focus, ownedCharacters]);

  useEffect(() => {
    if (selectedCharacter && selectedCharacter.realmId !== visibleRealm.id) {
      setSelectedCharacterId(null);
      setInteractionMessage("");
    }
  }, [selectedCharacter, visibleRealm.id]);

  function handleInteract(character: CollectibleCharacter, interaction: CharacterInteraction, index: number) {
    setInteractionMessage(interaction.message);
    onInteractionSeen(character.characterId, index);
    playStartChime();
    void speakGuide(`${character.name}${character.familyRoleLabel}說，${interaction.message}`);
  }

  if (selectedCharacter && selectedOwned) {
    return (
      <section className="page-panel collection-page character-page">
        <div className="character-page-topbar">
          <button
            className="btn character-back-button"
            type="button"
            onClick={() => {
              setSelectedCharacterId(null);
              setInteractionMessage("");
              playStartChime();
              void speakGuide(`回到${visibleRealm.label}的角色收藏。`);
            }}
          >
            ← 回角色收藏
          </button>
          <button
            className="btn collection-gacha-link"
            type="button"
            onClick={() => {
              playStartChime();
              onOpenGacha();
            }}
          >
            <span aria-hidden>🎁</span>
            去轉蛋
          </button>
        </div>
        <CharacterInteractionPanel
          character={selectedCharacter}
          hearts={selectedHearts}
          stars={stars}
          seenIndexes={seenCharacterInteractions[selectedCharacter.characterId] ?? []}
          message={interactionMessage}
          canAddHeart={stars >= 3 && selectedHearts < 10}
          onAddHeart={() => onAddHeart(selectedCharacter.characterId)}
          onInteract={(interaction, index) => handleInteract(selectedCharacter, interaction, index)}
        />
      </section>
    );
  }

  return (
    <section className="page-panel collection-page">
      <div className="page-heading collection-page-heading">
        <div>
          <h1>角色收藏</h1>
          <p>每一種生物都有九個家人。用星星增加角色好感度，三顆星星可以加一顆愛心。</p>
        </div>
        <button
          className="btn collection-gacha-link"
          type="button"
          onClick={() => {
            playStartChime();
            onOpenGacha();
          }}
        >
          <span aria-hidden>🎁</span>
          去轉蛋
        </button>
      </div>

      <div className="collection-tabs" role="tablist" aria-label="角色區塊">
        {CREATURE_REALMS.map((candidate) => {
          const candidateUnlocked = realmUnlocked(candidate.id, ownedCharacters);
          return (
            <button
              key={candidate.id}
              className={`collection-tab${visibleRealm.id === candidate.id ? " active" : ""}${candidateUnlocked ? "" : " locked"}`}
              style={{ "--realm-color": candidate.color } as CSSProperties}
              onClick={() => {
                setSelectedRealm(candidate.id);
                setSelectedCharacterId(null);
                setInteractionMessage("");
                playStartChime();
                void speakGuide(realmGuideText(candidate.id, ownedCharacters));
              }}
            >
              <span className="realm-icon" aria-hidden>{candidate.icon}</span>
              <strong>{candidate.shortLabel}</strong>
              <small>{realmOwnedCount(candidate.id, ownedCharacters)} / {realmTotalCount(candidate.id)}</small>
              {!candidateUnlocked && <small>未解鎖</small>}
            </button>
          );
        })}
      </div>

      <div className="collection-summary" style={{ "--realm-color": visibleRealm.color } as CSSProperties}>
        <div>
          <h2>{visibleRealm.label}</h2>
          <p>{visibleRealm.description}</p>
        </div>
        <strong>{collected} / {total}</strong>
        <span className="collection-stars">星星：{stars}</span>
      </div>

      {!unlocked && (
        <div className="collection-helper locked-note" style={{ "--realm-color": visibleRealm.color } as CSSProperties}>
          <strong>這一區還沒解鎖。</strong>
          <span>{realmGuideText(visibleRealm.id, ownedCharacters)}</span>
        </div>
      )}

      {!selectedCharacter && firstOwnedCharacter && (
        <div className="collection-helper" style={{ "--realm-color": visibleRealm.color } as CSSProperties}>
          <strong>請點下面有顏色的角色。</strong>
          <span>點進去以後，可以加愛心，也可以看角色互動。</span>
        </div>
      )}

      <div className="species-collection-list" aria-label={`${visibleRealm.label}角色`}>
        {visibleSpecies.map((species) => {
          const speciesCharacters = FAMILY_ROLES.map((role) => COLLECTIBLE_BY_ID.get(`${species.realmId}-${species.id}-${role.id}`)).filter(
            (character): character is CollectibleCharacter => Boolean(character),
          );
          const speciesOwnedCount = speciesCharacters.filter((character) => ownedCount(ownedCharacters, character.characterId) > 0).length;
          return (
            <section key={species.id} className="species-section" style={{ "--realm-color": visibleRealm.color } as CSSProperties}>
              <div className="species-heading">
                <span aria-hidden>{species.icon}</span>
                <strong>{species.name}</strong>
                <small>{speciesOwnedCount} / {FAMILY_ROLES.length}</small>
              </div>
              <div className="species-character-grid">
                {speciesCharacters.map((character) => {
                  const count = ownedCount(ownedCharacters, character.characterId);
                  return (
                    <CollectibleCard
                      key={character.characterId}
                      character={character}
                      owned={count > 0}
                      duplicateCount={count}
                      hearts={heartCount(characterHearts, character.characterId)}
                      canAddHeart={stars >= 3 && heartCount(characterHearts, character.characterId) < 10}
                      onAddHeart={() => onAddHeart(character.characterId)}
                      selected={selectedCharacter?.characterId === character.characterId}
                      onSelect={() => {
                        if (count > 0) {
                          setSelectedCharacterId(character.characterId);
                          setInteractionMessage("");
                          playStartChime();
                          void speakGuide(`這是${character.name}${character.familyRoleLabel}。可以加愛心，也可以看下面的角色互動。`);
                        }
                      }}
                    />
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}

function CollectibleCard({
  character,
  owned,
  duplicateCount,
  hearts,
  canAddHeart,
  selected,
  onAddHeart,
  onSelect,
}: {
  character: CollectibleCharacter;
  owned: boolean;
  duplicateCount: number;
  hearts: number;
  canAddHeart: boolean;
  selected: boolean;
  onAddHeart: () => void;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={`collectible-card${owned ? " owned" : " empty"}${selected ? " selected" : ""}`}
      style={{ "--realm-color": realmColor(character.realmId) } as CSSProperties}
      onClick={onSelect}
      disabled={!owned}
    >
      <CreatureAvatar character={character} owned={owned} hearts={hearts} />
      <strong>{owned ? `${character.name}${character.familyRoleLabel}` : "還沒遇見"}</strong>
      <small>{owned && duplicateCount > 1 ? `遇見 ${duplicateCount} 次` : owned ? character.familyRoleLabel : "???"}</small>
      {owned && (
        <>
          <div className="heart-meter" aria-label={`好感度 ${hearts} / 10`}>
            {Array.from({ length: 10 }, (_, index) => (
              <span key={index} className={index < hearts ? "filled" : ""}>♥</span>
            ))}
          </div>
          <span
            role="button"
            tabIndex={canAddHeart ? 0 : -1}
            className={`heart-button${canAddHeart ? "" : " disabled"}`}
            onClick={(event) => {
              event.stopPropagation();
              if (canAddHeart) onAddHeart();
            }}
            onKeyDown={(event) => {
              if (!canAddHeart || (event.key !== "Enter" && event.key !== " ")) return;
              event.preventDefault();
              event.stopPropagation();
              onAddHeart();
            }}
          >
            {hearts >= 10 ? "愛心滿了" : "加愛心"}
          </span>
        </>
      )}
    </button>
  );
}

function CharacterInteractionPanel({
  character,
  hearts,
  stars,
  seenIndexes,
  message,
  canAddHeart,
  onAddHeart,
  onInteract,
}: {
  character: CollectibleCharacter;
  hearts: number;
  stars: number;
  seenIndexes: number[];
  message: string;
  canAddHeart: boolean;
  onAddHeart: () => void;
  onInteract: (interaction: CharacterInteraction, index: number) => void;
}) {
  const interactions = characterInteractions(character);
  return (
    <section className="character-detail-panel" style={{ "--realm-color": realmColor(character.realmId) } as CSSProperties}>
      <div className="character-detail-main">
        <CreatureAvatar character={character} owned large hearts={hearts} />
        <div>
          <span className="mini-label">角色個人頁</span>
          <h2>{character.name}{character.familyRoleLabel}</h2>
          <div className="heart-meter large" aria-label={`好感度 ${hearts} / 10`}>
            {Array.from({ length: 10 }, (_, index) => (
              <span key={index} className={index < hearts ? "filled" : ""}>♥</span>
            ))}
          </div>
          <p>星星：{stars}。三顆星星可以加一顆愛心。</p>
        </div>
        <button className="btn character-heart-button" disabled={!canAddHeart} onClick={onAddHeart}>
          {hearts >= 10 ? "愛心滿了" : "加一顆愛心"}
        </button>
      </div>

      {message && (
        <div className="character-message">
          <strong>{character.name}{character.familyRoleLabel}說：</strong>
          <span>{message}</span>
        </div>
      )}

      <div className="interaction-grid">
        {interactions.map((interaction, index) => {
          const unlocked = hearts >= interaction.heart;
          const unseen = unlocked && !seenIndexes.includes(index);
          return (
            <button
              key={`${character.characterId}-${interaction.heart}`}
              type="button"
              className={`interaction-card${unlocked ? " unlocked" : " locked"}${unseen ? " unseen" : ""}`}
              disabled={!unlocked}
              onClick={() => onInteract(interaction, index)}
            >
              {unseen && <span className="unseen-dot">新</span>}
              <span className="interaction-icon">{unlocked ? interaction.icon : "🔒"}</span>
              <strong>{interaction.label}</strong>
              <small>{interaction.heart} 顆愛心</small>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function CreatureAvatar({
  character,
  owned,
  large = false,
  hearts = 0,
}: {
  character: CollectibleCharacter;
  owned: boolean;
  large?: boolean;
  hearts?: number;
}) {
  const accessory = FAMILY_ROLE_ACCESSORY[character.familyRoleId];
  const mood = characterMood(hearts);
  const imageSrc = owned ? character.imageSrc : undefined;
  return (
    <div className={`creature-avatar${large ? " large" : ""}${owned ? "" : " silhouette"}${imageSrc ? " illustrated" : ""}`}>
      {imageSrc ? (
        <img className="creature-image" src={assetUrl(imageSrc)} alt="" />
      ) : (
        <span className="creature-icon" aria-hidden>{owned ? character.icon : "?"}</span>
      )}
      {owned && !imageSrc && <span className="role-accessory" aria-hidden>{accessory}</span>}
      {owned && <span className="mood-badge" aria-hidden>{mood}</span>}
      <span className="family-badge">{owned ? character.familyRoleShortLabel : ""}</span>
    </div>
  );
}

function LessonPanel({
  requireLastAnswer,
  lesson,
  lessons,
  completed,
  locked,
  hasNext,
  session,
  unitBadge,
  unitTitle,
  unitIntro,
  completedPillLabel,
  isReview = false,
  onSessionChange,
  onReward,
  onComplete,
  onExit,
}: {
  lesson: Lesson;
  lessons: Lesson[];
  completed: boolean;
  locked: boolean;
  hasNext: boolean;
  requireLastAnswer: boolean;
  session?: CloudLessonSessionSnapshot;
  unitBadge?: string;
  unitTitle?: string;
  unitIntro?: string;
  completedPillLabel?: string;
  isReview?: boolean;
  onSessionChange: (lessonId: string, session: CloudLessonSessionSnapshot) => void;
  onReward: (rewards: LessonReward) => boolean;
  onComplete: (destination: LessonDestination) => void;
  onExit: () => void;
}) {
  const initialDefaultStage = isReview ? 3 : 1;
  const initialMaxStage = lesson.sentenceGames?.length ? 4 : 3;
  const newChars = useMemo(() => lessonChars(lesson), [lesson]);
  const replaySessionForStage = useCallback((stage: number): CloudLessonSessionSnapshot => {
    return {
      activeStage: stage,
      heardChars: stage > 1 ? newChars : [],
      findUnlocked: isReview || stage > 2,
      practiceDoneCount: stage > 3 ? 1 : 0,
      gameDoneCount: 0,
      pictureCurrentIndex: 0,
      pictureCompletedSentenceIds: stage > 3 ? lesson.sentences.map((sentence) => sentence.id) : [],
    };
  }, [isReview, lesson.sentences, newChars]);

  const initialSession = completed && !locked ? replaySessionForStage(initialDefaultStage) : session;
  const [heardChars, setHeardChars] = useState<Set<string>>(() => new Set(initialSession?.heardChars ?? []));
  const [spotlightChar, setSpotlightChar] = useState<string | null>(null);
  const [findUnlocked, setFindUnlocked] = useState(isReview || initialSession?.findUnlocked || false);
  const [practiceDoneCount, setPracticeDoneCount] = useState(initialSession?.practiceDoneCount ?? 0);
  const [gameDoneCount, setGameDoneCount] = useState(initialSession?.gameDoneCount ?? 0);
  const [pictureCurrentIndex, setPictureCurrentIndex] = useState(initialSession?.pictureCurrentIndex ?? 0);
  const [pictureCompletedSentenceIds, setPictureCompletedSentenceIds] = useState<string[]>(initialSession?.pictureCompletedSentenceIds ?? []);
  const [activeStage, setActiveStage] = useState(clampInteger(initialSession?.activeStage, initialDefaultStage, initialMaxStage, initialDefaultStage));
  const [advancingStage, setAdvancingStage] = useState<number | null>(null);
  const [speakingTarget, setSpeakingTarget] = useState<SpeechTarget>(null);
  const [rewardState, setRewardState] = useState<"waiting" | "ready" | "claiming" | "claimed">("waiting");
  const [resetVersion, setResetVersion] = useState(0);
  const appliedSessionKeyRef = useRef("");
  const skipNextSessionSaveRef = useRef(false);
  const advanceRunRef = useRef(0);
  const speechRunRef = useRef(0);
  const hearRunRef = useRef(0);
  const panelRef = useRef<HTMLElement | null>(null);
  const rewardPanelRef = useRef<HTMLElement | null>(null);
  const soundUnlocked = isReview || newChars.every((char) => heardChars.has(char));
  const zhuyinMap = useMemo(() => buildZhuyinMap(lessons, lesson.order), [lessons, lesson.order]);
  const usesSentenceGames = Boolean(lesson.sentenceGames?.length);
  const configuredRequiredRounds = Number.isFinite(lesson.requiredRounds)
    ? lesson.requiredRounds
    : lesson.sentenceGames?.length ?? 0;
  const requiredGameRounds = usesSentenceGames
    ? Math.min(configuredRequiredRounds, lesson.sentenceGames?.length ?? 0)
    : 0;
  const pictureDone = practiceDoneCount >= 1;
  const gamesDone = !usesSentenceGames || gameDoneCount >= requiredGameRounds;
  const lessonReady = soundUnlocked && findUnlocked && pictureDone && gamesDone;
  const rewardPanelVisible = lessonReady || rewardState === "claiming" || rewardState === "claimed";
  const progressSteps = isReview ? [pictureDone, ...(usesSentenceGames ? [gamesDone] : [])] : [soundUnlocked, findUnlocked, pictureDone, ...(usesSentenceGames ? [gamesDone] : [])];
  const availableStages = isReview ? (usesSentenceGames ? [3, 4] : [3]) : usesSentenceGames ? [1, 2, 3, 4] : [1, 2, 3];
  const lessonReward = { coins: 30, stars: 12 };
  const lessonIntro = unitIntro ?? lessonIntroText(lesson);
  const hearPrompt = hearPromptText(lesson);
  const reviewToGameText = "句子都聽完了。請按下面紅色的大按鈕，進入第二階段的練習。";

  function visibleStageLabel(stage: number): string {
    if (!isReview) return stageLabel(stage);
    const visibleStage = stage === 4 ? 2 : 1;
    return stageLabel(visibleStage);
  }

  useEffect(() => {
    if (locked) return;
    return startLessonAssetPreload(lesson);
  }, [lesson, locked]);

  useEffect(() => {
    const normalizedSession: CloudLessonSessionSnapshot =
      completed && !locked && appliedSessionKeyRef.current === ""
        ? replaySessionForStage(initialDefaultStage)
        : {
            activeStage: clampInteger(session?.activeStage, initialDefaultStage, usesSentenceGames ? 4 : 3, initialDefaultStage),
            heardChars: session?.heardChars ?? [],
            findUnlocked: isReview || session?.findUnlocked || false,
            practiceDoneCount: session?.practiceDoneCount ?? 0,
            gameDoneCount: session?.gameDoneCount ?? 0,
            pictureCurrentIndex: session?.pictureCurrentIndex ?? 0,
            pictureCompletedSentenceIds: session?.pictureCompletedSentenceIds ?? [],
          };
    const sessionKey = JSON.stringify([lesson.id, normalizedSession]);
    if (appliedSessionKeyRef.current === sessionKey) return;
    appliedSessionKeyRef.current = sessionKey;
    skipNextSessionSaveRef.current = true;
    setHeardChars(new Set(normalizedSession.heardChars));
    setFindUnlocked(normalizedSession.findUnlocked);
    setPracticeDoneCount(normalizedSession.practiceDoneCount);
    setGameDoneCount(normalizedSession.gameDoneCount);
    setPictureCurrentIndex(normalizedSession.pictureCurrentIndex);
    setPictureCompletedSentenceIds(normalizedSession.pictureCompletedSentenceIds);
    setActiveStage(clampInteger(normalizedSession.activeStage, initialDefaultStage, usesSentenceGames ? 4 : 3, initialDefaultStage));
    setAdvancingStage(null);
    setSpeakingTarget(null);
  }, [completed, initialDefaultStage, isReview, lesson.id, locked, replaySessionForStage, session, usesSentenceGames]);

  useEffect(() => {
    if (locked) return;
    const nextSession = {
      activeStage,
      heardChars: [...heardChars],
      findUnlocked,
      practiceDoneCount,
      gameDoneCount,
      pictureCurrentIndex,
      pictureCompletedSentenceIds,
    };
    if (skipNextSessionSaveRef.current) {
      skipNextSessionSaveRef.current = false;
      return;
    }
    appliedSessionKeyRef.current = JSON.stringify([lesson.id, nextSession]);
    onSessionChange(lesson.id, nextSession);
  }, [
    activeStage,
    findUnlocked,
    gameDoneCount,
    heardChars,
    lesson.id,
    locked,
    onSessionChange,
    pictureCompletedSentenceIds,
    pictureCurrentIndex,
    practiceDoneCount,
  ]);

  useEffect(() => {
    if (locked) return;
    void speakForTarget(isReview ? "lesson" : "stage1", isReview ? lessonIntro : `${lessonIntro} ${hearPrompt}`);
  }, [isReview, lesson.id, lessonIntro, hearPrompt, locked]);

  useEffect(() => {
    let firstFrame = 0;
    let secondFrame = 0;
    firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        const panel = panelRef.current;
        const target =
          panel?.querySelector<HTMLElement>(".stage-advance-panel.active-block") ??
          panel?.querySelector<HTMLElement>(".lesson-block.active-block") ??
          panel;
        if (target) {
          const extraBottomInset = target.classList.contains("stage-advance-panel") ? 240 : 0;
          scrollActiveLessonWorkIntoView(target, { extraBottomInset });
        }
      });
    });
    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
    };
  }, [lesson.id, activeStage, advancingStage]);

  useEffect(() => {
    if ((rewardState !== "claiming" && rewardState !== "claimed") || !rewardPanelVisible) return;
    let firstFrame = 0;
    let secondFrame = 0;
    firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        const target =
          rewardState === "claimed"
            ? rewardPanelRef.current?.querySelector<HTMLElement>(".reward-actions") ?? rewardPanelRef.current
            : rewardPanelRef.current?.querySelector<HTMLElement>(".reward-animation") ?? rewardPanelRef.current;
        if (target) scrollActiveLessonWorkIntoView(target, { extraBottomInset: 240 });
      });
    });
    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
    };
  }, [rewardPanelVisible, rewardState]);

  useEffect(() => {
    if (soundUnlocked && activeStage === 1) void speakForTarget("advance2", GUIDE_TEXT.toStageTwo);
  }, [soundUnlocked, activeStage]);

  useEffect(() => {
    if (activeStage === 2 && !findUnlocked) void speakForTarget("stage2", GUIDE_TEXT.blockFind);
  }, [activeStage, findUnlocked]);

  useEffect(() => {
    if (findUnlocked && activeStage === 2) {
      playCelebrateChime();
      void speakForTarget("advance3", `${GUIDE_TEXT.findComplete} ${GUIDE_TEXT.toStageThree}`);
    }
  }, [findUnlocked, activeStage]);

  useEffect(() => {
    if (activeStage === 3 && !pictureDone) {
      void speakForTarget("stage3", GUIDE_TEXT.blockPicture);
    }
  }, [activeStage, pictureDone]);

  useEffect(() => {
    if (pictureDone && usesSentenceGames && activeStage === 3) {
      void speakForTarget("advance4", isReview ? reviewToGameText : GUIDE_TEXT.toStageFour);
    }
  }, [isReview, pictureDone, reviewToGameText, usesSentenceGames, activeStage]);

  useEffect(() => {
    if (lessonReady && rewardState === "waiting") {
      if (completed) {
        setRewardState("claimed");
        void speakForTarget(usesSentenceGames ? "stage4" : "stage3", hasNext ? "這一課已經練完了。要下一課，按紅色按鈕；要回入口，按白色按鈕。" : "這一課已經練完了。要回首頁，按白色按鈕。");
      } else {
        setRewardState("ready");
        void speakForTarget(usesSentenceGames ? "stage4" : "stage3", GUIDE_TEXT.rewardReady);
      }
    }
  }, [completed, lessonReady, rewardState, usesSentenceGames, hasNext]);

  async function speakForTarget(target: SpeechTarget, text: string) {
    const runId = speechRunRef.current + 1;
    speechRunRef.current = runId;
    setSpeakingTarget(target);
    await speakGuide(text);
    if (speechRunRef.current !== runId) return;
    setSpeakingTarget((current) => (current === target ? null : current));
  }

  function activeBlock(stage: number) {
    return speakingTarget === `stage${stage}` || (!speakingTarget && activeStage === stage);
  }

  function activeAdvance(stage: number) {
    return speakingTarget === `advance${stage}` || advancingStage === stage;
  }

  function resetCompletedLessonStage(stage: number) {
    const replaySession = replaySessionForStage(stage);
    setHeardChars(new Set(replaySession.heardChars));
    setFindUnlocked(replaySession.findUnlocked);
    setPracticeDoneCount(replaySession.practiceDoneCount);
    setGameDoneCount(replaySession.gameDoneCount);
    setPictureCurrentIndex(replaySession.pictureCurrentIndex);
    setPictureCompletedSentenceIds(replaySession.pictureCompletedSentenceIds);
    setRewardState("waiting");
    setResetVersion((version) => version + 1);
  }

  function restartCompletedLesson() {
    advanceRunRef.current += 1;
    stopPlayback();
    resetCompletedLessonStage(initialDefaultStage);
    setActiveStage(initialDefaultStage);
    setAdvancingStage(null);
    setSpeakingTarget(null);
  }

  function handleStageJump(stage: number) {
    if (locked || !availableStages.includes(stage)) return;
    if (activeStage === stage && !completed) return;
    advanceRunRef.current += 1;
    stopPlayback();
    setAdvancingStage(null);
    setSpeakingTarget(null);
    if (completed) resetCompletedLessonStage(stage);
    setActiveStage(stage);
  }

  async function handleHearTarget(char: string) {
    if (locked || spotlightChar) return;
    const runId = hearRunRef.current + 1;
    hearRunRef.current = runId;
    speechRunRef.current += 1;
    stopPlayback();
    setSpeakingTarget(null);
    setSpotlightChar(char);
    try {
      let playbackSettled = false;
      const playbackDone = playLessonCharForTap(lesson, char)
        .catch(() => undefined)
        .finally(() => {
          playbackSettled = true;
        });
      const playbackGuard = waitMs(CHAR_TAP_PLAYBACK_TIMEOUT_MS).then(() => {
        if (!playbackSettled && hearRunRef.current === runId) stopPlayback();
      });
      await Promise.all([Promise.race([playbackDone, playbackGuard]), waitMs(720)]);
      if (hearRunRef.current !== runId) return;
      setHeardChars((prev) => {
        const next = new Set(prev);
        next.add(char);
        return next;
      });
    } finally {
      if (hearRunRef.current === runId) setSpotlightChar(null);
    }
  }

  async function handleAdvanceStage(nextStage: number) {
    if (advancingStage === nextStage) {
      advanceRunRef.current += 1;
      stopPlayback();
      setActiveStage(nextStage);
      setAdvancingStage(null);
      return;
    }
    if (advancingStage !== null) return;
    const runId = advanceRunRef.current + 1;
    advanceRunRef.current = runId;
    setAdvancingStage(nextStage);
    playStartChime();
    await Promise.all([speakGuide(`${GUIDE_TEXT.stageAdvance} ${visibleStageLabel(nextStage)}。`), waitMs(820)]);
    if (advanceRunRef.current !== runId) return;
    setActiveStage(nextStage);
    setAdvancingStage(null);
  }

  async function handleClaimReward(force = false) {
    if ((!force && !lessonReady) || rewardState === "claiming" || rewardState === "claimed") return;
    setRewardState("claiming");
    if (onReward(lessonReward)) return;
    playRewardChime();
    void speakForTarget(usesSentenceGames ? "stage4" : "stage3", hasNext ? GUIDE_TEXT.rewardWon : finalRewardText);
    await waitMs(3600);
    setRewardState("claimed");
  }

  function handleRewardDestination(destination: LessonDestination) {
    if (rewardState !== "claimed") return;
    playStartChime();
    onComplete(destination);
  }

  return (
    <section ref={panelRef} className="lesson-panel" aria-labelledby="lesson-title">
      <div className="top-bar">
        <span className="pill">{unitBadge ?? `第 ${lesson.order} 課`}</span>
        <span className="pill">{completedPillLabel ?? (completed ? "已進入複習池" : locked ? "尚未解鎖" : "練功中")}</span>
        <button className="lesson-exit-button" onClick={onExit}>
          回課程入口
        </button>
      </div>

      <h2 id="lesson-title" className="lesson-title">
        {unitTitle ?? `來認「${lessonLabel(lesson)}」`}
      </h2>
      <NarrationLine
        text={lessonIntro}
        target="lesson"
        onSpeakStart={setSpeakingTarget}
        onSpeakEnd={(target) => setSpeakingTarget((current) => (current === target ? null : current))}
        className="lesson-copy"
      >
        {lessonIntro}
      </NarrationLine>

      <div className="stage-jump-row" aria-label="階段入口">
        {availableStages.map((stage) => (
          <button
            key={stage}
            type="button"
            className={`stage-jump-button${activeStage === stage ? " active" : ""}`}
            disabled={locked}
            onClick={() => handleStageJump(stage)}
          >
            {visibleStageLabel(stage)}
          </button>
        ))}
      </div>

      {!isReview && (
        <LessonBlock
          index={1}
          title="聽聽看"
          done={soundUnlocked}
          locked={locked}
          active={activeBlock(1)}
          visible={activeStage === 1}
        >
          <div className="target-grid">
            {newChars.map((char) => (
              <button
                key={char}
                className={`target-card target-button${heardChars.has(char) ? " heard" : ""}${
                  spotlightChar === char ? " spotlighting" : ""
                }`}
                disabled={locked || Boolean(spotlightChar)}
                onClick={() => handleHearTarget(char)}
              >
                <span className="target-char">{char}</span>
                <Zhuyin value={lesson.zhuyin[char] ?? ""} size="large" />
              </button>
            ))}
          </div>
          {spotlightChar && (
            <div className="char-spotlight" aria-hidden>
              <div className="char-spotlight-card">
                <span className="char-spotlight-hanzi">{spotlightChar}</span>
                <Zhuyin value={lesson.zhuyin[spotlightChar] ?? ""} size="large" />
              </div>
            </div>
          )}
          <NarrationLine
            text={hearPrompt}
            target="stage1"
            onSpeakStart={setSpeakingTarget}
            onSpeakEnd={(target) => setSpeakingTarget((current) => (current === target ? null : current))}
            className="block-note"
          >
            {hearPrompt}
          </NarrationLine>
        </LessonBlock>
      )}

      {!isReview && soundUnlocked && activeStage === 1 && (
        <StageAdvancePrompt
          text={GUIDE_TEXT.toStageTwo}
          buttonText="進入第二階段"
          busy={advancingStage === 2}
          active={activeAdvance(2)}
          onSpeakStart={setSpeakingTarget}
          onSpeakEnd={(target) => setSpeakingTarget((current) => (current === target ? null : current))}
          onAdvance={() => handleAdvanceStage(2)}
        />
      )}

      {!isReview && (
        <LessonBlock
          index={2}
          title="找出這個字"
          done={findUnlocked}
          locked={locked}
          active={activeBlock(2)}
          visible={activeStage === 2}
        >
          {activeStage >= 2 ? (
            <FindManyChallenge
              key={`find-${lesson.id}-${resetVersion}`}
              lesson={lesson}
              zhuyinMap={zhuyinMap}
              disabled={locked}
              speakingTarget={speakingTarget}
              onSpeakStart={setSpeakingTarget}
              onSpeakEnd={(target) => setSpeakingTarget((current) => (current === target ? null : current))}
              onComplete={() => setFindUnlocked(true)}
            />
          ) : (
            <p className="block-note">從上方階段入口打開這一段。</p>
          )}
        </LessonBlock>
      )}

      {!isReview && findUnlocked && activeStage === 2 && (
        <StageAdvancePrompt
          text={`${GUIDE_TEXT.findComplete} ${GUIDE_TEXT.toStageThree}`}
          buttonText="進入第三階段"
          busy={advancingStage === 3}
          active={activeAdvance(3)}
          onSpeakStart={setSpeakingTarget}
          onSpeakEnd={(target) => setSpeakingTarget((current) => (current === target ? null : current))}
          onAdvance={() => handleAdvanceStage(3)}
        />
      )}

      <LessonBlock
        index={isReview ? 1 : 3}
        title="看圖聽句子"
        done={pictureDone}
        locked={locked}
        active={activeBlock(3)}
        visible={activeStage === 3}
      >
        {activeStage < 3 ? (
          <p className="block-note">從上方階段入口打開這一段。</p>
        ) : (
          <PictureSentencePreview
            key={`picture-${lesson.id}-${resetVersion}`}
            lesson={lesson}
            zhuyinMap={zhuyinMap}
            disabled={locked}
            done={pictureDone}
            currentIndex={pictureCurrentIndex}
            completedSentenceIds={pictureCompletedSentenceIds}
            onProgress={(currentIndex, completedSentenceIds) => {
              setPictureCurrentIndex(currentIndex);
              setPictureCompletedSentenceIds(completedSentenceIds);
            }}
            onSpeakStart={setSpeakingTarget}
            onSpeakEnd={(target) => setSpeakingTarget((current) => (current === target ? null : current))}
            onDone={() => setPracticeDoneCount(1)}
          />
        )}
      </LessonBlock>

      {pictureDone && usesSentenceGames && activeStage === 3 && (
        <StageAdvancePrompt
          text={isReview ? reviewToGameText : GUIDE_TEXT.toStageFour}
          buttonText={isReview ? "進入第二階段" : "進入第四階段"}
          busy={advancingStage === 4}
          active={activeAdvance(4)}
          onSpeakStart={setSpeakingTarget}
          onSpeakEnd={(target) => setSpeakingTarget((current) => (current === target ? null : current))}
          onAdvance={() => handleAdvanceStage(4)}
        />
      )}

      {usesSentenceGames && (
        <LessonBlock
          index={isReview ? 2 : 4}
          title="句子遊戲"
          done={gamesDone}
          locked={locked}
          active={activeBlock(4)}
          visible={activeStage === 4}
        >
          {activeStage < 4 ? (
            <p className="block-note">從上方階段入口打開這一段。</p>
          ) : (
            <SentencePracticePreview
              key={`practice-${lesson.id}-${resetVersion}`}
              lesson={lesson}
              zhuyinMap={zhuyinMap}
              disabled={locked}
              doneCount={gameDoneCount}
              requireLastAnswer={requireLastAnswer && !completed}
              requiredCount={requiredGameRounds}
              onSpeakStart={setSpeakingTarget}
              onSpeakEnd={(target) => setSpeakingTarget((current) => (current === target ? null : current))}
              onRoundDone={(doneAfterThisRound) => {
                setGameDoneCount((count) => Math.min(count + 1, requiredGameRounds));
                if (doneAfterThisRound && !pictureDone) setPracticeDoneCount(1);
                if (doneAfterThisRound && !completed) void handleClaimReward(true);
              }}
            />
          )}
        </LessonBlock>
      )}

      {rewardPanelVisible && (
        <RewardPanel
          panelRef={rewardPanelRef}
          state={rewardState}
          reward={lessonReward}
          alreadyCompleted={completed && rewardState !== "claiming"}
          hasNext={hasNext}
          onClaim={handleClaimReward}
          onHome={() => handleRewardDestination("home")}
          onNext={() => handleRewardDestination("next")}
          onReplay={restartCompletedLesson}
          onSpeakStart={setSpeakingTarget}
          onSpeakEnd={(target) => setSpeakingTarget((current) => (current === target ? null : current))}
        />
      )}

      <div className="progress-row">
        <div className="progress-track" aria-label="通關進度">
          <div
            className="progress-fill"
            style={{
              width: `${(progressSteps.filter(Boolean).length / progressSteps.length) * 100}%`,
            }}
          />
        </div>
        <span className="pill">
          {progressSteps.filter(Boolean).length} / {progressSteps.length}
        </span>
      </div>

    </section>
  );
}

function LessonBlock({
  index,
  title,
  done,
  locked,
  active = false,
  visible = true,
  children,
}: {
  index: number;
  title: string;
  done: boolean;
  locked: boolean;
  active?: boolean;
  visible?: boolean;
  children: ReactNode;
}) {
  if (!visible) {
    return (
      <section className={`lesson-block lesson-block-summary${done ? " done-block" : ""}${locked ? " locked-block" : ""}`}>
        <div className="block-heading">
          <span className="lesson-number">{index}</span>
          <h3>{title}</h3>
          <span className="pill">{done ? "通關" : locked ? "等待" : "進行中"}</span>
        </div>
      </section>
    );
  }

  return (
    <section className={`lesson-block${locked ? " locked-block" : ""}${active ? " active-block" : ""}`}>
      <div className="block-heading">
        <span className="lesson-number">{index}</span>
        <h3>{title}</h3>
        {active && <span className="active-listening-pill">聽這裡</span>}
        <span className="pill">{done ? "通關" : locked ? "等待前一段" : "進行中"}</span>
      </div>
      {children}
    </section>
  );
}

function StageAdvancePrompt({
  text,
  buttonText,
  busy,
  active,
  onSpeakStart,
  onSpeakEnd,
  onAdvance,
}: {
  text: string;
  buttonText: string;
  busy: boolean;
  active: boolean;
  onSpeakStart: (target: SpeechTarget) => void;
  onSpeakEnd: (target: SpeechTarget) => void;
  onAdvance: () => void;
}) {
  const promptRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!active) return;
    let firstFrame = 0;
    let secondFrame = 0;
    firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        if (promptRef.current) scrollActiveLessonWorkIntoView(promptRef.current, { extraBottomInset: 240 });
      });
    });
    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
    };
  }, [active, buttonText]);

  return (
    <section ref={promptRef} className={`stage-advance-panel${active ? " active-block" : ""}`} aria-label={buttonText}>
      <NarrationLine
        text={text}
        target={buttonText.includes("第四") ? "advance4" : buttonText.includes("第三") ? "advance3" : "advance2"}
        onSpeakStart={onSpeakStart}
        onSpeakEnd={onSpeakEnd}
        className="stage-advance-copy"
      >
        {text}
      </NarrationLine>
      <button className={`btn stage-advance-button${busy ? " starting" : ""}`} onClick={onAdvance}>
        {busy ? "跳過語音" : buttonText}
      </button>
    </section>
  );
}

const finalRewardText = "太棒了！你拿到金幣和星星了。要回首頁，按白色按鈕。";

function RewardPanel({
  panelRef,
  state,
  reward,
  alreadyCompleted,
  hasNext,
  onClaim,
  onHome,
  onNext,
  onReplay,
  onSpeakStart,
  onSpeakEnd,
}: {
  panelRef: RefObject<HTMLElement | null>;
  state: "waiting" | "ready" | "claiming" | "claimed";
  reward: LessonReward;
  alreadyCompleted: boolean;
  hasNext: boolean;
  onClaim: () => void;
  onHome: () => void;
  onNext: () => void;
  onReplay: () => void;
  onSpeakStart: (target: SpeechTarget) => void;
  onSpeakEnd: (target: SpeechTarget) => void;
}) {
  const claimed = state === "claimed";
  const message = alreadyCompleted
    ? hasNext ? "這一課已經練完了。要再練一次，按再次練習；要下一課，按紅色按鈕；要回入口，按白色按鈕。" : "這一課已經練完了。要回首頁，按白色按鈕。"
    : state === "ready"
      ? GUIDE_TEXT.rewardReady
      : hasNext ? GUIDE_TEXT.rewardWon : finalRewardText;
  const coinCount = useRewardCount(reward.coins, state !== "ready");
  const starCount = useRewardCount(reward.stars, state !== "ready");
  return (
    <section ref={panelRef} className={`reward-panel active-block reward-${state}`} aria-label="領取獎勵">
      {!alreadyCompleted && state === "claiming" && (
        <div className="reward-burst" aria-hidden>
          <span>🪙</span>
          <span>⭐</span>
          <span>🪙</span>
          <span>⭐</span>
          <span>🪙</span>
          <span>⭐</span>
        </div>
      )}
      <NarrationLine
        text={message}
        target="stage3"
        onSpeakStart={onSpeakStart}
        onSpeakEnd={onSpeakEnd}
        className="reward-copy"
      >
        {message}
      </NarrationLine>

      {!alreadyCompleted && <div className="reward-animation" aria-label="本課獎勵">
        <div className="reward-badge coin">
          <span className="reward-icon" aria-hidden>
            🪙
          </span>
          <strong className="reward-number">+{coinCount}</strong>
          <small>金幣</small>
        </div>
        <div className="reward-badge star">
          <span className="reward-icon" aria-hidden>
            ⭐
          </span>
          <strong className="reward-number">+{starCount}</strong>
          <small>星星</small>
        </div>
      </div>}

      {!claimed ? (
        <button className={`btn reward-claim-button${state === "claiming" ? " starting" : ""}`} disabled={state === "claiming"} onClick={onClaim}>
          {state === "claiming" ? "領獎中" : "領取獎勵"}
        </button>
      ) : (
        <div className="reward-actions">
          {alreadyCompleted && (
            <button className="btn reward-replay-button" onClick={onReplay}>
              再次練習本課
            </button>
          )}
          {hasNext && <button className="btn reward-next-button" onClick={onNext}>下一課</button>}
          <button className="btn reward-home-button" onClick={onHome}>
            回首頁休息
          </button>
        </div>
      )}
    </section>
  );
}

function useRewardCount(target: number, active: boolean) {
  const frameRef = useRef(0);
  const startedRef = useRef(false);
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    window.cancelAnimationFrame(frameRef.current);
    if (!active) {
      startedRef.current = false;
      setDisplayValue(target);
      return;
    }
    if (startedRef.current) {
      setDisplayValue((value) => Math.min(value, target));
      return;
    }

    startedRef.current = true;
    const durationMs = 3200;
    const startTime = performance.now();
    setDisplayValue(0);

    function tick(now: number) {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const steppedProgress = Math.floor(progress * target) / Math.max(target, 1);
      const eased = 1 - Math.pow(1 - steppedProgress, 2.4);
      const nextValue = Math.min(target, Math.max(0, Math.round(target * eased)));
      setDisplayValue(nextValue);
      if (progress < 1) {
        frameRef.current = window.requestAnimationFrame(tick);
      } else {
        setDisplayValue(target);
      }
    }

    frameRef.current = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameRef.current);
  }, [active, target]);

  return displayValue;
}

function FloatingPlaybackBar({
  lessonLabel,
  playbackState,
  onExitLesson,
  onTogglePlayback,
}: {
  lessonLabel: string | null;
  playbackState: PlaybackStatus;
  onExitLesson: () => void;
  onTogglePlayback: () => void;
}) {
  if (!lessonLabel && !playbackState.playing) return null;
  return (
    <div className="floating-playback-wrap" aria-live="polite">
      <div className={`floating-playback-bar${playbackState.playing ? " playing" : ""}`}>
        <div className="playback-status">
          <span className="playback-dot" aria-hidden />
          <strong>{playbackState.playing ? (playbackState.paused ? "語音暫停中" : "語音播放中") : `${lessonLabel}練習中`}</strong>
        </div>
        <div className="playback-actions">
          {playbackState.playing && (
            <button className="playback-control-button" onClick={onTogglePlayback}>
              {playbackState.paused ? "▶ 繼續" : "⏸ 暫停"}
            </button>
          )}
          {lessonLabel && (
            <button className="playback-exit-button" onClick={onExitLesson}>
              回入口
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function FindManyChallenge({
  lesson,
  zhuyinMap,
  disabled,
  speakingTarget,
  onSpeakStart,
  onSpeakEnd,
  onComplete,
}: {
  lesson: Lesson;
  zhuyinMap: Map<string, string>;
  disabled: boolean;
  speakingTarget: SpeechTarget;
  onSpeakStart: (target: SpeechTarget) => void;
  onSpeakEnd: (target: SpeechTarget) => void;
  onComplete: () => void;
}) {
  const items = useMemo(() => makeFindChallenge(lesson), [lesson]);
  const [foundIds, setFoundIds] = useState<Set<string>>(new Set());
  const [collectingId, setCollectingId] = useState<string | null>(null);
  const [missId, setMissId] = useState<string | null>(null);
  const targets = lessonChars(lesson);
  const targetTotal = items.filter((item) => targets.includes(item.char)).length;
  const foundTotal = [...foundIds].filter((id) => {
    const item = items.find((candidate) => candidate.id === id);
    return item ? targets.includes(item.char) : false;
  }).length;
  const foundItems = items.filter((item) => foundIds.has(item.id) && targets.includes(item.char));
  const visibleItems = items.filter((item) => !foundIds.has(item.id));

  async function handleTap(item: FindItem) {
    if (disabled || collectingId || foundIds.has(item.id)) return;
    if (!targets.includes(item.char)) {
      setMissId(item.id);
      playMissChime();
      onSpeakStart("stage2");
      void speakGuide(GUIDE_TEXT.findMiss).then(() => onSpeakEnd("stage2"));
      window.setTimeout(() => setMissId((current) => (current === item.id ? null : current)), 560);
      return;
    }
    setCollectingId(item.id);
    playFoundChime();
    await Promise.all([playLessonChar(lesson, item.char), waitMs(520)]);
    const next = new Set(foundIds);
    next.add(item.id);
    setFoundIds(next);
    if (foundTotal + 1 >= targetTotal) onComplete();
    setCollectingId(null);
  }

  return (
    <>
      <NarrationLine
        text={GUIDE_TEXT.blockFind}
        target="stage2"
        onSpeakStart={onSpeakStart}
        onSpeakEnd={onSpeakEnd}
        className="block-note"
      >
        {GUIDE_TEXT.blockFind}
      </NarrationLine>
      {speakingTarget === "stage2" && <p className="active-work-note">現在看這一區。</p>}
      <div className="find-grid">
        {visibleItems.map((item) => (
          <button
            key={item.id}
            className={`find-token${collectingId === item.id ? " collecting" : ""}${
              missId === item.id ? " miss" : ""
            }`}
            disabled={disabled || Boolean(collectingId)}
            onClick={() => handleTap(item)}
          >
            <span className="hanzi">{item.char}</span>
            <Zhuyin value={zhuyinMap.get(item.char) ?? DISTRACTOR_ZHUYIN[item.char] ?? ""} />
          </button>
        ))}
      </div>
      <div className="found-collection" aria-label="找到的字">
        <strong>找到的字</strong>
        <div className="found-row">
          {foundItems.length === 0 ? (
            <span className="collection-empty">找到的字會跳到這裡。</span>
          ) : (
            foundItems.map((item) => (
              <span className="found-card" key={`found-${item.id}`}>
                <span className="hanzi">{item.char}</span>
                <span className="found-check" aria-hidden>✓</span>
              </span>
            ))
          )}
        </div>
      </div>
      {foundTotal === targetTotal && <p className="success">全部找到了。</p>}
      <p className="block-note">
        已找到 {foundTotal} / {targetTotal}
      </p>
    </>
  );
}

interface FindItem {
  id: string;
  char: string;
}

function makeFindChallenge(lesson: Lesson): FindItem[] {
  const targets = lessonChars(lesson);
  const targetCopies = findChallengeTargetCopies(targets);
  const distractors = uniqueChars(
    hanChars(lesson.sentences.map((sentence) => sentence.text).join("")).filter((char) => !targets.includes(char)),
  ).slice(0, 3);
  const fallback = ["小", "山", "口", "手", "上", "下", "水", "火"].filter((char) => !targets.includes(char));
  const pool = uniqueChars([...distractors, ...fallback]).slice(0, Math.max(2, 6 - targetCopies.length));
  const chars =
    targets.length === 1
      ? spreadSingleTargetCards(targetCopies[0], pool)
      : shuffleItems([...targetCopies, ...pool]).slice(0, 6);
  return chars.map((char, index) => ({ id: `${char}-${index}`, char }));
}

function findChallengeTargetCopies(targets: string[]): string[] {
  if (targets.length === 0) return [];
  if (targets.length === 1) return [targets[0], targets[0], targets[0]];
  return targets.flatMap((target) => [target, target]);
}

function spreadSingleTargetCards(target: string, distractors: string[]): string[] {
  const layouts = [
    [0, 3, 5],
    [1, 2, 4],
    [0, 2, 5],
    [1, 3, 4],
  ];
  const targetPositions = layouts[Math.floor(Math.random() * layouts.length)];
  const cards: Array<string | null> = Array.from({ length: 6 }, () => null);
  for (const position of targetPositions) cards[position] = target;
  const shuffledDistractors = shuffleItems(distractors).slice(0, 3);
  let distractorIndex = 0;
  return cards.map((char) => char ?? shuffledDistractors[distractorIndex++]);
}

function uniqueChars(chars: string[]): string[] {
  return [...new Set(chars)];
}

function shuffleItems<T>(items: T[]): T[] {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function PictureSentencePreview({
  lesson,
  zhuyinMap,
  disabled,
  done,
  currentIndex,
  completedSentenceIds,
  onProgress,
  onSpeakStart,
  onSpeakEnd,
  onDone,
}: {
  lesson: Lesson;
  zhuyinMap: Map<string, string>;
  disabled: boolean;
  done: boolean;
  currentIndex: number;
  completedSentenceIds: string[];
  onProgress: (currentIndex: number, completedSentenceIds: string[]) => void;
  onSpeakStart: (target: SpeechTarget) => void;
  onSpeakEnd: (target: SpeechTarget) => void;
  onDone: () => void;
}) {
  const [playingSentenceId, setPlayingSentenceId] = useState<string | null>(null);
  const [activeCharIndex, setActiveCharIndex] = useState<number | null>(null);
  const [imageErrorIds, setImageErrorIds] = useState<Set<string>>(() => new Set());
  const currentSentenceIndex = Math.min(currentIndex, lesson.sentences.length);
  const completedSentenceIdSet = useMemo(() => new Set(completedSentenceIds), [completedSentenceIds]);
  const sentenceButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const allPicturesDone = completedSentenceIdSet.size >= lesson.sentences.length;

  useEffect(() => {
    if (!disabled && !done && allPicturesDone) onDone();
  }, [allPicturesDone, disabled, done, onDone]);

  useEffect(() => {
    if (disabled || done || currentSentenceIndex >= lesson.sentences.length) return;
    let firstFrame = 0;
    let secondFrame = 0;
    firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        const target = sentenceButtonRefs.current[currentSentenceIndex];
        if (target) scrollActiveLessonWorkIntoView(target);
      });
    });
    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
    };
  }, [currentSentenceIndex, disabled, done, lesson.id, lesson.sentences.length]);

  function completeSentence(sentence: LessonSentence, index: number) {
    const nextCompleted = Array.from(new Set([...completedSentenceIds, sentence.id]));
    const nextIndex = Math.max(currentSentenceIndex, Math.min(index + 1, lesson.sentences.length));
    onProgress(nextIndex, nextCompleted);
  }

  function handleSentenceTap(sentence: LessonSentence, index: number) {
    if (disabled || playingSentenceId) return;
    void playSentence(sentence, {
      onTime: (elapsedMs) => {
        setPlayingSentenceId(sentence.id);
        setActiveCharIndex(activeTimingIndex(sentence, elapsedMs));
      },
      onEnded: () => {
        setActiveCharIndex(null);
        setPlayingSentenceId(null);
        completeSentence(sentence, index);
      },
      onError: () => {
        setActiveCharIndex(null);
        setPlayingSentenceId(null);
        completeSentence(sentence, index);
      },
    });
  }

  return (
    <>
      <NarrationLine
        text={GUIDE_TEXT.blockPicture}
        target="stage3"
        onSpeakStart={onSpeakStart}
        onSpeakEnd={onSpeakEnd}
        className="block-note"
      >
        {GUIDE_TEXT.blockPicture}
      </NarrationLine>
      <div className="picture-sentence-list">
        {lesson.sentences.map((sentence, index) => {
          const isCurrent = index === currentSentenceIndex;
          const isCompleted = completedSentenceIdSet.has(sentence.id);
          return (
          <button
            className={`picture-sentence-card${isCurrent ? " current-picture" : ""}${
              isCompleted ? " completed-picture" : ""
            }`}
            key={sentence.id}
            ref={(element) => {
              sentenceButtonRefs.current[index] = element;
            }}
            disabled={disabled || Boolean(playingSentenceId)}
            onClick={() => handleSentenceTap(sentence, index)}
          >
            {sentence.imageSrc && !imageErrorIds.has(sentence.id) ? (
              <img
                src={assetUrl(sentence.imageSrc)}
                alt=""
                loading={index <= currentSentenceIndex + 1 ? "eager" : "lazy"}
                decoding="async"
                onError={() => {
                  setImageErrorIds((prev) => {
                    const next = new Set(prev);
                    next.add(sentence.id);
                    return next;
                  });
                }}
              />
            ) : (
              <div className={`image-placeholder${sentence.imageSrc ? " image-load-error" : ""}`} aria-label={sentence.imageSrc ? "圖片載入失敗" : "圖片待製作"}>
                <span>{sentence.imageSrc ? "圖片載入失敗，點這張繼續" : "圖片快來了"}</span>
              </div>
            )}
            <SentenceCard
              sentence={sentence}
              zhuyinMap={zhuyinMap}
              activeCharIndex={playingSentenceId === sentence.id ? activeCharIndex : null}
            />
          </button>
          );
        })}
      </div>
      {allPicturesDone && <p className="success">句子都聽完了。</p>}
    </>
  );
}

function playSentence(sentence: LessonSentence, options?: AudioPlayOptions) {
  if (sentence.audio?.src) {
    return playAudioSrc(sentence.audio.src, options);
  }
  let frame = 0;
  const startTime = performance.now();
  const tick = () => {
    options?.onTime?.(performance.now() - startTime);
    frame = window.requestAnimationFrame(tick);
  };
  options?.onTime?.(0);
  frame = window.requestAnimationFrame(tick);
  return playSpokenText(sentence.spokenText).then(() => {
    window.cancelAnimationFrame(frame);
    options?.onEnded?.();
  });
}

function playLessonChar(lesson: Lesson, char: string) {
  const src = lesson.charAudio?.[char];
  if (src) {
    return playAudioSrc(src);
  }
  return playSpokenText(char);
}

async function playLessonCharForTap(lesson: Lesson, char: string) {
  const src = lesson.charAudio?.[char];
  if (!src) return playSpokenText(char);
  const result = await playAudioSrc(src);
  if (result === "error") {
    await playSpokenText(char);
  }
}

function getCachedAudio(src: string) {
  const url = assetUrl(src);
  const cached = audioCache.get(url);
  if (cached) return cached;
  const audio = new Audio(url);
  audio.preload = "auto";
  audio.load();
  audioCache.set(url, audio);
  return audio;
}

function preloadAudioSrc(src?: string | null) {
  if (!src) return;
  getCachedAudio(src);
}

function preloadImageSrc(src?: string | null) {
  if (!src || typeof window === "undefined") return;
  const url = assetUrl(src);
  if (imageCache.has(url)) return;
  const image = new Image();
  image.decoding = "async";
  image.loading = "eager";
  image.src = url;
  imageCache.set(url, image);
}

function uniqueAssetSources(sources: Array<string | null | undefined>): string[] {
  const seen = new Set<string>();
  return sources.filter((source): source is string => {
    if (!source || seen.has(source)) return false;
    seen.add(source);
    return true;
  });
}

function schedulePreloadBatch(
  sources: string[],
  preload: (src: string) => void,
  timers: number[],
  initialDelayMs: number,
) {
  sources.forEach((source, index) => {
    const timer = window.setTimeout(() => preload(source), initialDelayMs + index * LESSON_PRELOAD_STEP_MS);
    timers.push(timer);
  });
}

function startLessonAssetPreload(lesson: Lesson) {
  const timers: number[] = [];
  const charAudioSources = uniqueAssetSources(lesson.newChars.map((char) => lesson.charAudio?.[char]));
  const sentenceAudioSources = uniqueAssetSources(lesson.sentences.map((sentence) => sentence.audio?.src));
  const imageSources = uniqueAssetSources(lesson.sentences.map((sentence) => sentence.imageSrc));
  const gameAudioSources = uniqueAssetSources(
    (lesson.sentenceGames ?? []).flatMap((game) => (game.options ?? []).map((option) => option.audioSrc)),
  );

  charAudioSources.forEach(preloadAudioSrc);
  schedulePreloadBatch(sentenceAudioSources, preloadAudioSrc, timers, LESSON_PRELOAD_SENTENCE_DELAY_MS);
  schedulePreloadBatch(imageSources, preloadImageSrc, timers, LESSON_PRELOAD_IMAGE_DELAY_MS);
  schedulePreloadBatch(gameAudioSources, preloadAudioSrc, timers, LESSON_PRELOAD_GAME_DELAY_MS);

  return () => {
    timers.forEach((timer) => window.clearTimeout(timer));
  };
}

function currentPlaybackState(): PlaybackStatus {
  const hasAudio = Boolean(activeAudio && !activeAudio.ended);
  const audioPaused = Boolean(activeAudio && activeAudio.paused && !activeAudio.ended);
  const hasTts = Boolean(activeTtsFinish);
  const ttsPaused = hasTts && ttsPausedByApp;
  return {
    playing: hasAudio || hasTts,
    paused: audioPaused || ttsPaused || ttsPausedByApp,
  };
}

function emitPlaybackState() {
  const state = currentPlaybackState();
  playbackListeners.forEach((listener) => listener(state));
}

function usePlaybackState() {
  const [state, setState] = useState<PlaybackStatus>(() => currentPlaybackState());

  useEffect(() => {
    playbackListeners.add(setState);
    setState(currentPlaybackState());
    return () => {
      playbackListeners.delete(setState);
    };
  }, []);

  return state;
}

function isForegroundPage() {
  if (typeof document === "undefined") return true;
  return document.visibilityState === "visible";
}

function suspendToneAudioContext() {
  if (!toneAudioContext || toneAudioContext.state !== "running") return;
  void toneAudioContext.suspend().catch(() => undefined);
}

function handlePageAudibilityChange() {
  if (!isForegroundPage()) {
    pausePlayback(true);
    suspendToneAudioContext();
    return;
  }
  if (playbackPausedByPageVisibility) resumePlayback();
}

function pausePlayback(resumeWhenForeground = false) {
  let changed = false;
  if (activeAudio && !activeAudio.paused && !activeAudio.ended) {
    activeAudio.pause();
    stopAudioFrame();
    changed = true;
  }
  if ("speechSynthesis" in window && window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
    window.speechSynthesis.pause();
    ttsPausedByApp = true;
    changed = true;
  }
  if (changed) {
    playbackPausedByPageVisibility = resumeWhenForeground;
    emitPlaybackState();
  }
}

function resumePlayback() {
  if (!isForegroundPage()) return;
  let changed = false;
  if (activeAudio && activeAudio.paused && !activeAudio.ended) {
    void activeAudio
      .play()
      .then(() => {
        activeAudioTick?.();
        emitPlaybackState();
      })
      .catch(() => emitPlaybackState());
    changed = true;
  }
  if ("speechSynthesis" in window && activeTtsFinish) {
    window.speechSynthesis.resume();
    ttsPausedByApp = false;
    changed = true;
    window.setTimeout(() => {
      if (!activeTtsFinish || !("speechSynthesis" in window)) return;
      window.speechSynthesis.resume();
      emitPlaybackState();
    }, 120);
  } else if (ttsPausedByApp) {
    ttsPausedByApp = false;
    changed = true;
  }
  playbackPausedByPageVisibility = false;
  if (changed) emitPlaybackState();
}

function finishActiveAudio(kind: "ended" | "error" = "error") {
  const audio = activeAudio;
  const finishAudio = activeAudioFinish;
  if (audio) {
    audio.pause();
    audio.currentTime = 0;
  }
  finishAudio?.(kind);
  activeAudio = null;
  activeAudioTick = null;
  activeAudioFinish = null;
  stopAudioFrame();
}

function finishActiveTts() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  activeTtsFinish?.();
  activeTtsFinish = null;
  ttsPausedByApp = false;
}

function stopPlayback() {
  playbackPausedByPageVisibility = false;
  finishActiveAudio("error");
  finishActiveTts();
  emitPlaybackState();
}

function stopAudioFrame() {
  if (!activeAudioFrame) return;
  window.cancelAnimationFrame(activeAudioFrame);
  activeAudioFrame = 0;
}

function playAudioSrc(src: string, options: AudioPlayOptions = {}) {
  if (!isForegroundPage()) {
    options.onError?.();
    return Promise.resolve<"ended" | "error">("error");
  }
  const audio = getCachedAudio(src);
  finishActiveTts();
  if (activeAudio) finishActiveAudio("error");
  stopAudioFrame();
  activeAudio = audio;
  audio.pause();
  audio.currentTime = 0;
  return new Promise<"ended" | "error">((resolve) => {
    let settled = false;
    let fallbackTimer = 0;
    let startTimer = 0;
    const finish = (kind: "ended" | "error") => {
      if (settled) return;
      settled = true;
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
      if (startTimer) window.clearTimeout(startTimer);
      if (kind === "error") {
        audio.pause();
        audio.currentTime = 0;
        audioCache.delete(assetUrl(src));
      }
      stopAudioFrame();
      if (activeAudio === audio) activeAudio = null;
      if (activeAudioFinish === finish) activeAudioFinish = null;
      if (activeAudioTick === tick) activeAudioTick = null;
      emitPlaybackState();
      if (kind === "ended") options.onEnded?.();
      if (kind === "error") options.onError?.();
      resolve(kind);
    };

    audio.onended = () => finish("ended");
    audio.onerror = () => finish("error");

    const tick = () => {
      options.onTime?.(audio.currentTime * 1000);
      if (!audio.paused && !audio.ended) activeAudioFrame = window.requestAnimationFrame(tick);
    };

    activeAudioFinish = finish;
    activeAudioTick = tick;
    options.onTime?.(0);
    const start = (retried = false) => {
      if (startTimer) window.clearTimeout(startTimer);
      startTimer = window.setTimeout(() => {
        if (settled || activeAudio !== audio) return;
        finish("error");
      }, AUDIO_PLAY_START_TIMEOUT_MS);
      void audio.play().then(() => {
        if (settled || activeAudio !== audio) return;
        if (startTimer) window.clearTimeout(startTimer);
        startTimer = 0;
        emitPlaybackState();
        tick();
        const durationMs = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration * 1000 : 5000;
        fallbackTimer = window.setTimeout(() => finish("ended"), durationMs + 1000);
      }).catch(() => {
        if (settled) return;
        if (startTimer) window.clearTimeout(startTimer);
        startTimer = 0;
        if (!retried && activeAudio === audio) {
          window.setTimeout(() => {
            if (activeAudio !== audio || settled) return;
            audio.currentTime = 0;
            start(true);
          }, 120);
          return;
        }
        finish("error");
      });
    };
    start();
  });
}

function playAudioRange(src: string, startMs: number, endMs: number, options: AudioPlayOptions = {}) {
  if (endMs <= startMs + 30) return Promise.resolve();
  if (!isForegroundPage()) {
    options.onError?.();
    return Promise.resolve();
  }
  const audio = getCachedAudio(src);
  finishActiveTts();
  if (activeAudio) finishActiveAudio("error");
  stopAudioFrame();
  activeAudio = audio;
  audio.pause();
  audio.currentTime = startMs / 1000;
  return new Promise<void>((resolve) => {
    let settled = false;
    let fallbackTimer = 0;
    let startTimer = 0;
    const finish = (kind: "ended" | "error") => {
      if (settled) return;
      settled = true;
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
      if (startTimer) window.clearTimeout(startTimer);
      if (kind === "error") {
        audio.pause();
        audio.currentTime = 0;
      } else {
        audio.pause();
      }
      stopAudioFrame();
      if (activeAudio === audio) activeAudio = null;
      if (activeAudioFinish === finish) activeAudioFinish = null;
      if (activeAudioTick === tick) activeAudioTick = null;
      emitPlaybackState();
      if (kind === "ended") options.onEnded?.();
      if (kind === "error") options.onError?.();
      resolve();
    };

    audio.onended = () => finish("ended");
    audio.onerror = () => finish("error");

    const tick = () => {
      const elapsedMs = audio.currentTime * 1000;
      options.onTime?.(elapsedMs);
      if (elapsedMs >= endMs) {
        finish("ended");
        return;
      }
      if (!audio.paused && !audio.ended) activeAudioFrame = window.requestAnimationFrame(tick);
    };

    activeAudioFinish = finish;
    activeAudioTick = tick;
    options.onTime?.(startMs);
    startTimer = window.setTimeout(() => {
      if (settled || activeAudio !== audio) return;
      finish("error");
    }, AUDIO_PLAY_START_TIMEOUT_MS);
    void audio
      .play()
      .then(() => {
        if (settled || activeAudio !== audio) return;
        if (startTimer) window.clearTimeout(startTimer);
        startTimer = 0;
        emitPlaybackState();
        tick();
        fallbackTimer = window.setTimeout(() => finish("ended"), Math.max(60, endMs - startMs));
      })
      .catch(() => {
        if (settled) return;
        if (startTimer) window.clearTimeout(startTimer);
        startTimer = 0;
        finish("error");
      });
  });
}

function playRecordedAudioUrl(url: string) {
  if (!isForegroundPage()) return Promise.resolve();
  return new Promise<void>((resolve) => {
    const audio = new Audio(url);
    audio.onended = () => resolve();
    audio.onerror = () => resolve();
    audio.play().catch(() => resolve());
  });
}

function waitMs(ms: number) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, ms));
}

function activeTimingIndex(sentence: LessonSentence, elapsedMs: number) {
  const timings = sentence.audio?.charTimings ?? [];
  if (timings.length === 0) {
    const hanCount = hanChars(sentence.text).length;
    if (hanCount === 0) return null;
    const estimatedDuration = Math.max(900, hanCount * 520);
    return Math.min(Math.floor((elapsedMs / estimatedDuration) * hanCount), hanCount - 1);
  }
  const active = timings.find((timing) => elapsedMs >= timing.startMs && elapsedMs <= timing.endMs);
  return active?.charIndex ?? null;
}

function teachPrefixEndMs(sentence: LessonSentence, targetIndex: number) {
  const timing = sentence.audio?.charTimings.find((item) => item.charIndex === targetIndex);
  if (!timing) return null;
  return Math.max(0, timing.startMs - TEACH_TARGET_AUDIO_GUARD_MS);
}

function teachTargetIndex(game: SentenceGame, sentence: LessonSentence) {
  const han = hanChars(sentence.text);
  if (Number.isInteger(game.targetCharIndex)) {
    const index = Number(game.targetCharIndex);
    if (index >= 0 && index < han.length && han[index] === game.targetChar) return index;
  }
  return Math.max(0, han.findIndex((char) => char === game.targetChar));
}

function playFoundChime() {
  playToneSequence([
    { frequency: 660, endFrequency: 990, duration: 0.18, gain: 0.06 },
  ]);
}

function playMissChime() {
  playToneSequence([
    { frequency: 260, endFrequency: 220, duration: 0.16, gain: 0.045 },
  ]);
}

function playCardResetChime() {
  if (navigator.vibrate) navigator.vibrate(45);
  playToneSequence([
    { frequency: 392, endFrequency: 330, duration: 0.12, gain: 0.065 },
    { frequency: 294, endFrequency: 247, duration: 0.16, gain: 0.06, delay: 0.11 },
  ]);
}

function getRecordingDingAudioUrl() {
  if (recordingDingAudioUrl) return recordingDingAudioUrl;
  const sampleRate = 44100;
  const durationSeconds = 0.82;
  const sampleCount = Math.floor(sampleRate * durationSeconds);
  const headerBytes = 44;
  const buffer = new ArrayBuffer(headerBytes + sampleCount * 2);
  const view = new DataView(buffer);
  writeAscii(view, 0, "RIFF");
  view.setUint32(4, 36 + sampleCount * 2, true);
  writeAscii(view, 8, "WAVE");
  writeAscii(view, 12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeAscii(view, 36, "data");
  view.setUint32(40, sampleCount * 2, true);

  for (let index = 0; index < sampleCount; index += 1) {
    const t = index / sampleRate;
    const firstBell = Math.sin(2 * Math.PI * 659.25 * t) * Math.exp(-4.1 * t);
    const secondBellStart = Math.max(0, t - 0.18);
    const secondBell = Math.sin(2 * Math.PI * 987.77 * secondBellStart) * Math.exp(-5.2 * secondBellStart);
    const shimmer = Math.sin(2 * Math.PI * 1318.51 * t) * Math.exp(-6.4 * t);
    const attack = Math.min(1, t / 0.028);
    const release = Math.min(1, (durationSeconds - t) / 0.14);
    const value = (firstBell * 0.52 + secondBell * 0.38 + shimmer * 0.1) * attack * release * 0.46;
    view.setInt16(headerBytes + index * 2, Math.max(-1, Math.min(1, value)) * 0x7fff, true);
  }

  recordingDingAudioUrl = URL.createObjectURL(new Blob([buffer], { type: "audio/wav" }));
  return recordingDingAudioUrl;
}

function writeAscii(view: DataView, offset: number, value: string) {
  for (let index = 0; index < value.length; index += 1) {
    view.setUint8(offset + index, value.charCodeAt(index));
  }
}

function createRecordingDingAudio() {
  const audio = new Audio(getRecordingDingAudioUrl());
  audio.preload = "auto";
  audio.volume = 1;
  return audio;
}

function primeRecordingDingAudio() {
  const audio = createRecordingDingAudio();
  primedRecordingDingAudio = audio;
  audio.muted = true;
  audio.volume = 0;
  void audio.play().then(() => {
    audio.pause();
    audio.currentTime = 0;
    audio.muted = false;
    audio.volume = 1;
  }).catch(() => {
    audio.muted = false;
    audio.volume = 1;
  });
}

function playRecordingDingAudio() {
  if (!isForegroundPage()) return Promise.resolve(false);
  const audio = primedRecordingDingAudio ?? createRecordingDingAudio();
  primedRecordingDingAudio = null;
  audio.muted = false;
  audio.volume = 1;
  audio.currentTime = 0;
  return new Promise<boolean>((resolve) => {
    let settled = false;
    const finish = (played: boolean) => {
      if (settled) return;
      settled = true;
      audio.onended = null;
      audio.onerror = null;
      resolve(played);
    };
    const fallbackTimer = window.setTimeout(() => finish(false), 1250);
    audio.onended = () => {
      window.clearTimeout(fallbackTimer);
      finish(true);
    };
    audio.onerror = () => {
      window.clearTimeout(fallbackTimer);
      finish(false);
    };
    void audio.play().then(() => {
      window.setTimeout(() => finish(true), 820);
    }).catch(() => {
      window.clearTimeout(fallbackTimer);
      finish(false);
    });
  });
}

async function playRecordingReadyDing() {
  if (!isForegroundPage()) return;
  const context = ensureToneAudioContext();
  if (context?.state === "suspended") {
    try {
      await context.resume();
    } catch {
      // Keep recording usable even if the browser refuses the Web Audio cue.
    }
  }
  if (navigator.vibrate) navigator.vibrate(35);
  playToneSequence([
    { frequency: 659, endFrequency: 784, duration: 0.22, gain: 0.08 },
    { frequency: 988, endFrequency: 1175, duration: 0.26, gain: 0.075, delay: 0.16 },
    { frequency: 1318, endFrequency: 1318, duration: 0.28, gain: 0.035, delay: 0.34 },
  ]);
  const mediaDingPlayed = await playRecordingDingAudio();
  if (!mediaDingPlayed) await waitMs(820);
}

function playCelebrateChime() {
  playToneSequence([
    { frequency: 523, endFrequency: 659, duration: 0.1, gain: 0.07 },
    { frequency: 659, endFrequency: 784, duration: 0.12, gain: 0.075, delay: 0.08 },
    { frequency: 784, endFrequency: 1046, duration: 0.18, gain: 0.08, delay: 0.18 },
  ]);
}

function playStartChime() {
  playToneSequence([
    { frequency: 523, endFrequency: 659, duration: 0.11, gain: 0.07 },
    { frequency: 784, endFrequency: 988, duration: 0.16, gain: 0.08, delay: 0.08 },
  ]);
}

// Scatter short, filtered noise bursts to simulate a crowd clapping.
function playApplause(context: AudioContext | null) {
  if (!context) return;
  const buffer = context.createBuffer(1, Math.floor(context.sampleRate * 2.6), context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let clap = 0; clap < 170; clap++) {
    const start = Math.floor(Math.random() * context.sampleRate * 2.3);
    const level = 0.26 * (1 - start / samples.length);
    for (let i = 0; i < context.sampleRate * 0.11; i++) {
      samples[start + i] += level * (Math.random() * 2 - 1) * Math.exp(-48 * i / context.sampleRate);
    }
  }
  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 1500;
  filter.Q.value = 0.65;
  source.buffer = buffer;
  source.connect(filter).connect(context.destination);
  source.start();
}

function playRewardChime() {
  playToneSequence([
    { frequency: 523, endFrequency: 784, duration: 0.11, gain: 0.075 },
    { frequency: 659, endFrequency: 988, duration: 0.11, gain: 0.075, delay: 0.1 },
    { frequency: 784, endFrequency: 1175, duration: 0.12, gain: 0.08, delay: 0.2 },
    { frequency: 988, endFrequency: 1568, duration: 0.16, gain: 0.085, delay: 0.32 },
    { frequency: 1318, endFrequency: 1760, duration: 0.2, gain: 0.075, delay: 0.5 },
  ]);
  for (let index = 0; index < 10; index += 1) {
    window.setTimeout(() => {
      playToneSequence([
        {
          frequency: 1046 + index * 58,
          endFrequency: 1568 + index * 46,
          duration: 0.08,
          gain: 0.045,
        },
        {
          frequency: 784 + index * 34,
          endFrequency: 1175 + index * 42,
          duration: 0.1,
          gain: 0.035,
          delay: 0.04,
        },
      ]);
    }, 620 + index * 180);
  }
  window.setTimeout(() => {
    playToneSequence([
      { frequency: 1046, endFrequency: 1568, duration: 0.16, gain: 0.075 },
      { frequency: 1318, endFrequency: 1975, duration: 0.18, gain: 0.08, delay: 0.12 },
      { frequency: 1568, endFrequency: 2093, duration: 0.24, gain: 0.075, delay: 0.28 },
    ]);
  }, 2600);
}

function playToneSequence(
  notes: Array<{ frequency: number; endFrequency: number; duration: number; gain: number; delay?: number }>,
) {
  if (!isForegroundPage()) return;
  const context = ensureToneAudioContext();
  if (!context) return;
  for (const note of notes) {
    const startTime = context.currentTime + (note.delay ?? 0);
    const gain = context.createGain();
    const oscillator = context.createOscillator();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(note.frequency, startTime);
    oscillator.frequency.exponentialRampToValueAtTime(note.endFrequency, startTime + note.duration * 0.72);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(note.gain, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + note.duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(startTime);
    oscillator.stop(startTime + note.duration + 0.02);
  }
}

function ensureToneAudioContext() {
  if (!isForegroundPage()) return null;
  const audioWindow = window as AudioWindow;
  const AudioContextClass = audioWindow.AudioContext || audioWindow.webkitAudioContext;
  if (!AudioContextClass) return null;
  toneAudioContext ??= new AudioContextClass();
  if (toneAudioContext.state === "suspended") void toneAudioContext.resume();
  return toneAudioContext;
}

function SentencePracticePreview({
  requireLastAnswer,
  lesson,
  zhuyinMap,
  disabled,
  doneCount,
  requiredCount,
  onSpeakStart,
  onSpeakEnd,
  onRoundDone,
}: {
  lesson: Lesson;
  zhuyinMap: Map<string, string>;
  disabled: boolean;
  doneCount: number;
  requireLastAnswer: boolean;
  requiredCount: number;
  onSpeakStart: (target: SpeechTarget) => void;
  onSpeakEnd: (target: SpeechTarget) => void;
  onRoundDone: (doneAfterThisRound: boolean) => void;
}) {
  const games = lesson.sentenceGames ?? [];
  const gameIndex = Math.min(doneCount, Math.max(0, requiredCount - 1));
  const game = games[gameIndex] ?? games[0];
  const sentence = game ? lesson.sentences.find((candidate) => candidate.id === game.sentenceId) ?? lesson.sentences[0] : lesson.sentences[0];
  const [pickedOptionIds, setPickedOptionIds] = useState<string[]>([]);
  const [roundComplete, setRoundComplete] = useState(false);
  const [completedGameId, setCompletedGameId] = useState<string | null>(null);
  const [recording, setRecording] = useState(false);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [teachPhase, setTeachPhase] = useState<TeachCharacterPhase>("reading");
  const [activeGameCharIndex, setActiveGameCharIndex] = useState<number | null>(null);
  const [askingGameCharIndex, setAskingGameCharIndex] = useState<number | null>(null);
  const [recordingGameCharIndex, setRecordingGameCharIndex] = useState<number | null>(null);
  const [foundGameIndexes, setFoundGameIndexes] = useState<Set<number>>(() => new Set());
  const [selectedPronunciationOptionId, setSelectedPronunciationOptionId] = useState<string | null>(null);
  const [answerRevealed, setAnswerRevealed] = useState(false);
  const [floatingRecordChar, setFloatingRecordChar] = useState<string | null>(null);
  const [mistakeOptionId, setMistakeOptionId] = useState<string | null>(null);
  const [mistakeFeedbackKey, setMistakeFeedbackKey] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const guideRunRef = useRef(0);
  const pressStartRef = useRef<number | null>(null);
  const primingPressActiveRef = useRef(false);
  const releasedDuringPrimeRef = useRef(false);
  const autoStopRecordingTimerRef = useRef<number | null>(null);
  const mistakeFeedbackTimerRef = useRef<number | null>(null);
  const recordingStreamRef = useRef<MediaStream | null>(null);
  const roundCompleteActionRef = useRef<HTMLDivElement | null>(null);
  const gameSentenceRef = useRef<HTMLDivElement | null>(null);
  const onSpeakStartRef = useRef(onSpeakStart);
  const onSpeakEndRef = useRef(onSpeakEnd);
  const han = sentence ? hanChars(sentence.text) : [];
  const targetIndex = game && sentence ? teachTargetIndex(game, sentence) : 0;
  const gameGuide = game && sentence ? gameGuideText(game, teachPhase) : "";
  const shuffledGameOptions = useMemo(() => {
    if (!game?.options?.length) return [];
    const shuffled = stableShuffledOptions(game.options, `${lesson.id}:${game.id}:${game.sentenceId}`);
    if (game.type === "choose-pronunciation") {
      return placeCorrectPronunciationOption(shuffled, (lesson.order - 1) % Math.min(shuffled.length, PRONUNCIATION_READERS.length));
    }
    if (game.type === "partial-order") {
      return keepPartialOrderOptionsUnsolved(shuffled);
    }
    return shuffled;
  }, [game?.id, game?.options, game?.sentenceId, game?.type, lesson.id, lesson.order]);

  const speakStageFour = useCallback(async (text: string) => {
    onSpeakStartRef.current("stage4");
    await speakGuide(text);
    onSpeakEndRef.current("stage4");
  }, []);

  useEffect(() => {
    onSpeakStartRef.current = onSpeakStart;
    onSpeakEndRef.current = onSpeakEnd;
  }, [onSpeakEnd, onSpeakStart]);

  useEffect(() => {
    setPickedOptionIds([]);
    setRoundComplete(false);
    setCompletedGameId(null);
    setRecording(false);
    setTeachPhase("reading");
    setActiveGameCharIndex(null);
    setAskingGameCharIndex(null);
    setRecordingGameCharIndex(null);
    setFoundGameIndexes(new Set());
    setSelectedPronunciationOptionId(null);
    setAnswerRevealed(false);
    setFloatingRecordChar(null);
    setMistakeOptionId(null);
    setMistakeFeedbackKey(0);
    setRecordedAudioUrl((current) => {
      if (current) URL.revokeObjectURL(current);
      return null;
    });
    mediaRecorderRef.current = null;
    recordedChunksRef.current = [];
    recordingStreamRef.current?.getTracks().forEach((track) => track.stop());
    recordingStreamRef.current = null;
    guideRunRef.current += 1;
    pressStartRef.current = null;
    primingPressActiveRef.current = false;
    releasedDuringPrimeRef.current = false;
    clearAutoStopRecordingTimer();
    clearMistakeFeedbackTimer();
  }, [game?.id]);

  useEffect(() => () => {
    if (recordedAudioUrl) URL.revokeObjectURL(recordedAudioUrl);
  }, [recordedAudioUrl]);

  useEffect(() => () => {
    if (autoStopRecordingTimerRef.current !== null) {
      window.clearTimeout(autoStopRecordingTimerRef.current);
    }
    if (mistakeFeedbackTimerRef.current !== null) {
      window.clearTimeout(mistakeFeedbackTimerRef.current);
    }
    recordingStreamRef.current?.getTracks().forEach((track) => track.stop());
  }, []);

  useEffect(() => {
    if (disabled || !game || !sentence || doneCount >= requiredCount) return;
    const runId = guideRunRef.current + 1;
    guideRunRef.current = runId;
    setActiveGameCharIndex(null);
    setAskingGameCharIndex(null);
    setRecordingGameCharIndex(null);

    if (game.type === "teach-character") {
      void runTeachCharacterIntro(runId);
      return;
    }

    void runHelperIntro(runId);
    // This effect intentionally starts a fresh helper sequence only when the
    // round identity changes. The helper functions read current refs/state
    // and should not restart just because a phase label or callback re-rendered.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [disabled, doneCount, game, requiredCount, sentence]);

  const doneAfterThisRound = doneCount + 1 >= requiredCount;
  const isCurrentRoundComplete = Boolean(game && roundComplete && completedGameId === game.id);
  const gameId = game?.id;
  const visibleRoundNumber = requiredCount > 0 ? Math.min(doneCount + 1, requiredCount) : 0;

  useEffect(() => {
    if (!isCurrentRoundComplete || disabled) return;
    void speakStageFour(roundCompletionText(doneAfterThisRound));
  }, [disabled, doneAfterThisRound, isCurrentRoundComplete, speakStageFour]);

  useEffect(() => {
    if (!isCurrentRoundComplete || disabled) return;
    let firstFrame = 0;
    let secondFrame = 0;
    firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        if (roundCompleteActionRef.current) scrollActiveLessonWorkIntoView(roundCompleteActionRef.current, { extraBottomInset: 280 });
      });
    });
    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
    };
  }, [disabled, gameId, isCurrentRoundComplete]);

  useEffect(() => {
    if (disabled || isCurrentRoundComplete || !gameId) return;
    let firstFrame = 0;
    let secondFrame = 0;
    firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        if (gameSentenceRef.current) scrollActiveLessonWorkIntoView(gameSentenceRef.current, { align: "top" });
      });
    });
    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
    };
  }, [disabled, gameId, isCurrentRoundComplete]);

  if (!game || !sentence) {
    return <p className="block-note">這一課還沒有設定句子遊戲。</p>;
  }

  const missingIndexes = game.missingIndexes?.length ? game.missingIndexes : [targetIndex];
  const currentPickedOptions = pickedOptionIds
    .map((id) => game.options?.find((option) => option.id === id))
    .filter((option): option is SentenceGameOption => Boolean(option));
  const filledBlanks = new Map<number, string>();
  missingIndexes.forEach((index, slotIndex) => {
    filledBlanks.set(index, currentPickedOptions[slotIndex]?.text ?? "");
  });
  const answerFilledBlanks = new Map<number, string>();
  missingIndexes.forEach((index) => {
    answerFilledBlanks.set(index, han[index] ?? "");
  });
  const optionPickLimits = new Map<string, number>();
  if (game.type === "missing-character" || game.type === "partial-order") {
    shuffledGameOptions.forEach((option) => {
      const requiredUses = missingIndexes.reduce((count, index) => count + (han[index] === option.text ? 1 : 0), 0);
      if (requiredUses > 1) optionPickLimits.set(option.id, requiredUses);
    });
  }

  function completeRound() {
    if (isCurrentRoundComplete || disabled || doneCount >= requiredCount) return;
    interruptStageFourGuide();
    setAnswerRevealed(false);
    setCompletedGameId(game.id);
    setRoundComplete(true);
    playCelebrateChime();
  }

  function interruptStageFourGuide() {
    guideRunRef.current += 1;
    stopPlayback();
    setActiveGameCharIndex(null);
  }

  function resetCurrentRound() {
    guideRunRef.current += 1;
    const resetRunId = guideRunRef.current;
    stopPlayback();
    clearAutoStopRecordingTimer();
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      recorder.ondataavailable = null;
      recorder.onstop = null;
      recorder.stop();
    }
    recordingStreamRef.current?.getTracks().forEach((track) => track.stop());
    recordingStreamRef.current = null;
    mediaRecorderRef.current = null;
    recordedChunksRef.current = [];
    setPickedOptionIds([]);
    setRoundComplete(false);
    setCompletedGameId(null);
    setRecording(false);
    setRecordedAudioUrl((current) => {
      if (current) URL.revokeObjectURL(current);
      return null;
    });
    setTeachPhase("reading");
    setActiveGameCharIndex(null);
    setAskingGameCharIndex(null);
    setRecordingGameCharIndex(null);
    setFoundGameIndexes(new Set());
    setSelectedPronunciationOptionId(null);
    setAnswerRevealed(false);
    setFloatingRecordChar(null);
    setMistakeOptionId(null);
    setMistakeFeedbackKey(0);
    pressStartRef.current = null;
    primingPressActiveRef.current = false;
    releasedDuringPrimeRef.current = false;
    clearMistakeFeedbackTimer();
    if (game.type === "teach-character") {
      void runTeachCharacterIntro(resetRunId);
      return;
    }
    void runHelperIntro(resetRunId);
  }

  function revealAnswer() {
    if (disabled || isCurrentRoundComplete) return;
    guideRunRef.current += 1;
    stopPlayback();
    clearAutoStopRecordingTimer();
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      recorder.ondataavailable = null;
      recorder.onstop = null;
      recorder.stop();
    }
    recordingStreamRef.current?.getTracks().forEach((track) => track.stop());
    recordingStreamRef.current = null;
    setRecording(false);
    setRecordingGameCharIndex(null);
    setFloatingRecordChar(null);
    setMistakeOptionId(null);
    setMistakeFeedbackKey(0);
    setTeachPhase("reading");
    setActiveGameCharIndex(null);
    setAskingGameCharIndex(null);
    setAnswerRevealed(true);
    clearMistakeFeedbackTimer();
    void speakStageFour(answerRevealText(game, sentence, zhuyinMap, shuffledGameOptions));
  }

  function skipCurrentRound() {
    if (disabled || isCurrentRoundComplete || doneCount >= requiredCount) return;
    guideRunRef.current += 1;
    stopPlayback();
    clearAutoStopRecordingTimer();
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      recorder.ondataavailable = null;
      recorder.onstop = null;
      recorder.stop();
    }
    recordingStreamRef.current?.getTracks().forEach((track) => track.stop());
    recordingStreamRef.current = null;
    mediaRecorderRef.current = null;
    recordedChunksRef.current = [];
    setPickedOptionIds([]);
    setRoundComplete(false);
    setCompletedGameId(null);
    setRecording(false);
    setRecordedAudioUrl((current) => {
      if (current) URL.revokeObjectURL(current);
      return null;
    });
    setTeachPhase("reading");
    setActiveGameCharIndex(null);
    setAskingGameCharIndex(null);
    setRecordingGameCharIndex(null);
    setFoundGameIndexes(new Set());
    setSelectedPronunciationOptionId(null);
    setAnswerRevealed(false);
    setFloatingRecordChar(null);
    setMistakeOptionId(null);
    setMistakeFeedbackKey(0);
    pressStartRef.current = null;
    primingPressActiveRef.current = false;
    releasedDuringPrimeRef.current = false;
    clearMistakeFeedbackTimer();
    onRoundDone(doneAfterThisRound);
  }

  function clearAutoStopRecordingTimer() {
    if (autoStopRecordingTimerRef.current === null) return;
    window.clearTimeout(autoStopRecordingTimerRef.current);
    autoStopRecordingTimerRef.current = null;
  }

  function clearMistakeFeedbackTimer() {
    if (mistakeFeedbackTimerRef.current === null) return;
    window.clearTimeout(mistakeFeedbackTimerRef.current);
    mistakeFeedbackTimerRef.current = null;
  }

  function showCardMistakeFeedback(optionId: string, afterFeedback: () => void) {
    clearMistakeFeedbackTimer();
    playCardResetChime();
    setMistakeOptionId(optionId);
    setMistakeFeedbackKey((current) => current + 1);
    mistakeFeedbackTimerRef.current = window.setTimeout(() => {
      mistakeFeedbackTimerRef.current = null;
      setMistakeOptionId(null);
      afterFeedback();
    }, 560);
  }

  function scheduleTapRecordingStop() {
    clearAutoStopRecordingTimer();
    autoStopRecordingTimerRef.current = window.setTimeout(() => {
      autoStopRecordingTimerRef.current = null;
      stopRecording();
    }, TEACH_TAP_RECORDING_MS);
  }

  async function runHelperIntro(runId: number) {
    if (!game || !sentence) return;
    await speakStageFour(gameIntroText(game));
    if (guideRunRef.current !== runId) return;
    if (game.type === "find-character" || game.type === "missing-character" || game.type === "partial-order") {
      await playSentence(sentence, {
        onTime: (elapsedMs) => setActiveGameCharIndex(activeTimingIndex(sentence, elapsedMs)),
        onEnded: () => setActiveGameCharIndex(null),
        onError: () => setActiveGameCharIndex(null),
      });
      if (guideRunRef.current !== runId) return;
    }
    setActiveGameCharIndex(null);
    await speakStageFour(gameGuideText(game, teachPhase));
  }

  async function runTeachCharacterIntro(runId: number) {
    if (!game || !sentence) return;
    const timing = sentence.audio?.charTimings.find((item) => item.charIndex === targetIndex);
    setTeachPhase("reading");
    await speakStageFour("小兔子說，我要來念念看這句話。");
    if (guideRunRef.current !== runId) return;
    if (game.teachAudio?.prefixSrc) {
      await playAudioSrc(game.teachAudio.prefixSrc);
    } else if (sentence.audio?.src && timing) {
      const prefixEndMs = teachPrefixEndMs(sentence, targetIndex) ?? timing.startMs;
      await playAudioRange(sentence.audio.src, 0, prefixEndMs, {
        onTime: (elapsedMs) => setActiveGameCharIndex(activeTimingIndex(sentence, Math.min(elapsedMs, prefixEndMs))),
      });
    } else {
      await playSpokenText(han.slice(0, targetIndex).join(""));
    }
    if (guideRunRef.current !== runId) return;
    await waitMs(520);
    if (guideRunRef.current !== runId) return;
    setActiveGameCharIndex(null);
    setAskingGameCharIndex(targetIndex);
    setTeachPhase("asking");
    await speakStageFour("哇！這個字我不會念，請你幫我念。請按住紅框的字不放。");
    if (guideRunRef.current !== runId) return;
    setTeachPhase("ready");
  }

  function replayInstruction() {
    if (disabled) return;
    guideRunRef.current += 1;
    if (game.type === "teach-character" && !answerRevealed && !isCurrentRoundComplete && teachPhase === "reading") {
      stopPlayback();
      setActiveGameCharIndex(null);
      setAskingGameCharIndex(targetIndex);
      setTeachPhase("ready");
      void speakStageFour(gameGuideText(game, "ready"));
      return;
    }
    void speakStageFour(
      answerRevealed
        ? answerRevealText(game, sentence, zhuyinMap, shuffledGameOptions)
        : isCurrentRoundComplete
          ? roundCompletionText(doneAfterThisRound)
          : gameGuideText(game, teachPhase),
    );
  }

  async function replayCurrentSentence() {
    if (disabled || !sentence) return;
    const runId = guideRunRef.current + 1;
    const shouldRestoreTeachReady =
      game.type === "teach-character" && !answerRevealed && !isCurrentRoundComplete && teachPhase === "reading";
    guideRunRef.current = runId;
    setActiveGameCharIndex(null);
    onSpeakStartRef.current("stage4");
    try {
      await playSentence(sentence, {
        onTime: (elapsedMs) => {
          if (guideRunRef.current === runId) setActiveGameCharIndex(activeTimingIndex(sentence, elapsedMs));
        },
        onEnded: () => {
          if (guideRunRef.current === runId) setActiveGameCharIndex(null);
        },
        onError: () => {
          if (guideRunRef.current === runId) setActiveGameCharIndex(null);
        },
      });
    } finally {
      if (guideRunRef.current === runId) {
        setActiveGameCharIndex(null);
        if (shouldRestoreTeachReady) {
          setAskingGameCharIndex(targetIndex);
          setTeachPhase("ready");
        }
        onSpeakEndRef.current("stage4");
      }
    }
  }

  async function handleFindChar(index: number) {
    if (answerRevealed) return;
    interruptStageFourGuide();
    if (index !== targetIndex) {
      playMissChime();
      void speakStageFour("再找找看。");
      return;
    }
    setFoundGameIndexes(new Set([index]));
    playFoundChime();
    await speakStageFour(stageFourPraise("找到了", doneCount));
    completeRound();
  }

  async function handleMissingOption(option: SentenceGameOption) {
    if (answerRevealed || mistakeOptionId) return;
    interruptStageFourGuide();
    if (!option.correct) {
      showCardMistakeFeedback(option.id, () => setPickedOptionIds([]));
      void speakStageFour("不是這個，再找找看。");
      return;
    }
    const matchingBlankCount = missingIndexes.filter((index) => han[index] === option.text).length;
    setPickedOptionIds(Array.from({ length: Math.max(1, matchingBlankCount) }, () => option.id));
    await speakStageFour(stageFourPraise("找回來了", doneCount));
    completeRound();
  }

  async function handleOrderOption(option: SentenceGameOption) {
    if (answerRevealed || mistakeOptionId) return;
    const pickedCount = pickedOptionIds.filter((id) => id === option.id).length;
    if (pickedCount >= (optionPickLimits.get(option.id) ?? 1)) return;
    const expectedText = han[missingIndexes[pickedOptionIds.length]];
    interruptStageFourGuide();
    if (option.text !== expectedText) {
      showCardMistakeFeedback(option.id, () => setPickedOptionIds([]));
      void speakStageFour("順序不對，再排一次。");
      return;
    }
    const nextPicked = [...pickedOptionIds, option.id];
    setPickedOptionIds(nextPicked);
    if (nextPicked.length >= missingIndexes.length) {
      await speakStageFour(stageFourPraise("排好了", doneCount));
      completeRound();
    }
  }

  async function handleChoiceAudio(option: SentenceGameOption, _readerName: string) {
    const runId = guideRunRef.current + 1;
    guideRunRef.current = runId;
    onSpeakStartRef.current("stage4");
    try {
      if (option.audioSrc) {
        const result = await playAudioSrc(option.audioSrc);
        if (result === "ended" || guideRunRef.current !== runId) return;
      }
      if (guideRunRef.current === runId) await playSpokenText(option.text);
    } finally {
      if (guideRunRef.current === runId) onSpeakEndRef.current("stage4");
    }
  }

  async function handlePronunciationChoice(option: SentenceGameOption) {
    if (answerRevealed) return;
    interruptStageFourGuide();
    setSelectedPronunciationOptionId(option.id);
    if (!option.correct) {
      playMissChime();
      void speakStageFour("好像不對，再聽聽看。");
      return;
    }
    playFoundChime();
    await speakStageFour(stageFourPraise("對了", doneCount));
    completeRound();
  }

  async function startRecordingAfterDing() {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      primingPressActiveRef.current = false;
      await speakStageFour("這個瀏覽器不能錄音，小兔子先謝謝你。");
      completeRound();
      return;
    }
    await playRecordingReadyDing();
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      primingPressActiveRef.current = false;
      await speakStageFour("小兔子聽不到麥克風。請打開麥克風，再幫小兔子一次。");
      completeRound();
      return;
    }
    const autoStopAfterStart = releasedDuringPrimeRef.current;
    recordedChunksRef.current = [];
    recordingStreamRef.current = stream;
    const recorder = new MediaRecorder(stream);
    mediaRecorderRef.current = recorder;
    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) recordedChunksRef.current.push(event.data);
    };
    recorder.onstop = () => {
      clearAutoStopRecordingTimer();
      stream.getTracks().forEach((track) => track.stop());
      recordingStreamRef.current = null;
      const blob = new Blob(recordedChunksRef.current, { type: recorder.mimeType || "audio/webm" });
      const url = URL.createObjectURL(blob);
      setRecordedAudioUrl((current) => {
        if (current) URL.revokeObjectURL(current);
        return url;
      });
      setRecording(false);
      setRecordingGameCharIndex(null);
      setFloatingRecordChar(null);
      const heldMs = pressStartRef.current === null ? 0 : Date.now() - pressStartRef.current;
      pressStartRef.current = null;
      if (heldMs < 500) {
        URL.revokeObjectURL(url);
        setRecordedAudioUrl(null);
        void speakStageFour("要按久一點，再念一次給小兔子聽。");
        setTeachPhase("ready");
        return;
      }
      void handleTeachRecordingDone(url);
    };
    setRecording(true);
    setTeachPhase("recording");
    setRecordingGameCharIndex(targetIndex);
    setFloatingRecordChar(game.targetChar);
    pressStartRef.current = Date.now();
    primingPressActiveRef.current = false;
    recorder.start();
    if (autoStopAfterStart) scheduleTapRecordingStop();
  }

  function stopRecording() {
    const recorder = mediaRecorderRef.current;
    if (!recorder || recorder.state === "inactive") return;
    recorder.stop();
  }

  async function handleTeachPressStart(index: number) {
    if (disabled || answerRevealed || isCurrentRoundComplete || game.type !== "teach-character") return;
    const canStartRecording = teachPhase === "ready" || teachPhase === "asking";
    if (index !== targetIndex || !canStartRecording || recording || mediaRecorderRef.current?.state === "recording") return;
    if (teachPhase === "asking") {
      guideRunRef.current += 1;
      stopPlayback();
      setActiveGameCharIndex(null);
      setAskingGameCharIndex(targetIndex);
    }
    ensureToneAudioContext();
    primeRecordingDingAudio();
    releasedDuringPrimeRef.current = false;
    primingPressActiveRef.current = true;
    setTeachPhase("priming");
    setFloatingRecordChar(game.targetChar);
    await speakStageFour("聽到鈴聲，就大聲念出來。");
    await startRecordingAfterDing();
  }

  function handleTeachPressEnd(index: number) {
    if (index !== targetIndex || game.type !== "teach-character") return;
    if (primingPressActiveRef.current || teachPhase === "priming") {
      releasedDuringPrimeRef.current = true;
      primingPressActiveRef.current = false;
      return;
    }
    if (recording || mediaRecorderRef.current?.state === "recording") stopRecording();
  }

  async function handleTeachRecordingDone(url: string) {
    const timing = sentence.audio?.charTimings.find((item) => item.charIndex === targetIndex);
    setTeachPhase("reciting");
    setAskingGameCharIndex(null);
    setActiveGameCharIndex(null);
    await speakStageFour("我聽到了。我來試試看。");
    if (game.teachAudio?.prefixSrc || game.teachAudio?.suffixSrc) {
      if (game.teachAudio.prefixSrc) await playAudioSrc(game.teachAudio.prefixSrc);
      setActiveGameCharIndex(targetIndex);
      await playRecordedAudioUrl(url);
      setActiveGameCharIndex(null);
      if (game.teachAudio.suffixSrc) await playAudioSrc(game.teachAudio.suffixSrc);
    } else if (sentence.audio?.src && timing) {
      const prefixEndMs = teachPrefixEndMs(sentence, targetIndex) ?? timing.startMs;
      await playAudioRange(sentence.audio.src, 0, prefixEndMs, {
        onTime: (elapsedMs) => setActiveGameCharIndex(activeTimingIndex(sentence, Math.min(elapsedMs, prefixEndMs))),
      });
      setActiveGameCharIndex(targetIndex);
      await playRecordedAudioUrl(url);
      setActiveGameCharIndex(null);
      await playAudioRange(sentence.audio.src, timing.endMs, sentence.audio.durationMs, {
        onTime: (elapsedMs) => setActiveGameCharIndex(activeTimingIndex(sentence, elapsedMs)),
      });
    } else {
      await playSpokenText(han.slice(0, targetIndex).join(""));
      setActiveGameCharIndex(targetIndex);
      await playRecordedAudioUrl(url);
      setActiveGameCharIndex(null);
      await playSpokenText(han.slice(targetIndex + 1).join(""));
    }
    setActiveGameCharIndex(null);
    setTeachPhase("done");
    await speakStageFour(stageFourPraise("學會了", doneCount));
    completeRound();
  }

  const gameBody = (() => {
    if (game.type === "find-character") {
      return (
        <>
          <div ref={gameSentenceRef}>
            <SentenceGameLine
              sentence={sentence}
              zhuyinMap={zhuyinMap}
              targetChar={isCurrentRoundComplete || answerRevealed ? game.targetChar : undefined}
              activeIndex={activeGameCharIndex}
              clickable
              foundIndexes={isCurrentRoundComplete || answerRevealed ? new Set([targetIndex]) : foundGameIndexes}
              onCharClick={handleFindChar}
            />
          </div>
          <button type="button" className="sentence-replay-button" disabled={disabled} onClick={() => void replayCurrentSentence()}>
            🔊 重播這一句
          </button>
        </>
      );
    }

    if (game.type === "teach-character") {
      return (
        <>
          <div ref={gameSentenceRef}>
            <SentenceGameLine
              sentence={sentence}
              zhuyinMap={zhuyinMap}
              targetChar={answerRevealed || teachPhase !== "reading" ? game.targetChar : undefined}
              activeIndex={activeGameCharIndex}
              askingIndex={answerRevealed ? targetIndex : askingGameCharIndex}
              recordingIndex={recordingGameCharIndex}
              foundIndexes={teachPhase === "done" || isCurrentRoundComplete || answerRevealed ? new Set([targetIndex]) : new Set()}
              onCharPressStart={handleTeachPressStart}
              onCharPressEnd={handleTeachPressEnd}
            />
          </div>
          {floatingRecordChar && (
            <div className={`floating-record-char${recording ? " recording" : ""}`} aria-hidden>
              {floatingRecordChar}
            </div>
          )}
          <button type="button" className="sentence-replay-button" disabled={disabled || recording} onClick={() => void replayCurrentSentence()}>
            🔊 重播這一句
          </button>
        </>
      );
    }

    if (game.type === "missing-character") {
      return (
        <>
          <div ref={gameSentenceRef}>
            <SentenceGameLine
              sentence={sentence}
              zhuyinMap={zhuyinMap}
              activeIndex={activeGameCharIndex}
              blanks={answerRevealed ? answerFilledBlanks : filledBlanks}
              mistakeKey={mistakeFeedbackKey}
              mistakeActive={Boolean(mistakeOptionId)}
            />
          </div>
          <button type="button" className="sentence-replay-button" disabled={disabled} onClick={() => void replayCurrentSentence()}>
            🔊 重播這一句
          </button>
          <div className="sentence-game-action-area">
            <GameOptionGrid
              options={shuffledGameOptions}
              pickedOptionIds={pickedOptionIds}
              optionPickLimits={optionPickLimits}
              disabled={answerRevealed || Boolean(mistakeOptionId)}
              showAnswer={answerRevealed}
              mistakeOptionId={mistakeOptionId}
              mistakeKey={mistakeFeedbackKey}
              onPick={handleMissingOption}
            />
          </div>
        </>
      );
    }

    if (game.type === "partial-order") {
      return (
        <>
          <div ref={gameSentenceRef}>
            <SentenceGameLine
              sentence={sentence}
              zhuyinMap={zhuyinMap}
              targetChar={game.targetChar}
              activeIndex={activeGameCharIndex}
              blanks={answerRevealed ? answerFilledBlanks : filledBlanks}
              mistakeKey={mistakeFeedbackKey}
              mistakeActive={Boolean(mistakeOptionId)}
            />
          </div>
          <button type="button" className="sentence-replay-button" disabled={disabled} onClick={() => void replayCurrentSentence()}>
            🔊 重播這一句
          </button>
          <div className="sentence-game-action-area">
            <GameOptionGrid
              options={shuffledGameOptions}
              pickedOptionIds={pickedOptionIds}
              optionPickLimits={optionPickLimits}
              disabled={answerRevealed || Boolean(mistakeOptionId)}
              showAnswer={answerRevealed}
              mistakeOptionId={mistakeOptionId}
              mistakeKey={mistakeFeedbackKey}
              onPick={handleOrderOption}
            />
          </div>
        </>
      );
    }

    return (
      <>
        <div ref={gameSentenceRef}>
          <SentenceCard
            sentence={sentence}
            zhuyinMap={zhuyinMap}
            activeCharIndex={null}
            className="stage-four-sentence-card"
          />
        </div>
        <button type="button" className="sentence-replay-button" disabled={disabled} onClick={() => void replayCurrentSentence()}>
          🔊 重播這一句
        </button>
        <div className="sentence-game-action-area">
          <PronunciationChoiceGrid
            options={shuffledGameOptions}
            disabled={disabled || answerRevealed}
            roundComplete={isCurrentRoundComplete || answerRevealed}
            selectedOptionId={selectedPronunciationOptionId}
            onHear={handleChoiceAudio}
            onChoose={handlePronunciationChoice}
          />
        </div>
      </>
    );
  })();

  return (
    <>
      <div className="practice-meta">
        <span className="pill">{SENTENCE_GAME_LABELS[game.type]}</span>
        <span className="pill">
          {visibleRoundNumber} / {requiredCount}
        </span>
        {!isCurrentRoundComplete && !(requireLastAnswer && doneAfterThisRound) && (
          <button
            type="button"
            className="stage-four-skip-button"
            disabled={disabled}
            title="跳過這一題"
            aria-label="跳過這一題"
            onClick={skipCurrentRound}
          >
            →
          </button>
        )}
      </div>
      <StageFourHelper text={gameGuide} onReplay={replayInstruction} />
      {gameBody}
      {!isCurrentRoundComplete && (
        <div className={`answer-rescue-panel${answerRevealed ? " revealed" : ""}`}>
          {!answerRevealed ? (
            <button type="button" className="btn answer-reveal-button" disabled={disabled} onClick={revealAnswer}>
              按我看解答
            </button>
          ) : (
            <>
              <p className="answer-copy">{answerRevealText(game, sentence, zhuyinMap, shuffledGameOptions)}</p>
              <button type="button" className="btn answer-retry-button" onClick={resetCurrentRound}>
                重新挑戰這一題
              </button>
            </>
          )}
        </div>
      )}
      {isCurrentRoundComplete && (
        <div ref={roundCompleteActionRef} className="sentence-game-complete">
          <div className="sentence-game-complete-actions">
            <button type="button" className="btn redo-game-button" disabled={disabled} onClick={resetCurrentRound}>
              重做這一題
            </button>
            <button type="button" className="btn next-game-button" onClick={() => onRoundDone(doneAfterThisRound)}>
              {doneAfterThisRound ? "領取獎勵" : "下一題"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function gameIntroText(game: SentenceGame) {
  if (game.type === "find-character") {
    return "小兔子說，我先聽這一句話。";
  }
  if (game.type === "missing-character") {
    return "小兔子說，我先聽這一句話。";
  }
  if (game.type === "partial-order") {
    return "小兔子說，字卡弄亂了，我不知道怎麼排。請先聽這一句話。";
  }
  if (game.type === "choose-pronunciation") {
    return "小兔子說，我的朋友都要念這一句話，我分不清楚誰念得對。";
  }
  return "小兔子說，我要來念念看這句話。";
}

function roundCompletionText(doneAfterThisRound: boolean) {
  if (doneAfterThisRound) {
    return "要領獎勵，請按紅色按鈕。";
  }
  return "要做下一題，請按紅色按鈕。";
}

function stageFourPraise(base: string, doneCount: number) {
  const praises = ["你好棒", "你好厲害", "太棒了", "做得很好", "很會幫忙"];
  return `${base}，${praises[doneCount % praises.length]}。`;
}

function gameGuideText(game: SentenceGame, teachPhase: TeachCharacterPhase = "reading") {
  if (game.type === "find-character") {
    return `小兔子找不到「${game.targetChar}」。請幫小兔子找到「${game.targetChar}」這個字，然後點一下。`;
  }
  if (game.type === "teach-character") {
    if (teachPhase === "ready" || teachPhase === "priming" || teachPhase === "recording") {
      return "請按住紅框的字不放。聽到鈴聲，就大聲念出來。";
    }
    if (teachPhase === "reciting") {
      return "小兔子正在把句子念完。";
    }
    return "小兔子會停在不會念的字，請你幫牠。";
  }
  if (game.type === "missing-character") {
    return "有一個字不見了。請按下面的字卡，把它找回來。";
  }
  if (game.type === "partial-order") {
    return `請照順序點下面的字卡，幫小兔子把字卡放回去。`;
  }
  return "請按每個小動物的頭像，聽牠念。誰念對了，就按旁邊的勾勾。";
}

function answerRevealText(
  game: SentenceGame,
  sentence: LessonSentence,
  zhuyinMap: Map<string, string>,
  displayOptions: SentenceGameOption[] = game.options ?? [],
) {
  const han = hanChars(sentence.text);
  const targetIndex = teachTargetIndex(game, sentence);
  if (game.type === "find-character") {
    return `解答是「${game.targetChar}」。`;
  }
  if (game.type === "teach-character") {
    const zhuyin = sentenceZhuyin(sentence, zhuyinMap, targetIndex, game.targetChar);
    return zhuyin ? `解答是「${game.targetChar}」，念作${zhuyin}。` : `解答是「${game.targetChar}」。`;
  }
  if (game.type === "missing-character") {
    const missingIndexes = game.missingIndexes?.length ? game.missingIndexes : [targetIndex];
    return `解答是「${missingIndexes.map((index) => han[index] ?? "").join("")}」。`;
  }
  if (game.type === "partial-order") {
    const missingIndexes = game.missingIndexes?.length ? game.missingIndexes : [targetIndex];
    return `正確順序是「${missingIndexes.map((index) => han[index] ?? "").join("")}」。`;
  }
  const correctOption = displayOptions.find((option) => option.correct);
  const correctIndex = correctOption ? displayOptions.findIndex((option) => option.id === correctOption.id) : -1;
  const reader = correctIndex >= 0 ? PRONUNCIATION_READERS[correctIndex % PRONUNCIATION_READERS.length] : null;
  return reader ? `解答是${reader.name}念得對。` : "解答已經標出來了。";
}

function StageFourHelper({ text, onReplay }: { text: string; onReplay: () => void }) {
  return (
    <div className="stage-four-helper">
      <div className="helper-avatar" aria-hidden>🐰</div>
      <div className="helper-bubble">
        <p>{text}</p>
        <button type="button" className="helper-replay" onClick={onReplay}>
          🔊 再聽一次
        </button>
      </div>
    </div>
  );
}

function SentenceGameLine({
  sentence,
  zhuyinMap,
  targetChar,
  activeIndex,
  askingIndex,
  recordingIndex,
  blanks,
  clickable = false,
  foundIndexes = new Set<number>(),
  mistakeKey = 0,
  mistakeActive = false,
  onCharClick,
  onCharPressStart,
  onCharPressEnd,
}: {
  sentence: LessonSentence;
  zhuyinMap: Map<string, string>;
  targetChar?: string;
  activeIndex?: number | null;
  askingIndex?: number | null;
  recordingIndex?: number | null;
  blanks?: Map<number, string>;
  clickable?: boolean;
  foundIndexes?: Set<number>;
  mistakeKey?: number;
  mistakeActive?: boolean;
  onCharClick?: (hanIndex: number) => void | Promise<void>;
  onCharPressStart?: (hanIndex: number) => void;
  onCharPressEnd?: (hanIndex: number) => void;
}) {
  let hanIndex = -1;
  const displayLines = sentence.displayLines?.length ? sentence.displayLines : [sentence.text];
  return (
    <div className={`sentence-card sentence-game-card${mistakeActive ? " mistake" : ""}`} data-mistake-key={mistakeKey}>
      <div className="sentence-line" aria-label={sentence.text}>
        {displayLines.map((line, lineIndex) => (
          <div key={`${sentence.id}-game-line-${lineIndex}`} className="sentence-line-row">
            {Array.from(line).map((char, index) => {
              if (!isHan(char)) {
                return (
                  <span key={`${char}-${lineIndex}-${index}`} className="punctuation">
                    {char}
                  </span>
                );
              }
              hanIndex += 1;
              const blankValue = blanks?.get(hanIndex);
              if (blankValue !== undefined) {
                return (
                  <span key={`${char}-${lineIndex}-${index}`} className={`sentence-blank${blankValue ? " filled" : ""}`}>
                    {blankValue || "？"}
                  </span>
                );
              }
              const token = (
                <>
                  <span className="hanzi">{char}</span>
                  <Zhuyin value={sentenceZhuyin(sentence, zhuyinMap, hanIndex, char)} />
                </>
              );
              const className = `char-token${foundIndexes.has(hanIndex) ? " found" : ""}${
                targetChar === char ? " target-game-char" : ""
              }${hanIndex === activeIndex ? " active" : ""}${hanIndex === askingIndex ? " asking" : ""}${
                hanIndex === recordingIndex ? " recording" : ""
              }`;
              if (clickable || onCharPressStart) {
                const currentIndex = hanIndex;
                return (
                  <button
                    type="button"
                    key={`${char}-${lineIndex}-${index}`}
                    className={className}
                    onClick={clickable ? () => void onCharClick?.(currentIndex) : undefined}
                    onContextMenu={(event) => event.preventDefault()}
                    onPointerDown={
                      onCharPressStart
                        ? (event) => {
                            event.preventDefault();
                            event.currentTarget.setPointerCapture(event.pointerId);
                            onCharPressStart(currentIndex);
                          }
                        : undefined
                    }
                    onPointerUp={
                      onCharPressEnd
                        ? (event) => {
                            event.preventDefault();
                            onCharPressEnd(currentIndex);
                          }
                        : undefined
                    }
                    onPointerCancel={onCharPressEnd ? () => onCharPressEnd(currentIndex) : undefined}
                  >
                    {token}
                  </button>
                );
              }
              return (
                <span key={`${char}-${lineIndex}-${index}`} className={className}>
                  {token}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

const PRONUNCIATION_READERS = [
  { emoji: "🐸", name: "小青蛙" },
  { emoji: "🦊", name: "小狐狸" },
  { emoji: "🐻", name: "小熊" },
  { emoji: "🐷", name: "小豬" },
];

function stableShuffledOptions(options: SentenceGameOption[], seed: string) {
  const shuffled = [...options];
  let state = hashSeed(seed);
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    state = nextShuffleState(state);
    const swapIndex = state % (index + 1);
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  if (shuffled.length > 1 && shuffled.every((option, index) => option.id === options[index].id)) {
    const offset = (hashSeed(`${seed}:rotate`) % (shuffled.length - 1)) + 1;
    return [...shuffled.slice(offset), ...shuffled.slice(0, offset)];
  }
  return shuffled;
}

function placeCorrectPronunciationOption(options: SentenceGameOption[], correctIndex: number) {
  const currentCorrectIndex = options.findIndex((option) => option.correct);
  if (currentCorrectIndex < 0 || currentCorrectIndex === correctIndex) return options;
  const ordered = [...options];
  const [correctOption] = ordered.splice(currentCorrectIndex, 1);
  ordered.splice(Math.min(correctIndex, ordered.length), 0, correctOption);
  return ordered;
}

function keepPartialOrderOptionsUnsolved(options: SentenceGameOption[]) {
  if (options.length <= 1) return options;
  if (!options.every((option, index) => option.correctOrder === index)) return options;
  return [...options.slice(1), options[0]];
}

function hashSeed(value: string) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function nextShuffleState(state: number) {
  return (Math.imul(state, 1664525) + 1013904223) >>> 0;
}

function PronunciationChoiceGrid({
  options,
  disabled,
  roundComplete,
  selectedOptionId,
  onHear,
  onChoose,
}: {
  options: SentenceGameOption[];
  disabled: boolean;
  roundComplete: boolean;
  selectedOptionId: string | null;
  onHear: (option: SentenceGameOption, readerName: string) => void | Promise<void>;
  onChoose: (option: SentenceGameOption) => void | Promise<void>;
}) {
  return (
    <div className="pronunciation-choice-grid">
      {options.map((option, index) => {
        const reader = PRONUNCIATION_READERS[index % PRONUNCIATION_READERS.length];
        const isSelected = selectedOptionId === option.id || (roundComplete && option.correct);
        const isWrong = selectedOptionId === option.id && !option.correct;
        return (
          <div key={option.id} className={`pronunciation-choice${isSelected ? " chosen" : ""}${isWrong ? " wrong" : ""}`}>
            <button
              type="button"
              className="reader-avatar reader-avatar-button"
              disabled={disabled}
              aria-label={`聽${reader.name}念`}
              onClick={() => void onHear(option, reader.name)}
            >
              <span aria-hidden>{reader.emoji}</span>
            </button>
            <strong>{reader.name}</strong>
            <button
              type="button"
              className={`reader-check-button${isSelected ? " selected" : ""}${isWrong ? " wrong" : ""}`}
              disabled={disabled || roundComplete}
              aria-label={`選${reader.name}念對了`}
              onClick={() => void onChoose(option)}
            >
              ✓
            </button>
          </div>
        );
      })}
    </div>
  );
}

function GameOptionGrid({
  options,
  pickedOptionIds,
  optionPickLimits,
  disabled = false,
  showAnswer = false,
  mistakeOptionId,
  mistakeKey = 0,
  onPick,
}: {
  options: SentenceGameOption[];
  pickedOptionIds: string[];
  optionPickLimits?: ReadonlyMap<string, number>;
  disabled?: boolean;
  showAnswer?: boolean;
  mistakeOptionId?: string | null;
  mistakeKey?: number;
  onPick: (option: SentenceGameOption) => void | Promise<void>;
}) {
  return (
    <div className={`game-option-grid${mistakeOptionId ? " mistake" : ""}`} data-mistake-key={mistakeKey}>
      {options.map((option) => {
        const pickedCount = pickedOptionIds.filter((id) => id === option.id).length;
        const pickedDisabled = pickedCount >= (optionPickLimits?.get(option.id) ?? 1);
        const isMistake = mistakeOptionId === option.id;
        return (
          <button
            key={option.id}
            className={`game-option${pickedCount > 0 ? " picked" : ""}${showAnswer && option.correct ? " answer" : ""}${
              isMistake ? " mistake" : ""
            }`}
            disabled={disabled || pickedDisabled}
            onClick={() => void onPick(option)}
          >
            {option.text}
          </button>
        );
      })}
    </div>
  );
}

function SentenceCard({
  sentence,
  zhuyinMap,
  activeCharIndex,
  className,
}: {
  sentence: LessonSentence;
  zhuyinMap: Map<string, string>;
  activeCharIndex: number | null;
  className?: string;
}) {
  let hanIndex = -1;
  const displayLines = sentence.displayLines?.length ? sentence.displayLines : [sentence.text];
  return (
    <div className={`sentence-card${className ? ` ${className}` : ""}`}>
      <div className="sentence-line" aria-label={sentence.text}>
        {displayLines.map((line, lineIndex) => (
          <div key={`${sentence.id}-line-${lineIndex}`} className="sentence-line-row">
            {Array.from(line).map((char, index) => {
              if (!isHan(char)) {
                return (
                  <span key={`${char}-${lineIndex}-${index}`} className="punctuation">
                    {char}
                  </span>
                );
              }
              hanIndex += 1;
              return (
                <span
                  key={`${char}-${lineIndex}-${index}`}
                  className={`char-token${hanIndex === activeCharIndex ? " active" : ""}`}
                >
                  <span className="hanzi">{char}</span>
                  <Zhuyin value={sentenceZhuyin(sentence, zhuyinMap, hanIndex, char)} />
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function sentenceZhuyin(sentence: LessonSentence, zhuyinMap: Map<string, string>, hanIndex: number, char: string) {
  return sentence.zhuyinOverrides?.[String(hanIndex)] ?? zhuyinMap.get(char) ?? "";
}

function Zhuyin({ value, size = "normal" }: { value: string; size?: "normal" | "large" }) {
  const { base, tone, neutral } = splitZhuyin(value);
  return (
    <span className={`zhuyin-mark zhuyin-${size}`} aria-label={value}>
      <span className="zhuyin-base">
        {neutral && <span className="neutral-dot">˙</span>}
        {base.map((part, index) => (
          <span key={`${part}-${index}`}>{part}</span>
        ))}
      </span>
      <span className="zhuyin-tone" aria-hidden>
        {!neutral ? tone : ""}
      </span>
    </span>
  );
}

function splitZhuyin(value: string): { base: string[]; tone: string; neutral: boolean } {
  const chars = Array.from(value);
  const first = chars[0];
  const last = chars[chars.length - 1];
  if (first === "˙") return { base: chars.slice(1), tone: "", neutral: true };
  if (["ˊ", "ˇ", "ˋ"].includes(last)) return { base: chars.slice(0, -1), tone: last, neutral: false };
  return { base: chars, tone: "", neutral: false };
}

function playSpokenText(text: string) {
  return playTts(text, { rate: 0.8, pitch: 1 });
}

function speakGuide(text: string) {
  return playTts(text, { rate: 0.95, pitch: 1.25 });
}

function playTts(text: string, { rate, pitch }: { rate: number; pitch: number }) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!isForegroundPage()) return Promise.resolve();
  if (!clean || !("speechSynthesis" in window)) return Promise.resolve();
  if (activeAudio) finishActiveAudio("error");
  stopAudioFrame();
  finishActiveTts();
  return new Promise<void>((resolve) => {
    const utterance = new SpeechSynthesisUtterance(clean);
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      ttsPausedByApp = false;
      if (activeTtsFinish === finish) activeTtsFinish = null;
      emitPlaybackState();
      resolve();
    };
    utterance.lang = "zh-TW";
    utterance.rate = rate;
    utterance.pitch = pitch;
    const voice = pickZhTwVoice();
    if (voice) utterance.voice = voice;
    utterance.onstart = () => emitPlaybackState();
    utterance.onend = finish;
    utterance.onerror = finish;
    activeTtsFinish = finish;
    window.speechSynthesis.speak(utterance);
    emitPlaybackState();
  });
}

function pickZhTwVoice() {
  if (!("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((voice) => voice.lang.toLowerCase() === "zh-tw") ??
    voices.find((voice) => voice.lang.toLowerCase().startsWith("zh")) ??
    null
  );
}

function isHan(char: string) {
  return /\p{Script=Han}/u.test(char);
}

export default App;
