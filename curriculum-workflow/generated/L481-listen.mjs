import fs from 'node:fs';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {requireOpenAIKey} from '../../scripts/lib/env.mjs';
const require=createRequire(import.meta.url),ff=require('@ffmpeg-installer/ffmpeg').path;
const unit='L481',folder='public/assets/lessons/'+unit+'/audio',out='curriculum-workflow/generated/'+unit+'-listening-evidence.json';
const general='Listen carefully to this Taiwan Mandarin learning recording. Without an expected transcript, return concise JSON with the exact Traditional Chinese transcript heard, pinyin with tones for each syllable, omitted/clipped/repeated/substituted syllables, awkward pauses, and whether delivery sounds natural Taiwan Mandarin. Whenever 興 occurs in 興趣 or 高興, verify it is xing4 ㄒㄧㄥˋ. Check 聊 liao2, 趣 qu4, 無 wu2, 緣 yuan2, 故 gu4, 賽 sai4, and final syllable completeness. Do not infer from likely context; state uncertainty. This is AI listening, not human QA.';
const rows=[];
for(const file of fs.readdirSync(folder).filter(f=>f.endsWith('.m4a')).sort()){
 const bytes=fs.readFileSync(folder+'/'+file),sha256=createHash('sha256').update(bytes).digest('hex');
 const wav=execFileSync(ff,['-v','error','-i',folder+'/'+file,'-f','wav','-acodec','pcm_s16le','pipe:1'],{maxBuffer:8000000});
 let prompt=general;
 if(file==='char-u8208.m4a') prompt='Transcribe the single Taiwan Mandarin syllable exactly as heard and identify pinyin, zhuyin and tone. Verify whether it is exactly 興 xìng ㄒㄧㄥˋ with a complete fourth-tone fall, spoken once, with no added word or clipping. State uncertainty; concise JSON. Do not identify the speaker.';
 if(file==='L481-G02-prefix.m4a') prompt='Listen without an expected transcript and return concise JSON: exact Traditional Chinese transcript, pinyin tones, omissions or clipping, pauses, and final-syllable completeness. Verify the final syllable actually heard and whether any extra syllable follows. Natural Taiwan Mandarin; no speaker identification.';
 if(file==='L481-G02-suffix.m4a') prompt='Listen to this single-syllable Taiwan Mandarin recording. Return concise JSON with exact heard syllable, pinyin, zhuyin and tone. Distinguish 趣 qù ㄑㄩˋ from 氣 qì ㄑㄧˋ using the vowel actually heard. Verify one complete syllable only, no added word or clipping. State uncertainty; do not infer from context.';
 const response=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+requireOpenAIKey(),'Content-Type':'application/json'},body:JSON.stringify({model:'gpt-audio-1.5',modalities:['text'],messages:[{role:'user',content:[{type:'text',text:prompt},{type:'input_audio',input_audio:{data:wav.toString('base64'),format:'wav'}}]}]})});
 if(!response.ok)throw Error('Audio QA '+response.status+' '+await response.text()); const data=await response.json(); const row={file,sha256,model:data.model,method:'AI listening, not human QA',result:data.choices[0].message.content}; rows.push(row); console.log(file+': '+row.result);
}
fs.mkdirSync('curriculum-workflow/generated',{recursive:true});fs.writeFileSync(out,JSON.stringify(rows,null,2)+'\n');
