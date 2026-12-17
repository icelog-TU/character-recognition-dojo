import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { requireOpenAIKey } from '../../scripts/lib/env.mjs';

const items = [
  ['char-u5473', '這是臺灣華語單一漢字音。課程候選字是「味」，讀音是ㄨㄟˋ；請只轉寫實際聽到的漢字。'],
  ['L482-G02-prefix', '這是獨立句首片段，候選內容是「這兩種水果的」；請轉寫實際聽到的內容。'],
  ['L482-G02-suffix', '這是獨立句尾片段，候選內容是「道很像」；請轉寫實際聽到的內容。'],
];
const results = [];
for (const [name, prompt] of items) {
  const file = `public/assets/lessons/L482/audio/${name}.m4a`;
  const bytes = fs.readFileSync(file);
  const trials = [];
  for (let trial = 0; trial < 3; trial += 1) {
    const form = new FormData();
    form.append('model', 'gpt-4o-transcribe');
    form.append('file', new Blob([bytes], { type: 'audio/mp4' }), `${name}.m4a`);
    form.append('language', 'zh');
    form.append('prompt', prompt);
    const response = await fetch('https://api.openai.com/v1/audio/transcriptions', { method: 'POST', headers: { Authorization: `Bearer ${requireOpenAIKey()}` }, body: form });
    if (!response.ok) throw new Error(`HTTP ${response.status} ${await response.text()}`);
    trials.push(await response.json());
  }
  results.push({ file, sha256: createHash('sha256').update(bytes).digest('hex'), model: 'gpt-4o-transcribe', prompt, trials });
}
fs.writeFileSync('curriculum-workflow/generated/L482-short-audio-audit.json', `${JSON.stringify(results, null, 2)}\n`);
console.log(results.map((entry) => ({ file: entry.file, texts: entry.trials.map((trial) => trial.text) })));
