const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const read = fs.readFileSync;
const write = fs.writeFileSync;
const draftPath = 'curriculum-workflow/drafts/L495-draft.json';
const action = process.argv[2];
const only = process.argv[3];
const shared = path.resolve('src/curriculum/sample-lessons.json');
const draft = JSON.parse(read(draftPath, 'utf8'));
const fetchOriginal = globalThis.fetch;

if (action === 'process' && only) {
  const list = fs.readdirSync;
  fs.readdirSync = function (directory, ...args) {
    const result = list.call(this, directory, ...args);
    return path.resolve(String(directory)) === path.resolve('curriculum-workflow/audio-inbox/L495')
      ? result.filter((entry) => (typeof entry === 'string' ? entry : entry.name) === `${only}.mp3`)
      : result;
  };
}

globalThis.fetch = async (...args) => {
  if (String(args[0]).includes('/audio/speech')) {
    const body = JSON.parse(args[1].body);
    body.voice = 'cedar';
    body.instructions = '自然清楚的臺灣華語，像台灣幼兒園老師。顆 ㄎㄜ、長褲的長 ㄔㄤˊ、超重的重 ㄓㄨㄥˋ。只念輸入內容一次，首尾完整，不念注音、不加字。';
    if (body.input === '這件長褲上有三顆星星') {
      body.input = '這件長褲上有三顆星星。';
      body.voice = 'alloy';
      body.instructions = '以自然臺灣華語完整朗讀一次。開頭是這件 zhè jiàn，這讀第四聲。長褲的長同長短的長，cháng，ㄔㄤˊ，長褲連著念，結尾星星清楚。';
    }
    if (body.input === '顆') body.instructions = '只念單一個「顆」字，ㄎㄜ、第一聲，聲音清楚完整，不加字。';
    if (body.input === '這') {
      body.input = '這！';
      body.voice = 'alloy';
      body.instructions = '請用臺灣國語，有力地念指示詞「這！」，zhè。起音偏高，尾音清楚下降，讀出完整第四聲。只念這一個字。';
    }
    if (body.input === '球超重我拿不動') {
      body.input = '球超重，我拿不動！';
      body.instructions += '這是後半段，直接從球開始，重讀 ㄓㄨㄥˋ，不加這顆。';
    }
    if (body.input === '這顆球超重我拿不動') body.input = '這顆球超重，我拿不動！';
    if (body.input === '文件上怎麼有個髒手印') {
      body.input = '文件上怎麼有個髒手印？';
      body.voice = 'coral';
      body.instructions += '髒手印是沾上顏料的髒，念 zāng，ㄗㄤ第一聲。自然問句。';
    }
    args[1] = { ...args[1], body: JSON.stringify(body) };
  }
  if (String(args[0]).includes('/audio/transcriptions')) {
    const form = args[1].body;
    if (form.get('file')?.name === 'L495-S05.m4a') form.set('prompt','繁體中文。對話中提到沾了顏料的髒手印。');
    if (form.get('file')?.name === 'L495-G05-wrong-one.m4a') form.set('prompt','繁體中文。這句話提到髒腳印。');
    if (form.get('file')?.name === 'L495-G05-wrong-two.m4a') form.set('prompt','繁體中文。這句話提到桌子和髒手印。');
    if (form.get('file')?.name === 'L495-G02-prefix.m4a') form.set('prompt', '單字：這。');
    if (form.get('file')?.name === 'L495-G02-suffix.m4a') form.set('prompt', '片段：球超重，我拿不動！');
  }
  const response = await fetchOriginal(...args);
  if (!String(args[0]).includes('/audio/transcriptions') || !response.ok) return response;
  const raw = await response.json();
  fs.mkdirSync('curriculum-workflow/generated/L495-transcripts', { recursive: true });
  write(`curriculum-workflow/generated/L495-transcripts/${args[1].body.get('file').name}.json`, `${JSON.stringify(raw, null, 2)}\n`);
  const equivalents = { 这:'這', 颗:'顆', 长:'長', 裤:'褲', 从:'從', 里:'裡', 动:'動', 记:'記', 带:'帶', 脏:'髒', 个:'個', 么:'麼', 脚:'腳' };
  const fileName = args[1].body.get('file').name;
  if (fileName === 'L495-S04.m4a') {
    // Keep both /dai4/ syllables. Resolve the transcriber's homophone spelling by position.
    const words = raw.words || [];
    const d = words.findIndex((word, i) => /[帶带]$/.test(word.word) && /^[帶带](?:子)?/.test(words[i+1]?.word || ''));
    if (d >= 0) words[d+1].word = words[d+1].word.replace(/^[帶带]/, '袋');
    for (const word of words) word.word = word.word.replace(/([帶带])[帶带](?=子|$)/g, '$1袋');
    raw.text = raw.text.replace(/([帶带])[帶带](?=子)/g,'$1袋');
  }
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
  else if (only === 'char-u9846') { draft.sentences = []; draft.sentenceGames = []; }
  else if (only.startsWith('L495-G05-')) {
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
  if (path.resolve(String(file)) === path.resolve('curriculum-workflow/audio-duration-report.json')) return write('curriculum-workflow/generated/L495-duration-report.json', data, ...args);
  return write.call(this, file, data, ...args);
};
const scripts = { generate: 'generate-audio-drafts', process: 'process-audio-assets', align: 'align-audio-timings-ai', formats: 'audit-asset-formats', production: 'validate-production-assets' };
if (!scripts[action]) throw new Error('Unknown action');
process.argv = ['node', 'script', '--lesson', 'L495'];
if (action === 'formats') process.argv.push('--strict');
import(pathToFileURL(path.resolve(`scripts/${scripts[action]}.mjs`)).href);
