// Focused listening for the context-specific reading of 興 in final L482 files.
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { requireOpenAIKey } from '../../scripts/lib/env.mjs';

const require = createRequire(import.meta.url);
const ffmpeg = require('@ffmpeg-installer/ffmpeg').path;
const files = ['L482-S03.m4a', 'L482-S04.m4a'];
const rows = [];
const prompt = 'This is a Taiwan Mandarin lesson recording containing the Han character 興. Listen to the actually heard syllable for 興. Report its zhuyin and tone as heard, and distinguish ㄒㄧㄥˋ (fourth tone) from ㄒㄧㄥ (first tone). Do not infer from the expected word or meaning. Also report clipping or unnatural pauses. Return concise JSON.';
for (const file of files) {
  const path = `public/assets/lessons/L482/audio/${file}`;
  const bytes = fs.readFileSync(path);
  const wav = execFileSync(ffmpeg, ['-v', 'error', '-i', path, '-f', 'wav', '-acodec', 'pcm_s16le', 'pipe:1'], { maxBuffer: 8_000_000 });
  const response = await fetch('https://api.openai.com/v1/chat/completions', { method: 'POST', headers: { Authorization: `Bearer ${requireOpenAIKey()}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'gpt-audio-1.5', modalities: ['text'], messages: [{ role: 'user', content: [{ type: 'text', text: prompt }, { type: 'input_audio', input_audio: { data: wav.toString('base64'), format: 'wav' } }] }] }) });
  if (!response.ok) throw new Error(`HTTP ${response.status} ${await response.text()}`);
  const data = await response.json();
  const row = { file, sha256: createHash('sha256').update(bytes).digest('hex'), model: data.model, prompt, result: data.choices[0].message.content };
  rows.push(row); console.log(`${file}: ${row.result}`);
}
fs.writeFileSync('curriculum-workflow/generated/L482-focused-pronunciation.json', `${JSON.stringify(rows, null, 2)}\n`);
