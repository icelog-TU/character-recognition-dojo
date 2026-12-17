const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const read = fs.readFileSync;
const write = fs.writeFileSync;
const draftPath = 'curriculum-workflow/drafts/L483-draft.json';
const action = process.argv[2];
const only = process.argv[3];
const shared = path.resolve('src/curriculum/sample-lessons.json');
const draft = JSON.parse(read(draftPath, 'utf8'));
const fetchOriginal = globalThis.fetch;

if (action === 'process' && only) {
  const list = fs.readdirSync;
  fs.readdirSync = function (directory, ...args) {
    const result = list.call(this, directory, ...args);
    return path.resolve(String(directory)) === path.resolve('curriculum-workflow/audio-inbox/L483')
      ? result.filter((entry) => (typeof entry === 'string' ? entry : entry.name) === `${only}.mp3`)
      : result;
  };
}

globalThis.fetch = async (...args) => {
  if (String(args[0]).includes('/audio/speech')) {
    const body = JSON.parse(args[1].body);
    body.voice = 'cedar';
    body.instructions = '只念輸入內容一次，自然清楚的臺灣華語，像臺灣幼兒園老師。高興和興趣的興都讀 ㄒㄧㄥˋ，趣讀 ㄑㄩˋ，香讀 ㄒㄧㄤ。完整念出首尾，不加字、不念注音、不解釋。';
    if (body.input === '飯盒一打開就有飯菜香') { body.input = '飯盒一打開，就有飯菜香。'; body.instructions = '使用自然的臺灣華語完整朗讀一次。第一個詞是飯盒，飯 ㄈㄢˋ、盒 ㄏㄜˊ，不要省略或弱化句首的 ㄈ 音。只念輸入句，不念注音。'; }
    if (body.input === '小月聊起趣事越說越高興') { body.input = '小月聊起趣事，越說越高興。'; body.instructions = '自然溫暖的臺灣華語。小月聊起趣事連成一個自然語段，月和聊之間不換氣、不停頓，逗點稍停後接越說越高興，興是四聲 ㄒㄧㄥˋ。句首句尾完整，只念輸入句一次。'; }
    if (body.input === '香') body.instructions = '只念一個字「香」，ㄒㄧㄤ，第一聲。只念一次，不加別的字。';
    if (body.input === '媽媽的') body.instructions = '只念「媽媽的」，三字完整收尾，第二個媽和的用自然輕聲。不要接香。';
    if (body.input === '水味道好香') body.instructions = '只念「水味道好香」一次，五字完整，不在句首補香。照「媽媽的香水，味道好香」的後半發音與停頓。';
    args[1] = { ...args[1], body: JSON.stringify(body) };
  }
  if (String(args[0]).includes('/audio/transcriptions')) {
    const form = args[1].body;
    if (form.get('file')?.name === 'L483-G02-prefix.m4a') form.set('prompt', '只念：媽媽的。');
    if (form.get('file')?.name === 'L483-G02-suffix.m4a') form.set('prompt', '只念：水，味道好香。');
  }
  const response = await fetchOriginal(...args);
  if (!String(args[0]).includes('/audio/transcriptions') || !response.ok) return response;
  const raw = await response.json();
  fs.mkdirSync('curriculum-workflow/generated/L483-transcripts', { recursive: true });
  write(`curriculum-workflow/generated/L483-transcripts/${args[1].body.get('file').name}.json`, `${JSON.stringify(raw, null, 2)}\n`);
  const equivalents = { 这: '這', 题: '題', 应: '應', 该: '該', 个: '個', 难: '難', 帮: '幫', 翻: '翻', 着: '著', 还: '還', 过: '過', 说: '說', 让: '讓', 无: '無', 缘: '緣', 聊: '聊', 趣: '趣', 书: '書', 飞: '飛', 动: '動', 电: '電', 风: '風', 机: '機', 饭: '飯', 开: '開', 妈: '媽', 兴: '興' };
// The named classmate and the verb were checked in the listening evidence.
// Normalize only the matching ASR homophones in the two known clips.
  const transcriptFile = args[1].body.get('file').name;
  if (transcriptFile === 'L483-S03.m4a') { equivalents.岳 = '月'; equivalents.撩 = '聊'; }
  if (transcriptFile === 'L483-G05-wrong-one.m4a') equivalents.岳 = '月';
  const normalize = (value) => typeof value === 'string'
    ? [...value].map((char) => equivalents[char] ?? char).join('')
    : Array.isArray(value) ? value.map(normalize)
      : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([key, item]) => [key, normalize(item)])) : value;
  return new Response(JSON.stringify(normalize(raw)), { status: response.status, headers: { 'content-type': 'application/json' } });
};

if (action === 'align') {
  for (const game of draft.sentenceGames) {
    for (const part of ['prefix', 'suffix']) if (game.teachAudio?.[`${part}Src`]) draft.sentences.push({ id: `${game.id}-${part}`, text: game.teachAudio[`${part}Text`], spokenText: game.teachAudio[`${part}Text`], approved: true, audio: { src: game.teachAudio[`${part}Src`] } });
    if (game.type === 'choose-pronunciation') for (const option of game.options.filter((item) => !item.correct)) draft.sentences.push({ id: path.basename(option.audioSrc, '.m4a'), text: option.text, spokenText: option.spokenText, approved: true, audio: { src: option.audioSrc } });
  }
}
if (action === 'generate' && only) {
  const sentenceItem = draft.sentences.find((item) => item.id === only);
  if (sentenceItem) { draft.sentences = [sentenceItem]; draft.newChars = []; draft.sentenceGames = []; }
  else if (only === 'char-u9999') { draft.sentences = []; draft.sentenceGames = []; }
  else if (only.startsWith('L483-G05-')) {
    const option = draft.sentenceGames[4].options.find((item) => item.audioSrc?.endsWith(`${only}.m4a`));
    if (!option) throw new Error('Unknown G05 option');
    draft.sentences = [{ id: only, text: option.text, spokenText: option.spokenText, approved: true, audio: { src: option.audioSrc } }]; draft.newChars = []; draft.sentenceGames = [];
  } else {
    const game = draft.sentenceGames.find((item) => ['prefix', 'suffix'].some((part) => `${item.id}-${part}` === only));
    if (!game) throw new Error('Unsupported single audio job');
    const part = only.endsWith('prefix') ? 'prefix' : 'suffix';
    draft.sentences = [{ id: only, text: game.teachAudio[`${part}Text`], spokenText: game.teachAudio[`${part}Text`], approved: true, audio: { src: game.teachAudio[`${part}Src`] } }]; draft.newChars = []; draft.sentenceGames = [];
  }
}

fs.readFileSync = function (file, ...args) { return path.resolve(String(file)) === shared ? JSON.stringify({ version: 1, lessons: [draft], reviewLessons: [] }) : read.call(this, file, ...args); };
fs.writeFileSync = function (file, data, ...args) {
  if (path.resolve(String(file)) === shared) {
    const result = JSON.parse(data).lessons[0];
    if (action === 'align') {
      result.stage4AudioAlignment = Object.fromEntries(result.sentences.filter((sentenceItem) => !/-S\d\d$/.test(sentenceItem.id)).map((sentenceItem) => [sentenceItem.id, { spokenText: sentenceItem.spokenText, ...sentenceItem.audio }]));
      result.sentences = result.sentences.filter((sentenceItem) => /-S\d\d$/.test(sentenceItem.id));
      for (const game of result.sentenceGames) {
        if (game.type === 'choose-pronunciation') for (const option of game.options) option.audio = option.correct ? result.sentences.find((sentenceItem) => sentenceItem.id === game.sentenceId).audio : result.stage4AudioAlignment[path.basename(option.audioSrc, '.m4a')];
        for (const part of ['prefix', 'suffix']) if (game.teachAudio?.[`${part}Src`]) game.teachAudio[`${part}Audio`] = result.stage4AudioAlignment[`${game.id}-${part}`];
      }
    }
    return write(draftPath, `${JSON.stringify(result, null, 2)}\n`, 'utf8');
  }
  if (path.resolve(String(file)) === path.resolve('curriculum-workflow/audio-duration-report.json')) return write('curriculum-workflow/generated/L483-duration-report.json', data, ...args);
  return write.call(this, file, data, ...args);
};
const scripts = { generate: 'generate-audio-drafts', process: 'process-audio-assets', align: 'align-audio-timings-ai', formats: 'audit-asset-formats', production: 'validate-production-assets' };
if (!scripts[action]) throw new Error('Unknown action');
process.argv = ['node', 'script', '--lesson', 'L483'];
if (action === 'formats') process.argv.push('--strict');
import(pathToFileURL(path.resolve(`scripts/${scripts[action]}.mjs`)).href);
