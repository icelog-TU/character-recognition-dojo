const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const read = fs.readFileSync;
const write = fs.writeFileSync;
const draftPath = 'curriculum-workflow/drafts/L500-draft.json';
const action = process.argv[2];
const only = process.argv[3];
const shared = path.resolve('src/curriculum/sample-lessons.json');
const draft = JSON.parse(read(draftPath, 'utf8'));
const fetchOriginal = globalThis.fetch;

if (action === 'process' && only) {
  const list = fs.readdirSync;
  fs.readdirSync = function (directory, ...args) {
    const result = list.call(this, directory, ...args);
    return path.resolve(String(directory)) === path.resolve('curriculum-workflow/audio-inbox/L500')
      ? result.filter((entry) => (typeof entry === 'string' ? entry : entry.name) === `${only}.mp3`)
      : result;
  };
}

globalThis.fetch = async (...args) => {
  if (String(args[0]).includes('/audio/speech')) {
    const body = JSON.parse(args[1].body);
    body.voice = 'cedar';
    body.instructions = '自然流暢、適合兒童的臺灣華語，只念輸入文字一次。覺得與不知不覺的覺讀 ㄐㄩㄝˊ，睡覺讀 ㄕㄨㄟˋ ㄐㄧㄠˋ，挑東西的挑讀 ㄊㄧㄠ 第一聲。完整首尾，不加字。';
    if (body.input === '覺') {
      body.voice = 'marin';
      body.instructions = '台灣華語，只念一個音節 jué，ㄐㄩㄝˊ，像覺得的覺，從低到高，不讀額外的音。';
    }
    if (body.input === '睡') {
      body.voice = 'sage';
      body.input = 'ㄕㄨㄟˋ';
      body.instructions = '台灣華語，只念一個音節 shuì，ㄕㄨㄟˋ，高起往下降，像睡覺的睡，只念一次。';
    }
    if (body.input === '前媽媽輕輕親了我一下') {
      body.voice = 'cedar';
      body.input = '前媽媽輕輕親了我一下。';
      body.instructions = '自然溫柔的臺灣華語，從前 qián 開始，連貫接著完整平順念媽媽輕輕親了我一下。輕輕 qīng qīng 緊接親 qīn，口齒分明，親了我一下穩定收尾。只念輸入一次，輕輕後不加地，不加任何字。';
    }
    if (body.input === '睡覺前媽媽輕輕親了我一下') body.input = '睡覺前，媽媽輕輕親了我一下。';
    if (body.input === '這顆球破了挑另一顆吧') body.input = '這顆球破了，挑另一顆吧！';
    if (body.input === '我覺得都好不知道怎麼挑') body.input = '我覺得都好，不知道怎麼挑。';
    if (body.input === '邊走邊聊不知不覺就到家了') body.input = '邊走邊聊，不知不覺就到家了。';
    args[1] = { ...args[1], body: JSON.stringify(body) };
  }
  if (String(args[0]).includes('/audio/transcriptions')) {
    const form = args[1].body;
    if (form.get('file')?.name === 'L500-G02-prefix.m4a') form.set('prompt', '臺灣華語單字：睡。');
    if (form.get('file')?.name === 'L500-G02-suffix.m4a') form.set('prompt', '開頭有一字「前」，接著媽媽輕輕親了我一下。');
  }
  const response = await fetchOriginal(...args);
  if (!String(args[0]).includes('/audio/transcriptions') || !response.ok) return response;
  const raw = await response.json();
  fs.mkdirSync('curriculum-workflow/generated/L500-transcripts', { recursive: true });
  write(`curriculum-workflow/generated/L500-transcripts/${args[1].body.get('file').name}.json`, `${JSON.stringify(raw, null, 2)}\n`);
  const equivalents = { 觉:'覺', 书:'書', 较:'較', 轻:'輕', 个:'個', 这:'這', 颗:'顆', 妈:'媽', 亲:'親', 边:'邊', 么:'麼' };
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
  else if (only === 'char-u89ba') { draft.sentences = []; draft.sentenceGames = []; }
  else if (only.startsWith('L500-G05-')) {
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
  if (path.resolve(String(file)) === path.resolve('curriculum-workflow/audio-duration-report.json')) return write('curriculum-workflow/generated/L500-duration-report.json', data, ...args);
  return write.call(this, file, data, ...args);
};
const scripts = { generate: 'generate-audio-drafts', process: 'process-audio-assets', align: 'align-audio-timings-ai', formats: 'audit-asset-formats', production: 'validate-production-assets' };
if (!scripts[action]) throw new Error('Unknown action');
process.argv = ['node', 'script', '--lesson', 'L500'];
if (action === 'formats') process.argv.push('--strict');
import(pathToFileURL(path.resolve(`scripts/${scripts[action]}.mjs`)).href);
