import fs from 'node:fs';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {requireOpenAIKey} from '../../scripts/lib/env.mjs';
const require=createRequire(import.meta.url),ff=require('@ffmpeg-installer/ffmpeg').path;
const unit=process.argv[2],only=process.argv[3];if(unit!=='L500')throw Error('owned unit only');const folder='public/assets/lessons/'+unit+'/audio',out='curriculum-workflow/generated/'+unit+'-listening-evidence.json';
const prompt='Transcribe the Traditional Chinese audio exactly. Report audible omissions, added sounds, clipping, unnatural pauses and naturalness of Taiwan Mandarin. If present identify actual audible pinyin and tone of 覺 and 挑 from the sound alone. Return concise JSON.';
const rows=[];
for(const file of fs.readdirSync(folder).filter(f=>f.endsWith('.m4a')&&(!only||f===only)).sort()){
 const original=fs.readFileSync(folder+'/'+file),sha256=createHash('sha256').update(original).digest('hex');
 const wav=execFileSync(ff,['-v','error','-i',folder+'/'+file,'-f','wav','-acodec','pcm_s16le','pipe:1'],{maxBuffer:8000000});
 const filePrompt=file==='char-u89ba.m4a'||file==='L500-G02-prefix.m4a'?'Identify the single audible Mandarin syllable, zhuyin and tone. Report clipping or added sounds. Use concise JSON.':file==='L500-G02-suffix.m4a'?'Write every audible Mandarin syllable in pinyin with tone. Pay special attention to how many syllables come before māma, and how the consonants sound. Also return a Traditional Chinese transcript. Do not add context.':file.startsWith('L500-G05')?'Transcribe the complete recording. In bu zhi bu jue, report the actual audible pinyin and tone of jue. State if you hear any other reading.':prompt;
 const response=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+requireOpenAIKey(),'Content-Type':'application/json'},body:JSON.stringify({model:'gpt-audio-1.5',modalities:['text'],messages:[{role:'user',content:[{type:'text',text:filePrompt},{type:'input_audio',input_audio:{data:wav.toString('base64'),format:'wav'}}]}]})});
 if(!response.ok)throw Error('Audio QA HTTP '+response.status+' '+(await response.text()).slice(0,300));
 const data=await response.json();const row={file,sha256,model:data.model,method:'AI listening, not human QA',prompt:filePrompt,result:data.choices[0].message.content};rows.push(row);console.log(file+': '+row.result);
}
const finalRows=only&&fs.existsSync(out)?[...JSON.parse(fs.readFileSync(out,'utf8')).filter(row=>row.file!==only),...rows].sort((a,b)=>a.file.localeCompare(b.file)):rows;
fs.writeFileSync(out,JSON.stringify(finalRows,null,2)+'\n');
