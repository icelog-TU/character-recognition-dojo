import fs from 'node:fs';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {requireOpenAIKey} from '../../scripts/lib/env.mjs';
const require=createRequire(import.meta.url),ff=require('@ffmpeg-installer/ffmpeg').path;
const unit=process.argv[2],only=process.argv[3];if(unit!=='L489')throw Error('owned unit only');const folder='public/assets/lessons/'+unit+'/audio',out='curriculum-workflow/generated/'+unit+'-listening-evidence.json';
const prompt='Listen to the recording and give the exact Traditional Chinese transcript heard, any clipping, missing or extra syllables, awkward pauses, and whether the delivery sounds like natural Taiwan Mandarin. When present, identify the actual zhuyin of 著 in 著火 and 分 in 零分. For 零 confirm a rising second tone when clearly heard. For shorter fragments report exactly what was audible. Use concise JSON.';
const rows=[];
for(const file of fs.readdirSync(folder).filter(f=>f.endsWith('.m4a')&&(!only||f===only)).sort()){
 const original=fs.readFileSync(folder+'/'+file),sha256=createHash('sha256').update(original).digest('hex');
 const wav=execFileSync(ff,['-v','error','-i',folder+'/'+file,'-f','wav','-acodec','pcm_s16le','pipe:1'],{maxBuffer:8000000});
 const filePrompt=file==='char-u96f6.m4a'?'Identify the zhuyin and actual tone of the single Taiwan Mandarin syllable. Report clipping or added sounds. Use concise JSON.':file==='L489-S04.m4a'?'Transcribe the whole recording in Traditional Chinese and assess the naturalness of the phrase after 食品店. In the syllable between 店 and 火, identify the audible rhyme and pitch movement separately. Do not give a dictionary reading in place of what you hear; state uncertainty. Return concise JSON.':prompt;
 const response=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+requireOpenAIKey(),'Content-Type':'application/json'},body:JSON.stringify({model:'gpt-audio-1.5',modalities:['text'],messages:[{role:'user',content:[{type:'text',text:filePrompt},{type:'input_audio',input_audio:{data:wav.toString('base64'),format:'wav'}}]}]})});
 if(!response.ok)throw Error('Audio QA HTTP '+response.status+' '+(await response.text()).slice(0,300));
 const data=await response.json();const row={file,sha256,model:data.model,method:'AI listening, not human QA',prompt:filePrompt,result:data.choices[0].message.content};rows.push(row);console.log(file+': '+row.result);
}
const finalRows=only&&fs.existsSync(out)?[...JSON.parse(fs.readFileSync(out,'utf8')).filter(row=>row.file!==only),...rows].sort((a,b)=>a.file.localeCompare(b.file)):rows;
fs.writeFileSync(out,JSON.stringify(finalRows,null,2)+'\n');
